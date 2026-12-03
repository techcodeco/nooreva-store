import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeFaceFrame,
  classifyFaceMetrics,
  estimateHeadPose,
  FACE_SCAN_MIN_DURATION_MS,
  FACE_SCAN_MIN_SAMPLES,
  FACE_SCAN_POSE_MIN_DURATION_MS,
  FACE_SCAN_POSE_MIN_SAMPLES,
  FACE_SCAN_RECHECK_MIN_DURATION_MS,
  FACE_SCAN_RECHECK_MIN_SAMPLES,
  FACE_SCAN_STEPS,
  isScanPoseSatisfied,
  shouldRetainPoseStepProgress,
  FACE_SCAN_SIDE_MIN_YAW_DEG,
  FACE_SCAN_SIDE_MIN_NOSE_BIAS,
  FACE_SCAN_VERTICAL_MIN_PITCH_DEG,
  FACE_SCAN_POSE_MAX_GAP_FRAMES,
  rankFaceShapeMatches,
  resolveStableFaceAnalysis,
  resolveStableFaceAnalysisWithDiagnostics,
  resolveStableFaceShape
} from '../src/features/face-finder/face-shape-analysis.ts';

function matrixFor({ yaw = 0, pitch = 0, roll = 0 } = {}) {
  const y = yaw * Math.PI / 180;
  const p = pitch * Math.PI / 180;
  const r = roll * Math.PI / 180;
  const values = new Float32Array(16);
  // Pure-axis rotations in the column-major layout returned by MediaPipe JS.
  values[0] = Math.cos(y); values[2] = -Math.sin(y); values[8] = Math.sin(y); values[10] = Math.cos(y);
  values[5] = Math.cos(p); values[6] = Math.sin(p); values[9] = -Math.sin(p); values[10] = Math.cos(p);
  values[0] = Math.cos(r); values[1] = Math.sin(r); values[4] = -Math.sin(r); values[5] = Math.cos(r);
  values[15] = 1;
  // Tests isolate each axis, so callers should set only one non-zero angle.
  if (yaw && !pitch && !roll) {
    values.fill(0); values[0] = Math.cos(y); values[2] = -Math.sin(y); values[8] = Math.sin(y); values[10] = Math.cos(y); values[5] = 1; values[15] = 1;
  } else if (pitch && !yaw && !roll) {
    values.fill(0); values[0] = 1; values[5] = Math.cos(p); values[6] = Math.sin(p); values[9] = -Math.sin(p); values[10] = Math.cos(p); values[15] = 1;
  } else if (roll && !yaw && !pitch) {
    values.fill(0); values[0] = Math.cos(r); values[1] = Math.sin(r); values[4] = -Math.sin(r); values[5] = Math.cos(r); values[10] = 1; values[15] = 1;
  }
  return values;
}

function makeFace({ centerX = 0.5, centerY = 0.49, scale = 1 } = {}) {
  const landmarks = new Float32Array(478 * 3);
  const set = (index, x, y, z = 0) => {
    landmarks[index * 3] = centerX + (x - 0.5) * scale;
    landmarks[index * 3 + 1] = centerY + (y - 0.49) * scale;
    landmarks[index * 3 + 2] = z;
  };
  const oval = [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];
  oval.forEach((index, i) => {
    const a = -Math.PI / 2 + i * Math.PI * 2 / oval.length;
    set(index, 0.5 + Math.cos(a) * 0.19, 0.49 + Math.sin(a) * 0.33);
  });
  set(10, 0.5, 0.16); set(152, 0.5, 0.82);
  set(234, 0.31, 0.50); set(454, 0.69, 0.50);
  set(103, 0.32, 0.31); set(332, 0.68, 0.31);
  set(172, 0.34, 0.70); set(397, 0.66, 0.70);
  set(150, 0.44, 0.79); set(379, 0.56, 0.79);
  set(33, 0.42, 0.42); set(263, 0.58, 0.42);
  set(1, 0.5, 0.53, -0.02);
  return landmarks;
}

const stableMetrics = { lengthRatio: 1.38, foreheadRatio: 0.93, jawRatio: 0.87, chinRatio: 0.36, jawAngleDeg: 138, cheekWidthPx: 220, faceHeightPx: 304 };
const sample = () => ({ shape: 'oval', metrics: { ...stableMetrics } });

test('live guide follows the detected face contour and position', () => {
  const centered = analyzeFaceFrame(makeFace(), 640, 480);
  const shifted = analyzeFaceFrame(makeFace({ centerX: 0.61 }), 640, 480);
  assert.ok(centered?.outlinePath.startsWith('M'));
  assert.notEqual(centered.outlinePath, shifted.outlinePath);
  assert.ok(Math.abs((shifted.bounds.x + shifted.bounds.width / 2) - 0.61) < 0.03);
});

test('off-center, too-small and too-large faces are not accepted', () => {
  assert.equal(analyzeFaceFrame(makeFace({ centerX: 0.72 }), 640, 480)?.quality, 'center-face');
  assert.equal(analyzeFaceFrame(makeFace({ scale: 0.55 }), 640, 480)?.quality, 'move-closer');
  assert.equal(analyzeFaceFrame(makeFace({ scale: 1.42 }), 640, 480)?.quality, 'move-back');
});

test('MediaPipe column-major matrices are decoded into yaw, pitch and roll', () => {
  assert.ok(Math.abs(estimateHeadPose(matrixFor({ yaw: 20 }))?.yawDeg - 20) < 0.2);
  assert.ok(Math.abs(estimateHeadPose(matrixFor({ pitch: -18 }))?.pitchDeg + 18) < 0.2);
  assert.ok(Math.abs(estimateHeadPose(matrixFor({ roll: 12 }))?.rollDeg - 12) < 0.2);
});

test('six scan stages require four head movements and a final frontal recheck', () => {
  assert.deepEqual(FACE_SCAN_STEPS, ['front', 'turn-left', 'turn-right', 'look-up', 'look-down', 'recenter']);
  const sideA = { ...estimateHeadPose(matrixFor({ yaw: -20 }), -0.14), noseBias: -0.14 };
  const sideB = { ...estimateHeadPose(matrixFor({ yaw: 20 }), 0.14), noseBias: 0.14 };
  const up = estimateHeadPose(matrixFor({ pitch: -18 }));
  const down = estimateHeadPose(matrixFor({ pitch: 18 }));
  const front = { ...estimateHeadPose(matrixFor()), noseBias: 0.01 };
  const baseline = { yawDeg: 0, pitchDeg: 0, rollDeg: 0 };
  assert.equal(isScanPoseSatisfied('front', front), true);
  assert.equal(isScanPoseSatisfied('turn-left', sideA, baseline), true);
  assert.equal(isScanPoseSatisfied('turn-right', sideB, baseline, { sideYawSign: -1, sideNoseSign: -1 }), true);
  assert.equal(isScanPoseSatisfied('turn-right', sideA, baseline, { sideYawSign: -1, sideNoseSign: -1 }), false);
  assert.equal(isScanPoseSatisfied('look-up', up, baseline), true);
  assert.equal(isScanPoseSatisfied('look-down', down, baseline, { upPitchSign: -1 }), true);
  assert.equal(isScanPoseSatisfied('look-down', up, baseline, { upPitchSign: -1 }), false);
  assert.equal(isScanPoseSatisfied('recenter', front, baseline), true);
});

test('small natural head movements are accepted without requiring both pose signals', () => {
  const baseline = { yawDeg: 0, pitchDeg: 0, rollDeg: 0 };
  const smallYaw = { ...estimateHeadPose(matrixFor({ yaw: 8 })) , noseBias: 0.01 };
  const smallNoseShift = { ...estimateHeadPose(matrixFor()), noseBias: 0.052 };
  const smallPitchUp = estimateHeadPose(matrixFor({ pitch: -6 }));
  const smallPitchDown = estimateHeadPose(matrixFor({ pitch: 6 }));

  assert.equal(isScanPoseSatisfied('turn-left', smallYaw, baseline), true);
  assert.equal(isScanPoseSatisfied('turn-left', smallNoseShift, baseline), true);
  assert.equal(isScanPoseSatisfied('turn-right', { ...smallYaw, yawDeg: -8 }, baseline, { sideYawSign: 1 }), true);
  assert.equal(isScanPoseSatisfied('look-up', smallPitchUp, baseline), true);
  assert.equal(isScanPoseSatisfied('look-down', smallPitchDown, baseline, { upPitchSign: -1 }), true);
});

test('brief noisy pose frames preserve movement progress, while long gaps reset it', () => {
  assert.equal(shouldRetainPoseStepProgress('turn-left', true, 1, 0), true);
  assert.equal(shouldRetainPoseStepProgress('turn-left', true, 3, 1), true);
  assert.equal(shouldRetainPoseStepProgress('turn-left', true, 3, 2), false);
  assert.equal(shouldRetainPoseStepProgress('turn-left', false, 0, 0), false);
  assert.equal(shouldRetainPoseStepProgress('front', true, 3, 0), false);
  assert.equal(shouldRetainPoseStepProgress('recenter', true, 3, 0), false);
});

test('turn and tilt steps are relative to the neutral front pose', () => {
  const baseline = { yawDeg: 8, pitchDeg: 3, rollDeg: 1 };
  const insufficientTurn = { ...estimateHeadPose(matrixFor()), noseBias: 0.02 };
  assert.equal(isScanPoseSatisfied('turn-left', insufficientTurn, { yawDeg: 0, pitchDeg: 0, rollDeg: 0 }), false);
  const recentered = { ...estimateHeadPose(matrixFor()), yawDeg: 8, pitchDeg: 3, rollDeg: 1, noseBias: 0.01 };
  assert.equal(isScanPoseSatisfied('recenter', recentered, baseline), true);
  const notRecentered = { ...recentered, yawDeg: 20 };
  assert.equal(isScanPoseSatisfied('recenter', notRecentered, baseline), false);
});

test('a result requires two stable frontal captures with the same shape', () => {
  const initial = Array.from({ length: FACE_SCAN_MIN_SAMPLES }, sample);
  const verification = Array.from({ length: FACE_SCAN_RECHECK_MIN_SAMPLES }, sample);
  assert.equal(resolveStableFaceShape(initial.slice(0, -1), FACE_SCAN_MIN_DURATION_MS + 100, verification, FACE_SCAN_RECHECK_MIN_DURATION_MS), null);
  assert.equal(resolveStableFaceShape(initial, FACE_SCAN_MIN_DURATION_MS - 1, verification, FACE_SCAN_RECHECK_MIN_DURATION_MS), null);
  assert.equal(resolveStableFaceShape(initial, FACE_SCAN_MIN_DURATION_MS, verification.slice(0, -1), FACE_SCAN_RECHECK_MIN_DURATION_MS), null);
  assert.equal(resolveStableFaceShape(initial, FACE_SCAN_MIN_DURATION_MS, verification, FACE_SCAN_RECHECK_MIN_DURATION_MS - 1), null);
  assert.equal(resolveStableFaceShape(initial, FACE_SCAN_MIN_DURATION_MS, verification, FACE_SCAN_RECHECK_MIN_DURATION_MS), 'oval');
});

test('unstable or inconsistent frontal proportions do not produce a premature result', () => {
  const unstable = Array.from({ length: FACE_SCAN_MIN_SAMPLES }, (_, index) => ({
    shape: 'oval',
    metrics: { ...stableMetrics, lengthRatio: index % 2 ? 1.12 : 1.62 }
  }));
  const stable = Array.from({ length: FACE_SCAN_MIN_SAMPLES }, sample);
  const changedVerification = Array.from({ length: FACE_SCAN_RECHECK_MIN_SAMPLES }, () => ({
    shape: 'oval',
    metrics: { ...stableMetrics, jawRatio: 0.68 }
  }));
  assert.equal(resolveStableFaceShape(unstable, 8000, stable, 2600), null);
  assert.equal(resolveStableFaceShape(stable, 8000, changedVerification, 2600), null);
});

test('the classifier supports the nine reference face-shape groups', () => {
  const cases = [
    ['rounded-rectangle', { lengthRatio: 1.60, foreheadRatio: 0.91, jawRatio: 0.88, jawAngleDeg: 132 }],
    ['rectangle', { lengthRatio: 1.60, foreheadRatio: 0.91, jawRatio: 0.88, jawAngleDeg: 153 }],
    ['round', { lengthRatio: 1.22, foreheadRatio: 0.91, jawRatio: 0.90, jawAngleDeg: 130 }],
    ['square', { lengthRatio: 1.36, foreheadRatio: 0.95, jawRatio: 0.93, jawAngleDeg: 150 }],
    ['inverted-triangle', { lengthRatio: 1.38, foreheadRatio: 0.98, jawRatio: 0.78, chinRatio: 0.25, jawAngleDeg: 138 }],
    ['heart', { lengthRatio: 1.38, foreheadRatio: 0.96, jawRatio: 0.80, chinRatio: 0.36, jawAngleDeg: 138 }],
    ['diamond', { lengthRatio: 1.38, foreheadRatio: 0.80, jawRatio: 0.82, chinRatio: 0.34, jawAngleDeg: 138 }],
    ['triangle', { lengthRatio: 1.38, foreheadRatio: 0.78, jawRatio: 0.95, chinRatio: 0.40, jawAngleDeg: 138 }],
    ['oval', { lengthRatio: 1.38, foreheadRatio: 0.93, jawRatio: 0.87, chinRatio: 0.36, jawAngleDeg: 138 }]
  ];
  for (const [expected, metrics] of cases) assert.equal(classifyFaceMetrics(metrics), expected);
});

test('invalid landmarks and invalid transformation matrices are rejected safely', () => {
  const invalid = makeFace();
  invalid[3] = Number.NaN;
  assert.equal(analyzeFaceFrame(invalid, 640, 480), null);
  assert.equal(estimateHeadPose(new Float32Array(10)), null);
});


test('shortened scan timings retain multi-frame checks while reducing the hold time', () => {
  assert.equal(FACE_SCAN_MIN_SAMPLES, 22);
  assert.equal(FACE_SCAN_MIN_DURATION_MS, 2400);
  assert.equal(FACE_SCAN_POSE_MIN_SAMPLES, 3);
  assert.equal(FACE_SCAN_POSE_MIN_DURATION_MS, 260);
  assert.equal(FACE_SCAN_SIDE_MIN_YAW_DEG, 7.5);
  assert.equal(FACE_SCAN_SIDE_MIN_NOSE_BIAS, 0.045);
  assert.equal(FACE_SCAN_VERTICAL_MIN_PITCH_DEG, 5.5);
  assert.equal(FACE_SCAN_POSE_MAX_GAP_FRAMES, 2);
  assert.equal(FACE_SCAN_RECHECK_MIN_SAMPLES, 14);
  assert.equal(FACE_SCAN_RECHECK_MIN_DURATION_MS, 1450);
});

test('face-shape similarity ranking returns three ordered, bounded percentage scores', () => {
  const ranked = rankFaceShapeMatches(stableMetrics);
  assert.equal(ranked.length, 9);
  assert.equal(ranked[0].shape, 'oval');
  assert.equal(ranked[0].score, 100);
  assert.ok(ranked.every((match) => match.score >= 1 && match.score <= 100));
  assert.ok(ranked.every((match, index) => index === 0 || ranked[index - 1].score >= match.score));
  assert.equal(new Set(ranked.slice(0, 3).map((match) => match.shape)).size, 3);
});

test('stable face analysis returns a primary shape and its three nearest geometric profiles', () => {
  const initial = Array.from({ length: FACE_SCAN_MIN_SAMPLES }, sample);
  const verification = Array.from({ length: FACE_SCAN_RECHECK_MIN_SAMPLES }, sample);
  const result = resolveStableFaceAnalysis(initial, FACE_SCAN_MIN_DURATION_MS, verification, FACE_SCAN_RECHECK_MIN_DURATION_MS);
  assert.equal(result?.shape, 'oval');
  assert.equal(result?.matches.length, 3);
  assert.equal(result?.matches[0].shape, 'oval');
});


test('geometric similarity places each reference profile first for its representative measurements', () => {
  const cases = [
    ['rounded-rectangle', { lengthRatio: 1.60, foreheadRatio: 0.91, jawRatio: 0.88, chinRatio: 0.36, jawAngleDeg: 132, cheekWidthPx: 220, faceHeightPx: 352 }],
    ['rectangle', { lengthRatio: 1.60, foreheadRatio: 0.91, jawRatio: 0.88, chinRatio: 0.36, jawAngleDeg: 153, cheekWidthPx: 220, faceHeightPx: 352 }],
    ['round', { lengthRatio: 1.22, foreheadRatio: 0.91, jawRatio: 0.90, chinRatio: 0.38, jawAngleDeg: 130, cheekWidthPx: 220, faceHeightPx: 268 }],
    ['square', { lengthRatio: 1.36, foreheadRatio: 0.95, jawRatio: 0.93, chinRatio: 0.40, jawAngleDeg: 150, cheekWidthPx: 220, faceHeightPx: 299 }],
    ['inverted-triangle', { lengthRatio: 1.38, foreheadRatio: 0.98, jawRatio: 0.78, chinRatio: 0.25, jawAngleDeg: 138, cheekWidthPx: 220, faceHeightPx: 304 }],
    ['heart', { lengthRatio: 1.38, foreheadRatio: 0.96, jawRatio: 0.80, chinRatio: 0.36, jawAngleDeg: 138, cheekWidthPx: 220, faceHeightPx: 304 }],
    ['diamond', { lengthRatio: 1.38, foreheadRatio: 0.80, jawRatio: 0.82, chinRatio: 0.34, jawAngleDeg: 138, cheekWidthPx: 220, faceHeightPx: 304 }],
    ['triangle', { lengthRatio: 1.38, foreheadRatio: 0.78, jawRatio: 0.95, chinRatio: 0.40, jawAngleDeg: 138, cheekWidthPx: 220, faceHeightPx: 304 }],
    ['oval', stableMetrics]
  ];
  for (const [expected, metrics] of cases) assert.equal(rankFaceShapeMatches(metrics)[0].shape, expected);
});


test('primary face label always matches the highest geometric similarity score', () => {
  const cases = [
    { lengthRatio: 1.25, foreheadRatio: 0.77, jawRatio: 0.715, chinRatio: 0.57, jawAngleDeg: 120, cheekWidthPx: 220, faceHeightPx: 275 },
    { lengthRatio: 1.38, foreheadRatio: 0.80, jawRatio: 0.82, chinRatio: 0.34, jawAngleDeg: 138, cheekWidthPx: 220, faceHeightPx: 304 },
    stableMetrics
  ];
  for (const metrics of cases) {
    assert.equal(classifyFaceMetrics(metrics), rankFaceShapeMatches(metrics)[0].shape);
  }
});


test('stable frontal analysis accepts boundary-label flicker when the measured geometry is steady', () => {
  const initial = Array.from({ length: FACE_SCAN_MIN_SAMPLES }, (_, index) => ({
    shape: index % 2 ? 'triangle' : 'oval',
    metrics: { ...stableMetrics }
  }));
  const verification = Array.from({ length: FACE_SCAN_RECHECK_MIN_SAMPLES }, () => ({
    shape: 'oval',
    metrics: { ...stableMetrics }
  }));
  const result = resolveStableFaceAnalysisWithDiagnostics(initial, FACE_SCAN_MIN_DURATION_MS, verification, FACE_SCAN_RECHECK_MIN_DURATION_MS);
  assert.ok(result.analysis);
  assert.equal(result.analysis.shape, result.analysis.matches[0].shape);
  assert.equal(result.analysis.consistency, 'borderline');
  assert.equal(result.reason, null);
});

test('slightly different but stable frontal captures are fused instead of discarded', () => {
  const initial = Array.from({ length: FACE_SCAN_MIN_SAMPLES }, sample);
  const verification = Array.from({ length: FACE_SCAN_RECHECK_MIN_SAMPLES }, () => ({
    shape: 'triangle',
    metrics: { ...stableMetrics, foreheadRatio: 1.02, jawRatio: 0.94, jawAngleDeg: 145 }
  }));
  const result = resolveStableFaceAnalysisWithDiagnostics(initial, FACE_SCAN_MIN_DURATION_MS, verification, FACE_SCAN_RECHECK_MIN_DURATION_MS);
  assert.ok(result.analysis);
  assert.equal(result.analysis.consistency, 'borderline');
  assert.equal(result.analysis.matches.length, 3);
});

test('diagnostics identify missing or inconsistent captures instead of returning an unexplained null', () => {
  const tooFewInitial = resolveStableFaceAnalysisWithDiagnostics([], FACE_SCAN_MIN_DURATION_MS, [], FACE_SCAN_RECHECK_MIN_DURATION_MS);
  assert.equal(tooFewInitial.analysis, null);
  assert.equal(tooFewInitial.reason, 'insufficient-initial-capture');

  const initial = Array.from({ length: FACE_SCAN_MIN_SAMPLES }, sample);
  const farVerification = Array.from({ length: FACE_SCAN_RECHECK_MIN_SAMPLES }, () => ({
    shape: 'square',
    metrics: { ...stableMetrics, jawRatio: 0.56, foreheadRatio: 1.14, chinRatio: 0.60, jawAngleDeg: 165 }
  }));
  const mismatch = resolveStableFaceAnalysisWithDiagnostics(initial, FACE_SCAN_MIN_DURATION_MS, farVerification, FACE_SCAN_RECHECK_MIN_DURATION_MS);
  assert.equal(mismatch.analysis, null);
  assert.equal(mismatch.reason, 'frontal-captures-mismatch');
});
