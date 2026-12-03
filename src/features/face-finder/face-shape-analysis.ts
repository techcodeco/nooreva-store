export type FaceShape =
  | 'rounded-rectangle'
  | 'rectangle'
  | 'round'
  | 'square'
  | 'inverted-triangle'
  | 'heart'
  | 'diamond'
  | 'triangle'
  | 'oval'
  | 'oblong'; // legacy catalogue value; no longer emitted by the scanner

export type FaceQuality = 'ready' | 'find-face' | 'center-face' | 'move-closer' | 'move-back' | 'face-camera' | 'level-head';
export type FaceScanStep = 'front' | 'turn-left' | 'turn-right' | 'look-up' | 'look-down' | 'recenter';

export interface ScanDirectionCalibration {
  sideYawSign?: -1 | 1;
  sideNoseSign?: -1 | 1;
  upPitchSign?: -1 | 1;
}

export interface HeadPose {
  yawDeg: number;
  pitchDeg: number;
  rollDeg: number;
  noseBias: number;
}

export interface FaceShapeMetrics {
  lengthRatio: number;
  foreheadRatio: number;
  jawRatio: number;
  chinRatio?: number;
  jawAngleDeg?: number;
  cheekWidthPx: number;
  faceHeightPx: number;
}

export interface FaceObservation {
  shape: FaceShape;
  metrics: FaceShapeMetrics;
  pose: HeadPose | null;
  quality: FaceQuality;
  usable: boolean;
  outlinePath: string;
  bounds: { x: number; y: number; width: number; height: number };
}

export interface FaceScanSample {
  shape: FaceShape;
  metrics: FaceShapeMetrics;
}

export interface FaceShapeMatch {
  shape: Exclude<FaceShape, 'oblong'>;
  score: number;
}

export const FACE_SCAN_STEPS: readonly FaceScanStep[] = ['front', 'turn-left', 'turn-right', 'look-up', 'look-down', 'recenter'];
// Frontal captures keep their stronger stability checks; directional poses use
// three accepted frames and a short hold so natural movements advance promptly.
export const FACE_SCAN_MIN_SAMPLES = 22;
export const FACE_SCAN_MIN_DURATION_MS = 2400;
export const FACE_SCAN_RECHECK_MIN_SAMPLES = 14;
export const FACE_SCAN_RECHECK_MIN_DURATION_MS = 1450;
export const FACE_SCAN_MAX_DURATION_MS = 45000;
export const FACE_SCAN_POSE_MIN_SAMPLES = 3;
export const FACE_SCAN_POSE_MIN_DURATION_MS = 260;
export const FACE_SCAN_POSE_MAX_GAP_FRAMES = 2;
export const FACE_SCAN_SIDE_MIN_YAW_DEG = 7.5;
export const FACE_SCAN_SIDE_MIN_NOSE_BIAS = 0.045;
export const FACE_SCAN_VERTICAL_MIN_PITCH_DEG = 5.5;

const FACE_OVAL = [
  10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378,
  400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21,
  54, 103, 67, 109
] as const;

function point(data: ArrayLike<number>, index: number) {
  return { x: Number(data[index * 3]), y: Number(data[index * 3 + 1]), z: Number(data[index * 3 + 2]) };
}

function distancePx(a: { x: number; y: number }, b: { x: number; y: number }, width: number, height: number) {
  return Math.hypot((a.x - b.x) * width, (a.y - b.y) * height);
}

function angleAt(vertex: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }, width: number, height: number) {
  const ax = (a.x - vertex.x) * width;
  const ay = (a.y - vertex.y) * height;
  const bx = (b.x - vertex.x) * width;
  const by = (b.y - vertex.y) * height;
  const denominator = Math.hypot(ax, ay) * Math.hypot(bx, by);
  if (denominator < 1e-6) return 0;
  const cosine = Math.max(-1, Math.min(1, (ax * bx + ay * by) / denominator));
  return Math.acos(cosine) * 180 / Math.PI;
}

/**
 * MediaPipe's facial transformation output is a 4x4 canonical-to-observed
 * matrix. Its JS Matrix data is column-major; remove the uniform scale before
 * reading the three approximate Euler angles. The result is used for guided
 * pose capture, not as a medical measurement.
 */
export function estimateHeadPose(matrix: ArrayLike<number> | null | undefined, noseBias = 0): HeadPose | null {
  if (!matrix || matrix.length !== 16) return null;
  const at = (row: number, column: number) => Number(matrix[column * 4 + row]);
  const values = Array.from({ length: 16 }, (_, index) => Number(matrix[index]));
  if (values.some((value) => !Number.isFinite(value))) return null;

  const sx = Math.hypot(at(0, 0), at(1, 0), at(2, 0));
  const sy = Math.hypot(at(0, 1), at(1, 1), at(2, 1));
  const sz = Math.hypot(at(0, 2), at(1, 2), at(2, 2));
  if (Math.min(sx, sy, sz) < 1e-6) return null;

  const r00 = at(0, 0) / sx;
  const r10 = at(1, 0) / sx;
  const r11 = at(1, 1) / sy;
  const r12 = at(1, 2) / sz;
  const r02 = at(0, 2) / sz;
  const r22 = at(2, 2) / sz;
  const pitch = Math.asin(Math.max(-1, Math.min(1, -r12)));
  const yaw = Math.atan2(r02, r22);
  const roll = Math.atan2(r10, r11);
  const toDegrees = (value: number) => value * 180 / Math.PI;
  const pose = { yawDeg: toDegrees(yaw), pitchDeg: toDegrees(pitch), rollDeg: toDegrees(roll), noseBias };
  return Object.values(pose).every(Number.isFinite) ? pose : null;
}

/**
 * Pose gates use the MediaPipe canonical-to-observed transform plus live landmark
 * symmetry. Side and vertical direction signs are calibrated from the user's
 * first requested movement so mirrored selfie previews do not invert the flow.
 */
export function shouldRetainPoseStepProgress(
  step: FaceScanStep,
  hasStarted: boolean,
  acceptedFrames: number,
  consecutiveMisses: number
): boolean {
  const isMovementStep = step !== 'front' && step !== 'recenter';
  return isMovementStep && hasStarted && acceptedFrames > 0 && consecutiveMisses < FACE_SCAN_POSE_MAX_GAP_FRAMES;
}

export function isScanPoseSatisfied(
  step: FaceScanStep,
  pose: HeadPose | null,
  baseline: Pick<HeadPose, 'yawDeg' | 'pitchDeg' | 'rollDeg'> | null = null,
  calibration: ScanDirectionCalibration = {}
): boolean {
  if (!pose) return false;
  const yawDelta = baseline ? pose.yawDeg - baseline.yawDeg : pose.yawDeg;
  const pitchDelta = baseline ? pose.pitchDeg - baseline.pitchDeg : pose.pitchDeg;
  const rollDelta = baseline ? pose.rollDeg - baseline.rollDeg : pose.rollDeg;
  if (Math.abs(rollDelta) > 18) return false;

  // Use either the facial transformation yaw OR the nose-to-eye displacement.
  // Requiring both simultaneously made ordinary, small head turns fail on
  // phones where one of the two signals is noisier or has a different scale.
  const hasReliableYaw = Math.abs(yawDelta) >= FACE_SCAN_SIDE_MIN_YAW_DEG;
  const hasReliableNoseShift = Math.abs(pose.noseBias) >= FACE_SCAN_SIDE_MIN_NOSE_BIAS;
  const sideTurnIsValid =
    (hasReliableYaw || hasReliableNoseShift) &&
    Math.abs(yawDelta) <= 42 &&
    Math.abs(pitchDelta) <= 23 &&
    Math.abs(pose.noseBias) <= 0.42;
  const verticalTiltIsValid =
    Math.abs(pitchDelta) >= FACE_SCAN_VERTICAL_MIN_PITCH_DEG &&
    Math.abs(pitchDelta) <= 34 &&
    Math.abs(yawDelta) <= 22;

  if (step === 'front') return Math.abs(pose.noseBias) <= 0.085 && Math.abs(rollDelta) <= 12;
  if (step === 'turn-left') return sideTurnIsValid;
  if (step === 'turn-right') {
    if (!sideTurnIsValid) return false;
    // Prefer the calibrated transformation yaw. If it is too small/noisy,
    // fall back to the independent nose displacement signal.
    if (calibration.sideYawSign && hasReliableYaw) {
      return Math.sign(yawDelta) === -calibration.sideYawSign;
    }
    if (calibration.sideNoseSign && hasReliableNoseShift) {
      return Math.sign(pose.noseBias) === -calibration.sideNoseSign;
    }
    return false;
  }
  if (step === 'look-up') return verticalTiltIsValid;
  if (step === 'look-down') {
    const upPitchSign = calibration.upPitchSign;
    return upPitchSign !== undefined && verticalTiltIsValid && Math.sign(pitchDelta) === -upPitchSign;
  }
  if (!baseline) return false;
  return Math.abs(yawDelta) <= 8 && Math.abs(pitchDelta) <= 8 && Math.abs(rollDelta) <= 12 && Math.abs(pose.noseBias) <= 0.085;
}

/**
 * Use the same geometric reference ranking for both the primary label and the
 * three displayed matches. Keeping two independent classifiers caused visible
 * contradictions (for example, 'Diamond' as primary while 'Triangle' scored
 * higher in the match list).
 */
export function classifyFaceMetrics(metrics: FaceShapeMetrics): FaceShape {
  return rankFaceShapeMatches(metrics)[0]?.shape ?? 'oval';
}

/** Analyse landmarks in camera pixels; the optional matrix supplies head pose. */
export function analyzeFaceFrame(
  landmarks: ArrayLike<number>,
  videoWidth: number,
  videoHeight: number,
  transformationMatrix?: ArrayLike<number> | null
): FaceObservation | null {
  if (!Number.isFinite(videoWidth) || !Number.isFinite(videoHeight) || videoWidth <= 0 || videoHeight <= 0 || landmarks.length < 455 * 3) return null;

  const ovalPoints = FACE_OVAL.map((index) => point(landmarks, index));
  if (ovalPoints.some((p) => !Number.isFinite(p.x) || !Number.isFinite(p.y))) return null;
  const xs = ovalPoints.map((p) => p.x);
  const ys = ovalPoints.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const bounds = { x: minX, y: minY, width: maxX - minX, height: maxY - minY };

  const pTop = point(landmarks, 10);
  const pChin = point(landmarks, 152);
  const pLeftCheek = point(landmarks, 234);
  const pRightCheek = point(landmarks, 454);
  const pLeftForehead = point(landmarks, 103);
  const pRightForehead = point(landmarks, 332);
  const pLeftJaw = point(landmarks, 172);
  const pRightJaw = point(landmarks, 397);
  const pLeftChin = point(landmarks, 150);
  const pRightChin = point(landmarks, 379);
  const pLeftEye = point(landmarks, 33);
  const pRightEye = point(landmarks, 263);
  const pNose = point(landmarks, 1);
  const requiredPoints = [pTop, pChin, pLeftCheek, pRightCheek, pLeftForehead, pRightForehead, pLeftJaw, pRightJaw, pLeftChin, pRightChin, pLeftEye, pRightEye, pNose];
  if (requiredPoints.some((p) => !Number.isFinite(p.x) || !Number.isFinite(p.y) || !Number.isFinite(p.z))) return null;

  const cheekWidthPx = distancePx(pLeftCheek, pRightCheek, videoWidth, videoHeight);
  const faceHeightPx = Math.abs(pChin.y - pTop.y) * videoHeight;
  const foreheadWidthPx = distancePx(pLeftForehead, pRightForehead, videoWidth, videoHeight);
  const jawWidthPx = distancePx(pLeftJaw, pRightJaw, videoWidth, videoHeight);
  const chinWidthPx = distancePx(pLeftChin, pRightChin, videoWidth, videoHeight);
  if (cheekWidthPx < 1 || faceHeightPx < 1) return null;

  const metrics: FaceShapeMetrics = {
    lengthRatio: faceHeightPx / cheekWidthPx,
    foreheadRatio: foreheadWidthPx / cheekWidthPx,
    jawRatio: jawWidthPx / cheekWidthPx,
    chinRatio: chinWidthPx / cheekWidthPx,
    jawAngleDeg: (angleAt(pLeftJaw, pLeftCheek, pChin, videoWidth, videoHeight) + angleAt(pRightJaw, pRightCheek, pChin, videoWidth, videoHeight)) / 2,
    cheekWidthPx,
    faceHeightPx
  };

  const eyeDistance = Math.max(1, Math.abs(pRightEye.x - pLeftEye.x) * videoWidth);
  const eyeMidpoint = (pRightEye.x + pLeftEye.x) / 2;
  const noseBias = (pNose.x - eyeMidpoint) * videoWidth / eyeDistance;
  const pose = estimateHeadPose(transformationMatrix, noseBias);
  const centerX = bounds.x + bounds.width / 2;
  const centerY = bounds.y + bounds.height / 2;
  const quality: FaceQuality =
    bounds.x < 0.015 || bounds.y < 0.015 || maxX > 0.985 || maxY > 0.985 ? 'find-face' :
    centerX < 0.34 || centerX > 0.66 || centerY < 0.28 || centerY > 0.76 ? 'center-face' :
    bounds.width < 0.27 || bounds.height < 0.36 ? 'move-closer' :
    bounds.width > 0.76 || bounds.height > 0.92 ? 'move-back' :
    pose ? Math.abs(pose.rollDeg) > 14 ? 'level-head' : 'ready' :
    Math.abs(noseBias) > 0.23 ? 'face-camera' : 'ready';

  const outlinePath = FACE_OVAL.map((index, i) => {
    const p = point(landmarks, index);
    const x = Math.max(0, Math.min(videoWidth, p.x * videoWidth));
    const y = Math.max(0, Math.min(videoHeight, p.y * videoHeight));
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ') + ' Z';

  return { shape: classifyFaceMetrics(metrics), metrics, pose, quality, usable: quality === 'ready', outlinePath, bounds };
}

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function coefficientOfVariation(values: number[]) {
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  if (!mean) return Number.POSITIVE_INFINITY;
  const variance = values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
  return Math.sqrt(variance) / Math.abs(mean);
}

function medianMetric(samples: FaceScanSample[], pick: (metrics: FaceShapeMetrics) => number) {
  return median(samples.map((sample) => pick(sample.metrics)));
}

function relativeDifference(a: number, b: number) {
  return Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b), 1e-6);
}

function summarizeStableSamples(samples: FaceScanSample[], stableDurationMs: number, minimumSamples: number, minimumDurationMs: number) {
  if (samples.length < minimumSamples || stableDurationMs < minimumDurationMs) return null;
  const metrics: FaceShapeMetrics = {
    lengthRatio: medianMetric(samples, (value) => value.lengthRatio),
    foreheadRatio: medianMetric(samples, (value) => value.foreheadRatio),
    jawRatio: medianMetric(samples, (value) => value.jawRatio),
    chinRatio: medianMetric(samples, (value) => value.chinRatio ?? 0.36),
    jawAngleDeg: medianMetric(samples, (value) => value.jawAngleDeg ?? 138),
    cheekWidthPx: medianMetric(samples, (value) => value.cheekWidthPx),
    faceHeightPx: medianMetric(samples, (value) => value.faceHeightPx)
  };
  const allFinite = Object.values(metrics).every(Number.isFinite);
  const stable = allFinite &&
    coefficientOfVariation(samples.map((sample) => sample.metrics.lengthRatio)) <= 0.085 &&
    coefficientOfVariation(samples.map((sample) => sample.metrics.foreheadRatio)) <= 0.10 &&
    coefficientOfVariation(samples.map((sample) => sample.metrics.jawRatio)) <= 0.11 &&
    coefficientOfVariation(samples.map((sample) => sample.metrics.chinRatio ?? 0.36)) <= 0.14 &&
    Math.sqrt(samples.reduce((sum, sample) => sum + ((sample.metrics.jawAngleDeg ?? 138) - metrics.jawAngleDeg!) ** 2, 0) / samples.length) <= 7;
  if (!stable) return null;
  const shape = classifyFaceMetrics(metrics);
  // Individual frames can alternate between adjacent face profiles when a
  // measured ratio is close to a prototype boundary. Keep this as a signal for
  // the final consistency label rather than rejecting an otherwise stable scan.
  const agreement = samples.filter((sample) => sample.shape === shape).length / samples.length;
  return { shape, metrics, agreement };
}

/**
 * The first and final frontal captures must agree. Multi-angle captures validate
 * pose tracking; frontal samples alone define facial-width ratios, because side
 * and vertical turns would distort a 2D width measurement.
 */
const FACE_SHAPE_PROTOTYPES: Record<Exclude<FaceShape, 'oblong'>, Omit<FaceShapeMetrics, 'cheekWidthPx' | 'faceHeightPx'>> = {
  'rounded-rectangle': { lengthRatio: 1.58, foreheadRatio: 0.91, jawRatio: 0.88, chinRatio: 0.36, jawAngleDeg: 135 },
  rectangle: { lengthRatio: 1.62, foreheadRatio: 0.91, jawRatio: 0.88, chinRatio: 0.36, jawAngleDeg: 153 },
  round: { lengthRatio: 1.22, foreheadRatio: 0.91, jawRatio: 0.90, chinRatio: 0.38, jawAngleDeg: 130 },
  square: { lengthRatio: 1.36, foreheadRatio: 0.95, jawRatio: 0.93, chinRatio: 0.40, jawAngleDeg: 150 },
  'inverted-triangle': { lengthRatio: 1.38, foreheadRatio: 0.98, jawRatio: 0.78, chinRatio: 0.25, jawAngleDeg: 138 },
  heart: { lengthRatio: 1.38, foreheadRatio: 0.96, jawRatio: 0.80, chinRatio: 0.36, jawAngleDeg: 138 },
  diamond: { lengthRatio: 1.38, foreheadRatio: 0.80, jawRatio: 0.82, chinRatio: 0.34, jawAngleDeg: 138 },
  triangle: { lengthRatio: 1.38, foreheadRatio: 0.78, jawRatio: 0.95, chinRatio: 0.40, jawAngleDeg: 138 },
  oval: { lengthRatio: 1.38, foreheadRatio: 0.93, jawRatio: 0.87, chinRatio: 0.36, jawAngleDeg: 138 }
};

/**
 * A relative geometric similarity index against transparent style prototypes.
 * It is NOT a calibrated probability or a validated model-confidence score.
 */
export function rankFaceShapeMatches(metrics: FaceShapeMetrics): FaceShapeMatch[] {
  const dimensions = [
    { key: 'lengthRatio' as const, scale: 0.20, weight: 1.25 },
    { key: 'foreheadRatio' as const, scale: 0.15, weight: 1 },
    { key: 'jawRatio' as const, scale: 0.15, weight: 1 },
    { key: 'chinRatio' as const, scale: 0.16, weight: 0.8 },
    { key: 'jawAngleDeg' as const, scale: 14, weight: 0.65 }
  ];
  const totalWeight = dimensions.reduce((sum, dimension) => sum + dimension.weight, 0);
  return (Object.keys(FACE_SHAPE_PROTOTYPES) as Exclude<FaceShape, 'oblong'>[])
    .map((shape) => {
      const prototype = FACE_SHAPE_PROTOTYPES[shape];
      const distanceSquared = dimensions.reduce((sum, dimension) => {
        const observed = metrics[dimension.key] ?? (dimension.key === 'chinRatio' ? 0.36 : 138);
        const target = prototype[dimension.key] ?? (dimension.key === 'chinRatio' ? 0.36 : 138);
        return sum + dimension.weight * ((observed - target) / dimension.scale) ** 2;
      }, 0) / totalWeight;
      const similarity = Math.round(100 * Math.exp(-0.5 * distanceSquared));
      return { shape, score: Math.max(1, Math.min(100, similarity)) };
    })
    .sort((a, b) => b.score - a.score);
}

export interface StableFaceAnalysis {
  shape: FaceShape;
  metrics: FaceShapeMetrics;
  matches: FaceShapeMatch[];
  agreement: number;
  consistency: 'stable' | 'borderline';
}

export type FaceAnalysisFailureReason =
  | 'insufficient-initial-capture'
  | 'unstable-initial-capture'
  | 'insufficient-final-capture'
  | 'unstable-final-capture'
  | 'frontal-captures-mismatch'
  | 'invalid-analysis';

export interface StableFaceAnalysisResolution {
  analysis: StableFaceAnalysis | null;
  reason: FaceAnalysisFailureReason | null;
}

/**
 * Resolves the two frontal captures. Frame-level shape labels are allowed to
 * fluctuate around profile boundaries; the median geometry of each stable
 * capture is the source of truth. The first and final captures still need to
 * agree within a bounded tolerance before a result is shown.
 */
export function resolveStableFaceAnalysisWithDiagnostics(
  samples: FaceScanSample[],
  stableDurationMs: number,
  verificationSamples: FaceScanSample[],
  verificationDurationMs: number
): StableFaceAnalysisResolution {
  if (samples.length < FACE_SCAN_MIN_SAMPLES || stableDurationMs < FACE_SCAN_MIN_DURATION_MS) {
    return { analysis: null, reason: 'insufficient-initial-capture' };
  }
  if (verificationSamples.length < FACE_SCAN_RECHECK_MIN_SAMPLES || verificationDurationMs < FACE_SCAN_RECHECK_MIN_DURATION_MS) {
    return { analysis: null, reason: 'insufficient-final-capture' };
  }

  const initial = summarizeStableSamples(samples, stableDurationMs, FACE_SCAN_MIN_SAMPLES, FACE_SCAN_MIN_DURATION_MS);
  if (!initial) return { analysis: null, reason: 'unstable-initial-capture' };
  const verification = summarizeStableSamples(verificationSamples, verificationDurationMs, FACE_SCAN_RECHECK_MIN_SAMPLES, FACE_SCAN_RECHECK_MIN_DURATION_MS);
  if (!verification) return { analysis: null, reason: 'unstable-final-capture' };

  const differences = {
    length: relativeDifference(initial.metrics.lengthRatio, verification.metrics.lengthRatio),
    forehead: relativeDifference(initial.metrics.foreheadRatio, verification.metrics.foreheadRatio),
    jaw: relativeDifference(initial.metrics.jawRatio, verification.metrics.jawRatio),
    chin: relativeDifference(initial.metrics.chinRatio ?? 0.36, verification.metrics.chinRatio ?? 0.36),
    jawAngle: Math.abs((initial.metrics.jawAngleDeg ?? 138) - (verification.metrics.jawAngleDeg ?? 138))
  };

  // Hard limits reject captures that are clearly different. These limits are
  // intentionally wider than the old per-profile limits to avoid intermittent
  // no-result scans caused by tiny camera/framing shifts between front views.
  const withinHardLimits =
    differences.length <= 0.17 &&
    differences.forehead <= 0.19 &&
    differences.jaw <= 0.19 &&
    differences.chin <= 0.25 &&
    differences.jawAngle <= 16;
  if (!withinHardLimits) return { analysis: null, reason: 'frontal-captures-mismatch' };

  const combinedMetrics: FaceShapeMetrics = {
    lengthRatio: (initial.metrics.lengthRatio + verification.metrics.lengthRatio) / 2,
    foreheadRatio: (initial.metrics.foreheadRatio + verification.metrics.foreheadRatio) / 2,
    jawRatio: (initial.metrics.jawRatio + verification.metrics.jawRatio) / 2,
    chinRatio: ((initial.metrics.chinRatio ?? 0.36) + (verification.metrics.chinRatio ?? 0.36)) / 2,
    jawAngleDeg: ((initial.metrics.jawAngleDeg ?? 138) + (verification.metrics.jawAngleDeg ?? 138)) / 2,
    cheekWidthPx: (initial.metrics.cheekWidthPx + verification.metrics.cheekWidthPx) / 2,
    faceHeightPx: (initial.metrics.faceHeightPx + verification.metrics.faceHeightPx) / 2
  };
  const matches = rankFaceShapeMatches(combinedMetrics).slice(0, 3);
  if (matches.length < 3 || !matches[0] || Object.values(combinedMetrics).some((value) => !Number.isFinite(value))) {
    return { analysis: null, reason: 'invalid-analysis' };
  }

  const consistency =
    initial.shape === verification.shape &&
    differences.length <= 0.085 && differences.forehead <= 0.10 &&
    differences.jaw <= 0.11 && differences.chin <= 0.15 && differences.jawAngle <= 9 &&
    Math.min(initial.agreement, verification.agreement) >= 0.68
      ? 'stable' : 'borderline';

  return {
    analysis: {
      // Always use the top-ranked result from the fused measurements.
      shape: matches[0].shape,
      metrics: combinedMetrics,
      matches,
      agreement: Math.min(initial.agreement, verification.agreement),
      consistency
    },
    reason: null
  };
}

export function resolveStableFaceAnalysis(
  samples: FaceScanSample[],
  stableDurationMs: number,
  verificationSamples: FaceScanSample[],
  verificationDurationMs: number
): StableFaceAnalysis | null {
  return resolveStableFaceAnalysisWithDiagnostics(samples, stableDurationMs, verificationSamples, verificationDurationMs).analysis;
}

export function resolveStableFaceShape(
  samples: FaceScanSample[],
  stableDurationMs: number,
  verificationSamples: FaceScanSample[],
  verificationDurationMs: number
): FaceShape | null {
  return resolveStableFaceAnalysis(samples, stableDurationMs, verificationSamples, verificationDurationMs)?.shape ?? null;
}
