'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Camera, Check, CheckCircle2, CircleHelp, LoaderCircle, ScanFace, ShieldCheck, Sparkles, Volume2, VolumeX, X, XCircle } from 'lucide-react';
import { mockProducts } from '@/data/mock/products';
import { ProductCard } from '@/components/storefront/product-card';
import {
  analyzeFaceFrame,
  FACE_SCAN_MAX_DURATION_MS,
  FACE_SCAN_MIN_DURATION_MS,
  FACE_SCAN_MIN_SAMPLES,
  FACE_SCAN_RECHECK_MIN_DURATION_MS,
  FACE_SCAN_RECHECK_MIN_SAMPLES,
  FACE_SCAN_POSE_MIN_DURATION_MS,
  FACE_SCAN_POSE_MIN_SAMPLES,
  FACE_SCAN_POSE_MAX_GAP_FRAMES,
  FACE_SCAN_STEPS,
  isScanPoseSatisfied,
  shouldRetainPoseStepProgress,
  resolveStableFaceAnalysisWithDiagnostics,
  type FaceAnalysisFailureReason,
  type FaceQuality,
  type FaceScanSample,
  type FaceScanStep,
  type FaceShape,
  type FaceShapeMatch,
  type StableFaceAnalysis,
  type HeadPose,
  type ScanDirectionCalibration
} from '@/features/face-finder/face-shape-analysis';
import {
  FACE_SHAPE_LABELS,
  FRAME_STYLE_COMPATIBILITY,
  FRAME_STYLE_LABELS,
  isProductRecommendedForFace
} from '@/features/face-finder/frame-style-compatibility';

type FinderStatus = 'idle' | 'starting' | 'loading' | 'scanning' | 'complete' | 'error';
type FaceWorker = Worker;
type FaceBounds = { x: number; y: number; width: number; height: number };

function buildDirectionArrowPath(step: FaceScanStep, bounds: FaceBounds | null, width: number, height: number) {
  if (!bounds || step === 'front' || step === 'recenter') return '';
  const cx = (bounds.x + bounds.width / 2) * width;
  const cy = (bounds.y + bounds.height / 2) * height;
  const rx = Math.max(54, bounds.width * width * 0.66);
  const ry = Math.max(62, bounds.height * height * 0.68);
  // The camera preview is mirrored with scaleX(-1): raw-left is the user's
  // visible right, so the arrow stays aligned with the user's physical direction.
  if (step === 'turn-left') return `M ${cx - rx * 0.82} ${cy + ry * 0.08} C ${cx - rx * 1.06} ${cy + ry * 0.20}, ${cx - rx * 1.24} ${cy + ry * 0.12}, ${cx - rx * 1.55} ${cy + ry * 0.02}`;
  if (step === 'turn-right') return `M ${cx + rx * 0.82} ${cy + ry * 0.08} C ${cx + rx * 1.06} ${cy + ry * 0.20}, ${cx + rx * 1.24} ${cy + ry * 0.12}, ${cx + rx * 1.55} ${cy + ry * 0.02}`;
  if (step === 'look-up') return `M ${cx - rx * 0.92} ${cy + ry * 0.58} C ${cx - rx * 1.26} ${cy + ry * 0.14}, ${cx - rx * 1.26} ${cy - ry * 0.22}, ${cx - rx * 0.92} ${cy - ry * 0.64}`;
  return `M ${cx + rx * 0.92} ${cy - ry * 0.64} C ${cx + rx * 1.26} ${cy - ry * 0.22}, ${cx + rx * 1.26} ${cy + ry * 0.14}, ${cx + rx * 0.92} ${cy + ry * 0.58}`;
}

const scanCopy: Record<FaceScanStep, { fa: string; en: string; instructionFa: string; instructionEn: string }> = {
  front: { fa: 'نمای روبه‌رو', en: 'Front view', instructionFa: 'مستقیم به لنز نگاه کن؛ صورتت را وسط قاب نگه دار و حرکت نکن.', instructionEn: 'Look into the lens, keep your face centred and hold still.' },
  'turn-left': { fa: 'چرخش آرام به چپ', en: 'Turn gently left', instructionFa: 'سرت را به سمت شانهٔ چپ خودت بچرخان؛ شانه‌ها ثابت بمانند.', instructionEn: 'Turn toward your left shoulder. Keep your shoulders still.' },
  'turn-right': { fa: 'چرخش آرام به راست', en: 'Turn gently right', instructionFa: 'حالا سرت را به سمت شانهٔ راست خودت بچرخان؛ شانه‌ها ثابت بمانند.', instructionEn: 'Now turn toward your right shoulder. Keep your shoulders still.' },
  'look-up': { fa: 'زاویه کمی رو به بالا', en: 'Look slightly up', instructionFa: 'سر و چانه‌ات را کمی بالا بیاور؛ فقط یک حرکت کوچک کافی است.', instructionEn: 'Lift your chin a little. A small movement is enough.' },
  'look-down': { fa: 'زاویه کمی رو به پایین', en: 'Look slightly down', instructionFa: 'سر و چانه‌ات را کمی پایین بیاور؛ فقط یک حرکت کوچک کافی است.', instructionEn: 'Now lower your chin slightly. Do not look all the way down.' },
  recenter: { fa: 'بازگشت به نمای روبه‌رو', en: 'Return to front view', instructionFa: 'دوباره مستقیم به دوربین نگاه کن و سرت را ثابت نگه دار.', instructionEn: 'Face the camera again and hold still for the final check.' }
};

const qualityCopy: Record<Exclude<FaceQuality, 'ready'>, { fa: string; en: string }> = {
  'find-face': { fa: 'تمام صورت باید داخل کادر دیده شود.', en: 'Keep your full face inside the camera view.' },
  'center-face': { fa: 'صورتت را کمی به مرکز کادر نزدیک کن.', en: 'Move your face toward the center of the frame.' },
  'move-closer': { fa: 'کمی به دوربین نزدیک‌تر شو.', en: 'Move a little closer to the camera.' },
  'move-back': { fa: 'کمی از دوربین فاصله بگیر.', en: 'Move a little farther from the camera.' },
  'face-camera': { fa: 'صورتت را مستقیم رو به دوربین نگه دار.', en: 'Face the camera directly.' },
  'level-head': { fa: 'سرت را صاف نگه دار و به طرفین خم نکن.', en: 'Keep your head level; avoid tilting sideways.' }
};

type PersianGuidanceClip = 'front' | 'turn-left' | 'turn-right' | 'look-up' | 'look-down' | 'position-face' | 'move-closer' | 'move-back';

const PERSIAN_GUIDANCE_CLIPS: readonly PersianGuidanceClip[] = [
  'front', 'turn-left', 'turn-right', 'look-up', 'look-down', 'position-face', 'move-closer', 'move-back'
];

const STEP_AUDIO_CLIPS: Record<FaceScanStep, PersianGuidanceClip> = {
  front: 'front',
  'turn-left': 'turn-left',
  'turn-right': 'turn-right',
  'look-up': 'look-up',
  'look-down': 'look-down',
  recenter: 'front'
};

const QUALITY_AUDIO_CLIPS: Record<Exclude<FaceQuality, 'ready'>, PersianGuidanceClip> = {
  'find-face': 'position-face',
  'center-face': 'position-face',
  'move-closer': 'move-closer',
  'move-back': 'move-back',
  'face-camera': 'position-face',
  'level-head': 'position-face'
};

const ACTIVE_STATUSES: FinderStatus[] = ['starting', 'loading', 'scanning'];
const FRAME_STYLE_ORDER = Object.keys(FRAME_STYLE_COMPATIBILITY) as (keyof typeof FRAME_STYLE_COMPATIBILITY)[];

export function FaceFinder({ locale }: { locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';
  const videoRef = useRef<HTMLVideoElement>(null);
  const workerRef = useRef<FaceWorker | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const inferenceBusyRef = useRef(false);
  const inferenceStartedAtRef = useRef(0);
  const consecutiveFrameErrorsRef = useRef(0);
  const lastFrameRef = useRef(0);
  const frontSamplesRef = useRef<FaceScanSample[]>([]);
  const frontStableDurationRef = useRef(0);
  const recenterStableDurationRef = useRef(0);
  const recenterSamplesRef = useRef<FaceScanSample[]>([]);
  const stepPoseSamplesRef = useRef<HeadPose[]>([]);
  const directionCalibrationRef = useRef<ScanDirectionCalibration>({});
  const stepStartedAtRef = useRef<number | null>(null);
  const stepFrameCountRef = useRef(0);
  const stepInvalidFramesRef = useRef(0);
  const scanStartedAtRef = useRef(0);
  const smoothedLandmarksRef = useRef<Float32Array | null>(null);
  const statusRef = useRef<FinderStatus>('idle');
  const scanSessionRef = useRef(0);
  const stepIndexRef = useRef(0);
  const lastMessageAtRef = useRef(0);
  const lastSpokenAtRef = useRef(0);
  const backendRef = useRef('—');
  const baselinePoseRef = useRef<Pick<HeadPose, 'yawDeg' | 'pitchDeg' | 'rollDeg'> | null>(null);
  const frontPoseSamplesRef = useRef<HeadPose[]>([]);

  const [status, setStatus] = useState<FinderStatus>('idle');
  const [gender, setGender] = useState<'women' | 'men' | ''>('');
  const [shape, setShape] = useState<FaceShape | null>(null);
  const [snapshot, setSnapshot] = useState('');
  const [message, setMessage] = useState(fa ? 'برای شروع، دوربین را فعال کن.' : 'Enable your camera when you are ready.');
  const [backend, setBackend] = useState('—');
  const [scanProgress, setScanProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [stepProgress, setStepProgress] = useState(0);
  const [guidePath, setGuidePath] = useState('');
  const [scanHint, setScanHint] = useState<FaceQuality>('find-face');
  const [cameraSize, setCameraSize] = useState({ width: 640, height: 480 });
  const [guideBounds, setGuideBounds] = useState<FaceBounds | null>(null);
  const [matches, setMatches] = useState<FaceShapeMatch[]>([]);
  const [analysisConsistency, setAnalysisConsistency] = useState<'stable' | 'borderline' | null>(null);
  const [voiceGuidance, setVoiceGuidance] = useState(true);
  const voiceGuidanceRef = useRef(true);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [audioPlaybackError, setAudioPlaybackError] = useState(false);
  const guidanceAudioRef = useRef<Map<PersianGuidanceClip, HTMLAudioElement>>(new Map());
  const activeGuidanceAudioRef = useRef<HTMLAudioElement | null>(null);

  const isActive = ACTIVE_STATUSES.includes(status);
  const currentStep = FACE_SCAN_STEPS[Math.min(stepIndex, FACE_SCAN_STEPS.length - 1)];
  const currentStepCopy = scanCopy[currentStep];
  const directionArrowPath = buildDirectionArrowPath(currentStep, guideBounds, cameraSize.width, cameraSize.height);

  const speakInstruction = useCallback((text: string, force = false) => {
    if ((!voiceGuidanceRef.current && !force) || typeof window === 'undefined' || !('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return;
    try {
      const synthesis = window.speechSynthesis;
      synthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.94;
      utterance.pitch = 1;
      const voice = synthesis.getVoices().find((candidate) => candidate.lang.toLowerCase().startsWith('en'));
      if (voice) utterance.voice = voice;
      synthesis.speak(utterance);
    } catch { /* English speech is best-effort; Persian uses bundled recordings. */ }
  }, []);

  const stopGuidancePlayback = useCallback(() => {
    const active = activeGuidanceAudioRef.current;
    if (active) {
      active.pause();
      try { active.currentTime = 0; } catch { /* Ignore media reset races. */ }
      activeGuidanceAudioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  const playPersianClip = useCallback((clip: PersianGuidanceClip) => {
    if (typeof window === 'undefined') return;
    let audio = guidanceAudioRef.current.get(clip);
    if (!audio) {
      audio = new Audio(`/audio/face-finder/fa/${clip}.mp3`);
      audio.preload = 'auto';
      audio.addEventListener('error', () => setAudioPlaybackError(true), { once: true });
      audio.addEventListener('ended', () => {
        if (activeGuidanceAudioRef.current === audio) activeGuidanceAudioRef.current = null;
      });
      guidanceAudioRef.current.set(clip, audio);
    }
    const previous = activeGuidanceAudioRef.current;
    if (previous && previous !== audio) {
      previous.pause();
      try { previous.currentTime = 0; } catch { /* Ignore media reset races. */ }
    }
    activeGuidanceAudioRef.current = audio;
    try {
      audio.currentTime = 0;
      const playback = audio.play();
      if (playback) {
        void playback.then(() => setAudioPlaybackError(false)).catch(() => setAudioPlaybackError(true));
      }
    } catch {
      setAudioPlaybackError(true);
    }
  }, []);

  const announceGuidance = useCallback((clip: PersianGuidanceClip, text: string, force = false) => {
    if (!voiceGuidanceRef.current && !force) return;
    if (fa) playPersianClip(clip);
    else speakInstruction(text, force);
  }, [fa, playPersianClip, speakInstruction]);

  const announceStep = useCallback((step: FaceScanStep, force = false) => {
    const prompt = scanCopy[step];
    announceGuidance(STEP_AUDIO_CLIPS[step], fa ? prompt.instructionFa : prompt.instructionEn, force);
  }, [announceGuidance, fa]);

  const announceQuality = useCallback((quality: Exclude<FaceQuality, 'ready'>, force = false) => {
    const prompt = qualityCopy[quality];
    announceGuidance(QUALITY_AUDIO_CLIPS[quality], fa ? prompt.fa : prompt.en, force);
  }, [announceGuidance, fa]);

  useEffect(() => {
    if (!fa) return;
    const audioElements = PERSIAN_GUIDANCE_CLIPS.map((clip) => {
      const audio = new Audio(`/audio/face-finder/fa/${clip}.mp3`);
      audio.preload = 'auto';
      audio.addEventListener('error', () => setAudioPlaybackError(true), { once: true });
      audio.addEventListener('ended', () => {
        if (activeGuidanceAudioRef.current === audio) activeGuidanceAudioRef.current = null;
      });
      guidanceAudioRef.current.set(clip, audio);
      audio.load();
      return audio;
    });
    return () => {
      audioElements.forEach((audio) => { audio.pause(); audio.removeAttribute('src'); audio.load(); });
      guidanceAudioRef.current.clear();
      activeGuidanceAudioRef.current = null;
    };
  }, [fa]);

  useEffect(() => {
    const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    // Persian guidance is bundled locally and does not depend on an installed system voice.
    const canGuide = fa || canSpeak;
    setSpeechSupported(canGuide);
    if (!canGuide) { setVoiceGuidance(false); voiceGuidanceRef.current = false; }
    const savedProfile = window.localStorage.getItem('nooreva.profile.gender');
    const savedFinder = window.localStorage.getItem('nooreva.finder.gender');
    const validPreference = [savedProfile, savedFinder].find((value) => value === 'women' || value === 'men');
    if (validPreference === 'women' || validPreference === 'men') setGender(validPreference);
    if (savedFinder === 'other' || savedFinder === 'unisex') window.localStorage.removeItem('nooreva.finder.gender');
  }, [fa]);

  const changeGender = (value: 'women' | 'men') => {
    if (isActive) return;
    setGender(value);
    window.localStorage.setItem('nooreva.finder.gender', value);
  };

  const toggleVoiceGuidance = () => {
    const next = !voiceGuidanceRef.current;
    voiceGuidanceRef.current = next;
    setVoiceGuidance(next);
    if (!next) {
      stopGuidancePlayback();
      return;
    }
    setAudioPlaybackError(false);
    announceStep(currentStep, true);
  };

  const suggestions = useMemo(() => {
    if (!shape || !gender) return [];
    return mockProducts.filter((product) => product.status === 'published' && product.category === 'eyewear' && (product.audience === 'unisex' || product.audience === gender) && isProductRecommendedForFace(product, shape));
  }, [gender, shape]);

  const setFinderStatus = useCallback((next: FinderStatus) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  const releaseResources = useCallback(() => {
    stopGuidancePlayback();
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const stream = streamRef.current;
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    const worker = workerRef.current;
    if (worker) {
      workerRef.current = null;
      try {
        const forceStop = window.setTimeout(() => worker.terminate(), 1200);
        const onDisposed = (event: MessageEvent<{ type?: string }>) => {
          if (event.data?.type !== 'DISPOSED') return;
          window.clearTimeout(forceStop);
          worker.removeEventListener('message', onDisposed);
          worker.terminate();
        };
        worker.addEventListener('message', onDisposed);
        worker.postMessage({ type: 'DISPOSE' });
      } catch { worker.terminate(); }
    }
    inferenceBusyRef.current = false;
    inferenceStartedAtRef.current = 0;
    consecutiveFrameErrorsRef.current = 0;
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.srcObject = null;
    }
  }, [stopGuidancePlayback]);

  useEffect(() => () => {
    scanSessionRef.current += 1;
    releaseResources();
  }, [releaseResources]);

  const resetScanProgress = () => {
    stepStartedAtRef.current = null;
    stepFrameCountRef.current = 0;
    stepInvalidFramesRef.current = 0;
    frontSamplesRef.current = [];
    frontStableDurationRef.current = 0;
    recenterStableDurationRef.current = 0;
    recenterSamplesRef.current = [];
    stepPoseSamplesRef.current = [];
    directionCalibrationRef.current = {};
    baselinePoseRef.current = null;
    frontPoseSamplesRef.current = [];
    stepIndexRef.current = 0;
    setStepIndex(0);
    setStepProgress(0);
    setScanProgress(0);
    smoothedLandmarksRef.current = null;
  };

  const cancelScan = (cancelled = true) => {
    scanSessionRef.current += 1;
    releaseResources();
    resetScanProgress();
    setShape(null);
    setSnapshot('');
    setGuidePath('');
    setGuideBounds(null);
    setMatches([]);
    setAnalysisConsistency(null);
    setScanHint('find-face');
    setFinderStatus('idle');
    setMessage(cancelled
      ? (fa ? 'اسکن لغو شد؛ هر زمان آماده بودی دوباره شروع کن.' : 'Scan cancelled. You can start again whenever you are ready.')
      : (fa ? 'برای شروع، دوربین را فعال کن.' : 'Enable your camera when you are ready.'));
  };

  const completeScan = (video: HTMLVideoElement, analysis: StableFaceAnalysis, scanBackend: string) => {
    if (!analysis.shape || !Array.isArray(analysis.matches) || analysis.matches.length < 3) {
      throw new Error('Final face analysis did not contain a complete shape ranking.');
    }
    setShape(analysis.shape);
    setMatches(analysis.matches.slice(0, 3));
    setAnalysisConsistency(analysis.consistency);
    setScanProgress(100);
    setStepProgress(100);
    setMessage(fa ? 'تحلیل چندمرحله‌ای کامل شد؛ سه فرم نزدیک به چهره‌ات آماده‌اند.' : 'The guided scan is complete. Your three closest face-shape matches are ready.');
    const previewCanvas = document.createElement('canvas');
    previewCanvas.width = 360;
    previewCanvas.height = Math.round(360 * ((video.videoHeight || 480) / (video.videoWidth || 640)));
    const context = previewCanvas.getContext('2d');
    context?.drawImage(video, 0, 0, previewCanvas.width, previewCanvas.height);
    try { setSnapshot(previewCanvas.toDataURL('image/jpeg', 0.72)); } catch { setSnapshot(''); }
    setBackend(scanBackend);
    setFinderStatus('complete');
    releaseResources();
  };

  const startAnalysis = async () => {
    if (!gender) { setMessage(fa ? 'ابتدا جنسیت موردنظر را انتخاب کن.' : 'Choose a shopping preference first.'); return; }
    if (statusRef.current === 'starting' || statusRef.current === 'loading' || statusRef.current === 'scanning') return;
    releaseResources();
    setAudioPlaybackError(false);
    announceStep('front');
    lastSpokenAtRef.current = performance.now();
    const sessionId = ++scanSessionRef.current;
    setShape(null);
    setMatches([]);
    setAnalysisConsistency(null);
    setSnapshot('');
    setGuideBounds(null);
    setBackend('—');
    backendRef.current = '—';
    resetScanProgress();
    setGuidePath('');
    setScanHint('find-face');
    setFinderStatus('starting');
    inferenceStartedAtRef.current = 0;
    consecutiveFrameErrorsRef.current = 0;
    setMessage(fa ? 'در حال درخواست اجازه دوربین…' : 'Requesting camera permission…');

    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error(fa ? 'دسترسی دوربین فقط روی HTTPS یا localhost امکان‌پذیر است.' : 'Camera access requires HTTPS or localhost.');
      const compact = window.matchMedia('(max-width: 700px)').matches;
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: 'user' }, width: { ideal: compact ? 640 : 960 }, height: { ideal: compact ? 480 : 720 }, frameRate: { ideal: 20, max: 24 } }
      });
      if (sessionId !== scanSessionRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) throw new Error(fa ? 'نمای دوربین در دسترس نیست.' : 'Camera preview is unavailable.');
      video.srcObject = stream;
      await video.play();
      if (sessionId !== scanSessionRef.current) return;
      if (video.videoWidth && video.videoHeight) setCameraSize({ width: video.videoWidth, height: video.videoHeight });

      setFinderStatus('loading');
      setMessage(fa ? 'در حال بارگذاری مدل تشخیص چهره…' : 'Loading the face-landmark model…');
      const worker = new Worker('/workers/nooreva-face.worker.js', { name: 'nooreva-face-finder' });
      workerRef.current = worker;

      worker.addEventListener('message', (event: MessageEvent<{ type: string; message?: string; backend?: string; found?: boolean; landmarks?: Float32Array; matrix?: Float32Array }>) => {
        if (sessionId !== scanSessionRef.current || workerRef.current !== worker) return;
        const data = event.data;
        if (data.type === 'STATUS') {
          if (data.message) {
            if (fa) setMessage(data.message);
            else if (data.message.includes('دریافت مدل از مخزن رسمی')) setMessage('The local model is missing. Fetching the official model…');
            else if (data.message.includes('دریافت مدل')) setMessage('Downloading the face-landmark model…');
            else if (data.message.includes('GPU')) setMessage('Preparing GPU processing…');
            else if (data.message.includes('CPU')) setMessage('Preparing CPU / WASM processing…');
          }
          return;
        }
        if (data.type === 'READY') {
          const readyBackend = data.backend || 'WASM';
          setBackend(readyBackend);
          backendRef.current = readyBackend;
          setFinderStatus('scanning');
          scanStartedAtRef.current = performance.now();
          lastMessageAtRef.current = 0;
          setMessage(fa ? scanCopy.front.instructionFa : scanCopy.front.instructionEn);
          if (performance.now() - lastSpokenAtRef.current > 6500) {
            announceStep('front');
            lastSpokenAtRef.current = performance.now();
          }
          const scanFrame = async (now: number) => {
            if (statusRef.current !== 'scanning' || workerRef.current !== worker || sessionId !== scanSessionRef.current) return;
            if (inferenceBusyRef.current && inferenceStartedAtRef.current > 0 && now - inferenceStartedAtRef.current > 5000) {
              setFinderStatus('error');
              setMessage(fa ? 'پردازش تصویر پاسخ نداد. دوربین را دوباره فعال کن و یک بار دیگر تلاش کن.' : 'The face processor stopped responding. Restart the camera and try again.');
              releaseResources();
              return;
            }
            if (scanStartedAtRef.current && now - scanStartedAtRef.current >= FACE_SCAN_MAX_DURATION_MS) {
              setFinderStatus('error');
              setMessage(fa ? 'اسکن چندزاویه‌ای در زمان تعیین‌شده کامل نشد. نور و فاصله را تنظیم کن و دوباره تلاش کن.' : 'The multi-angle scan did not finish in time. Adjust lighting and distance, then try again.');
              releaseResources();
              return;
            }
            if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !inferenceBusyRef.current && now - lastFrameRef.current > 90) {
              inferenceBusyRef.current = true;
              lastFrameRef.current = now;
              try {
                const bitmap = await createImageBitmap(video);
                if (workerRef.current === worker && statusRef.current === 'scanning' && sessionId === scanSessionRef.current) {
                  inferenceStartedAtRef.current = performance.now();
                  worker.postMessage({ type: 'FRAME', bitmap, timestampMs: now }, [bitmap]);
                }
                else bitmap.close();
              } catch {
                inferenceBusyRef.current = false;
                inferenceStartedAtRef.current = 0;
                consecutiveFrameErrorsRef.current += 1;
                if (consecutiveFrameErrorsRef.current >= 4) {
                  setFinderStatus('error');
                  setMessage(fa ? 'تصویر دوربین قابل پردازش نیست. صفحه را دوباره باز کن و دسترسی دوربین را بررسی کن.' : 'Camera frames could not be processed. Reload the page and check camera access.');
                  releaseResources();
                  return;
                }
              }
            }
            if (statusRef.current === 'scanning' && sessionId === scanSessionRef.current) rafRef.current = requestAnimationFrame(scanFrame);
          };
          rafRef.current = requestAnimationFrame(scanFrame);
          return;
        }
        if (data.type === 'BACKEND_CHANGED') {
          setBackend(data.backend || 'CPU');
          backendRef.current = data.backend || 'CPU';
          return;
        }
        if (data.type === 'RESULT') {
          inferenceBusyRef.current = false;
          inferenceStartedAtRef.current = 0;
          consecutiveFrameErrorsRef.current = 0;
          const now = performance.now();
          const elapsed = now - scanStartedAtRef.current;
          const step = FACE_SCAN_STEPS[stepIndexRef.current];
          const resetCurrentStep = () => {
            stepStartedAtRef.current = null;
            stepFrameCountRef.current = 0;
            stepInvalidFramesRef.current = 0;
            setStepProgress(0);
            if (step === 'front') {
              frontSamplesRef.current = [];
              frontPoseSamplesRef.current = [];
            }
            if (step === 'recenter') recenterSamplesRef.current = [];
            stepPoseSamplesRef.current = [];
          };
          const stopUnreliableScan = (reason: FaceAnalysisFailureReason | 'quality' = 'quality') => {
            const faMessages: Record<FaceAnalysisFailureReason | 'quality', string> = {
              'insufficient-initial-capture': 'اندازه‌گیری اولیه کامل نبود. لطفاً دوربین را ثابت نگه دار و دوباره اسکن کن.',
              'unstable-initial-capture': 'اندازه‌گیری اولیه ناپایدار بود. نور را بهتر کن و صورتت را ثابت‌تر نگه دار.',
              'insufficient-final-capture': 'بررسی نهایی کامل ثبت نشد. روبه‌روی دوربین بمان و دوباره تلاش کن.',
              'unstable-final-capture': 'در بررسی نهایی نقاط چهره ناپایدار بودند. صورتت را مستقیم نگه دار و دوباره اسکن کن.',
              'frontal-captures-mismatch': 'دو اندازه‌گیری روبه‌رو با هم سازگار نبودند. فاصله و زاویه دوربین را ثابت نگه دار و دوباره امتحان کن.',
              'invalid-analysis': 'داده‌های تحلیل کامل نبودند. لطفاً یک بار دیگر اسکن کن.',
              quality: 'کیفیت اسکن برای نتیجه قابل اتکا کافی نبود. نور، فاصله و حرکت سر را اصلاح کن و دوباره امتحان کن.'
            };
            const enMessages: Record<FaceAnalysisFailureReason | 'quality', string> = {
              'insufficient-initial-capture': 'The first frontal capture was incomplete. Hold the camera steady and scan again.',
              'unstable-initial-capture': 'The first capture was unstable. Improve the lighting and keep your face steadier.',
              'insufficient-final-capture': 'The final verification capture was incomplete. Face the camera and try again.',
              'unstable-final-capture': 'Facial landmarks were unstable during final verification. Face the camera and scan again.',
              'frontal-captures-mismatch': 'The two frontal captures did not match closely enough. Keep your distance and camera angle steady, then try again.',
              'invalid-analysis': 'The analysis data was incomplete. Please run the scan again.',
              quality: 'The scan quality was not sufficient for a reliable result. Adjust lighting, distance and head movement, then try again.'
            };
            setFinderStatus('error');
            setScanProgress((current) => Math.min(current, 99));
            setMessage(fa ? faMessages[reason] : enMessages[reason]);
            releaseResources();
          };

          if (!data.found || !data.landmarks) {
            setGuidePath('');
            setGuideBounds(null);
            setScanHint('find-face');
            if (now - lastMessageAtRef.current > 700) {
              setMessage(fa ? 'چهره پیدا نشد؛ تمام صورت را داخل قاب بیاور.' : 'Face not found. Bring your full face into the frame.');
              if (now - lastSpokenAtRef.current > 4200) {
                announceQuality('find-face');
                lastSpokenAtRef.current = now;
              }
              lastMessageAtRef.current = now;
            }
            resetCurrentStep();
            if (elapsed >= FACE_SCAN_MAX_DURATION_MS) stopUnreliableScan();
            return;
          }

          const observation = analyzeFaceFrame(data.landmarks, video.videoWidth || 640, video.videoHeight || 480, data.matrix);
          if (!observation) {
            setGuidePath('');
            setGuideBounds(null);
            setScanHint('find-face');
            resetCurrentStep();
            if (now - lastMessageAtRef.current > 700) {
              setMessage(fa ? 'نقاط چهره با کیفیت کافی دریافت نشد؛ کمی جابه‌جا شو.' : 'Facial landmarks are not clear enough. Adjust your position.');
              if (now - lastSpokenAtRef.current > 4200) {
                announceQuality('find-face');
                lastSpokenAtRef.current = now;
              }
              lastMessageAtRef.current = now;
            }
            if (elapsed >= FACE_SCAN_MAX_DURATION_MS) stopUnreliableScan();
            return;
          }

          const previous = smoothedLandmarksRef.current;
          const smoothed = new Float32Array(data.landmarks.length);
          if (previous && previous.length === data.landmarks.length) {
            for (let i = 0; i < smoothed.length; i += 1) smoothed[i] = previous[i] * 0.62 + data.landmarks[i] * 0.38;
          } else smoothed.set(data.landmarks);
          smoothedLandmarksRef.current = smoothed;
          const smoothedObservation = analyzeFaceFrame(smoothed, video.videoWidth || 640, video.videoHeight || 480, data.matrix);
          setGuidePath(smoothedObservation?.outlinePath || observation.outlinePath);
          setGuideBounds(observation.bounds);
          setScanHint(observation.quality);

          if (observation.quality !== 'ready') {
            resetCurrentStep();
            if (now - lastMessageAtRef.current > 500) {
              setMessage(fa ? qualityCopy[observation.quality].fa : qualityCopy[observation.quality].en);
              if (now - lastSpokenAtRef.current > 4200) {
                announceQuality(observation.quality);
                lastSpokenAtRef.current = now;
              }
              lastMessageAtRef.current = now;
            }
            if (elapsed >= FACE_SCAN_MAX_DURATION_MS) stopUnreliableScan();
            return;
          }

          const baseline = baselinePoseRef.current ?? undefined;
          if (!isScanPoseSatisfied(step, observation.pose, baseline, directionCalibrationRef.current)) {
            // A single noisy pose estimate should not erase a user's progress.
            // Allow up to two missed inference frames, then reset if the angle
            // is no longer being held in the expected direction.
            if (shouldRetainPoseStepProgress(step, stepStartedAtRef.current !== null, stepFrameCountRef.current, stepInvalidFramesRef.current)) {
              stepInvalidFramesRef.current += 1;
            } else {
              resetCurrentStep();
            }
            if (now - lastMessageAtRef.current > 500) {
              const prompt = scanCopy[step];
              setMessage(fa ? prompt.instructionFa : prompt.instructionEn);
              if (now - lastSpokenAtRef.current > 4200) {
                announceStep(step);
                lastSpokenAtRef.current = now;
              }
              lastMessageAtRef.current = now;
            }
            if (elapsed >= FACE_SCAN_MAX_DURATION_MS) stopUnreliableScan();
            return;
          }

          stepInvalidFramesRef.current = 0;
          if (stepStartedAtRef.current === null) stepStartedAtRef.current = now;
          stepFrameCountRef.current += 1;
          const stepDuration = now - stepStartedAtRef.current;
          const isInitialFront = step === 'front';
          const isRecenter = step === 'recenter';
          if (observation.pose) stepPoseSamplesRef.current.push(observation.pose);
          if (isInitialFront) {
            frontSamplesRef.current.push({ shape: observation.shape, metrics: observation.metrics });
            if (frontSamplesRef.current.length > 90) frontSamplesRef.current.shift();
            if (observation.pose) frontPoseSamplesRef.current.push(observation.pose);
          } else if (isRecenter) {
            recenterSamplesRef.current.push({ shape: observation.shape, metrics: observation.metrics });
            if (recenterSamplesRef.current.length > 60) recenterSamplesRef.current.shift();
          }

          const requiredFrames = isInitialFront ? FACE_SCAN_MIN_SAMPLES : isRecenter ? FACE_SCAN_RECHECK_MIN_SAMPLES : FACE_SCAN_POSE_MIN_SAMPLES;
          const requiredDuration = isInitialFront ? FACE_SCAN_MIN_DURATION_MS : isRecenter ? FACE_SCAN_RECHECK_MIN_DURATION_MS : FACE_SCAN_POSE_MIN_DURATION_MS;
          const rawStepProgress = Math.min(100, Math.round(Math.min(stepFrameCountRef.current / requiredFrames, stepDuration / requiredDuration) * 100));
          setStepProgress(rawStepProgress);
          const overall = Math.round(((stepIndexRef.current + rawStepProgress / 100) / FACE_SCAN_STEPS.length) * 100);
          setScanProgress(overall);
          if (now - lastMessageAtRef.current > 800) {
            setMessage(fa
              ? isInitialFront ? 'تناسبات اولیه روبه‌رو در حال اندازه‌گیری است؛ ثابت بمان…' : isRecenter ? 'اندازه‌گیری نهایی با برداشت اول مقایسه می‌شود؛ روبه‌رو بمان…' : 'زاویه سر شناسایی شد؛ همان حالت را کمی نگه دار…'
              : isInitialFront ? 'Measuring the initial frontal proportions. Hold still…' : isRecenter ? 'Comparing the final frontal measurements with the first capture…' : 'Head pose detected. Hold this angle briefly…');
            lastMessageAtRef.current = now;
          }

          if (stepFrameCountRef.current >= requiredFrames && stepDuration >= requiredDuration) {
            const poses = stepPoseSamplesRef.current;
            const averagePose = poses.length ? {
              yawDeg: poses.reduce((sum, pose) => sum + pose.yawDeg, 0) / poses.length,
              pitchDeg: poses.reduce((sum, pose) => sum + pose.pitchDeg, 0) / poses.length,
              rollDeg: poses.reduce((sum, pose) => sum + pose.rollDeg, 0) / poses.length,
              noseBias: poses.reduce((sum, pose) => sum + pose.noseBias, 0) / poses.length
            } : null;

            if (step === 'front') {
              frontStableDurationRef.current = stepDuration;
              const frontPoses = frontPoseSamplesRef.current;
              if (frontPoses.length) {
                baselinePoseRef.current = {
                  yawDeg: frontPoses.reduce((sum, pose) => sum + pose.yawDeg, 0) / frontPoses.length,
                  pitchDeg: frontPoses.reduce((sum, pose) => sum + pose.pitchDeg, 0) / frontPoses.length,
                  rollDeg: frontPoses.reduce((sum, pose) => sum + pose.rollDeg, 0) / frontPoses.length
                };
              }
            } else if (step === 'turn-left' && averagePose && baselinePoseRef.current) {
              const yawDelta = averagePose.yawDeg - baselinePoseRef.current.yawDeg;
              const calibration: ScanDirectionCalibration = { ...directionCalibrationRef.current };
              if (Math.abs(yawDelta) >= 5) calibration.sideYawSign = Math.sign(yawDelta) as -1 | 1;
              if (Math.abs(averagePose.noseBias) >= 0.035) calibration.sideNoseSign = Math.sign(averagePose.noseBias) as -1 | 1;
              directionCalibrationRef.current = calibration;
            } else if (step === 'look-up' && averagePose && baselinePoseRef.current) {
              const pitchDelta = averagePose.pitchDeg - baselinePoseRef.current.pitchDeg;
              if (Math.abs(pitchDelta) >= 4) directionCalibrationRef.current = { ...directionCalibrationRef.current, upPitchSign: Math.sign(pitchDelta) as -1 | 1 };
            } else if (step === 'recenter') {
              recenterStableDurationRef.current = stepDuration;
            }

            stepPoseSamplesRef.current = [];
            const nextStepIndex = stepIndexRef.current + 1;
            stepIndexRef.current = nextStepIndex;
            setStepIndex(Math.min(nextStepIndex, FACE_SCAN_STEPS.length - 1));
            stepStartedAtRef.current = null;
            stepFrameCountRef.current = 0;
            setStepProgress(0);
            if (nextStepIndex < FACE_SCAN_STEPS.length) {
              const nextStep = FACE_SCAN_STEPS[nextStepIndex];
              const prompt = scanCopy[nextStep];
              setMessage(fa ? prompt.instructionFa : prompt.instructionEn);
              announceStep(nextStep);
              lastSpokenAtRef.current = now;
              lastMessageAtRef.current = now;
            } else {
              let resolution;
              try {
                resolution = resolveStableFaceAnalysisWithDiagnostics(frontSamplesRef.current, frontStableDurationRef.current, recenterSamplesRef.current, recenterStableDurationRef.current);
              } catch (error) {
                console.error('[NOORÉVA Smart Finder] Final analysis failed:', error);
                stopUnreliableScan('invalid-analysis');
                return;
              }
              if (!resolution.analysis) {
                stopUnreliableScan(resolution.reason ?? 'invalid-analysis');
                return;
              }
              try {
                completeScan(video, resolution.analysis, backendRef.current);
              } catch (error) {
                console.error('[NOORÉVA Smart Finder] Could not render scan result:', error);
                stopUnreliableScan('invalid-analysis');
              }
              return;
            }
          }

          if (elapsed >= FACE_SCAN_MAX_DURATION_MS) stopUnreliableScan();
          return;
        }
        if (data.type === 'FATAL') {
          setMessage(fa ? (data.message || 'راه‌اندازی تحلیل چهره ناموفق بود.') : 'Could not initialize face analysis. Check camera permission and model access.');
          setFinderStatus('error');
          releaseResources();
          return;
        }
        if (data.type === 'FRAME_ERROR') {
          inferenceBusyRef.current = false;
          inferenceStartedAtRef.current = 0;
          consecutiveFrameErrorsRef.current += 1;
          if (consecutiveFrameErrorsRef.current >= 4) {
            setFinderStatus('error');
            setMessage(fa ? 'پردازش چند فریم دوربین ناموفق بود. دسترسی دوربین را بررسی کن و دوباره تلاش کن.' : 'Several camera frames failed to process. Check camera access and try again.');
            releaseResources();
            return;
          }
          setMessage(fa ? (data.message || 'یک فریم قابل پردازش نبود؛ در حال تلاش دوباره…') : 'A camera frame could not be processed. Retrying…');
        }
      });

      worker.addEventListener('error', (event) => {
        if (sessionId !== scanSessionRef.current) return;
        setMessage(event.message || (fa ? 'خطا در بارگذاری ماژول تشخیص چهره.' : 'The face-analysis worker failed to load.'));
        setFinderStatus('error');
        releaseResources();
      });
      worker.postMessage({ type: 'INIT', modelUrl: '/models/face_landmarker.task' });
    } catch (error) {
      if (sessionId !== scanSessionRef.current) return;
      releaseResources();
      setFinderStatus('error');
      setMessage(error instanceof Error ? error.message : (fa ? 'شروع تحلیل با خطا مواجه شد.' : 'Could not start the analysis.'));
    }
  };

  const reset = () => cancelScan(false);

  const fallbackGuidePath = `M ${cameraSize.width * 0.5} ${cameraSize.height * 0.14} C ${cameraSize.width * 0.31} ${cameraSize.height * 0.14}, ${cameraSize.width * 0.27} ${cameraSize.height * 0.35}, ${cameraSize.width * 0.29} ${cameraSize.height * 0.55} C ${cameraSize.width * 0.31} ${cameraSize.height * 0.77}, ${cameraSize.width * 0.4} ${cameraSize.height * 0.9}, ${cameraSize.width * 0.5} ${cameraSize.height * 0.92} C ${cameraSize.width * 0.6} ${cameraSize.height * 0.9}, ${cameraSize.width * 0.69} ${cameraSize.height * 0.77}, ${cameraSize.width * 0.71} ${cameraSize.height * 0.55} C ${cameraSize.width * 0.73} ${cameraSize.height * 0.35}, ${cameraSize.width * 0.69} ${cameraSize.height * 0.14}, ${cameraSize.width * 0.5} ${cameraSize.height * 0.14} Z`;
  const shapeLabel = shape ? FACE_SHAPE_LABELS[shape as Exclude<FaceShape, 'oblong'>] : null;

  return (
    <div className="finder-flow section-wrap">
      <div className="finder-progress" aria-label={fa ? 'پیشرفت مراحل تحلیل' : 'Analysis stages'}>
        {FACE_SCAN_STEPS.map((step, index) => <span key={step} className={index < stepIndex || status === 'complete' ? 'done' : ''} title={scanCopy[step][fa ? 'fa' : 'en']}/>)}
      </div>
      <div className="finder-intro-block">
        <div className="finder-step-icon"><Sparkles size={26}/></div>
        <span className="section-kicker">NOORÉVA / SMART FINDER</span>
        <h1>{fa ? 'فریم مناسب چهره‌ات را پیدا کن' : 'Find the frame that feels like you'}</h1>
        <p>{fa ? 'در چند حرکت کوتاه، روبه‌رو نگاه کن، سرت را به چپ و راست و کمی بالا و پایین ببر؛ راهنمای تصویری و صوتی همراهت است.' : 'Follow a few short prompts: face forward, turn left and right, then tilt slightly up and down. Visual and voice guidance will help you.'}</p>
        <div className="finder-benefits"><span><ScanFace size={16}/>{fa ? 'تحلیل چندزاویه‌ای' : 'Multi-angle analysis'}</span><span><ShieldCheck size={16}/>{fa ? 'پردازش محلی' : 'On-device processing'}</span><span><Sparkles size={16}/>{fa ? 'تطبیق ۹ فرم چهره' : '9 face-shape groups'}</span></div>
      </div>

      <div className="finder-live-layout">
        <div className={`finder-camera-panel ${status === 'scanning' ? 'is-scanning' : ''}`}>
          <div className="finder-camera-visual">
            {snapshot ? <Image className="finder-captured-image" src={snapshot} alt={fa ? 'تصویر ثبت‌شده در دستگاه برای تحلیل فرم صورت' : 'Local preview captured for face-shape analysis'} fill unoptimized sizes="(max-width: 700px) 100vw, 45vw"/> : <video ref={videoRef} autoPlay muted playsInline/>}
            {status === 'scanning' && <div className="finder-camera-overlay">
              <div className="finder-pose-prompt" aria-live="polite"><small>{fa ? `مرحله ${stepIndex + 1} از ${FACE_SCAN_STEPS.length}` : `STEP ${stepIndex + 1} OF ${FACE_SCAN_STEPS.length}`}</small><strong>{fa ? currentStepCopy.fa : currentStepCopy.en}</strong><span>{fa ? currentStepCopy.instructionFa : currentStepCopy.instructionEn}</span><em>{directionArrowPath ? (fa ? 'فلش متحرک جهت حرکت را نشان می‌دهد' : 'Follow the animated arrow') : (fa ? 'صورت را داخل کادر نگه دار' : 'Keep your face inside the guide')}</em></div>
              <svg className={`finder-face-svg ${scanHint === 'ready' ? 'is-locked' : ''}`} viewBox={`0 0 ${cameraSize.width} ${cameraSize.height}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><marker id="finder-direction-arrow-head" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto" markerUnits="strokeWidth"><path d="M0 0 L8 4 L0 8 Z" fill="#e8c98d"/></marker></defs><path className="finder-face-glow" d={guidePath || fallbackGuidePath}/><path className="finder-face-outline" d={guidePath || fallbackGuidePath}/>{directionArrowPath && <path className="finder-direction-arrow" d={directionArrowPath} markerEnd="url(#finder-direction-arrow-head)"/>}</svg>
              <div className="finder-scan-line"/>
              <div className="finder-scan-hud"><div className="finder-scan-progress"><i style={{ width: `${scanProgress}%` }}/></div><small>{fa ? `مرحله ${stepProgress}% · کل اسکن ${scanProgress}%` : `Step ${stepProgress}% · Total ${scanProgress}%`}</small></div>
            </div>}
            {status === 'loading' || status === 'starting' ? <div className="finder-camera-state"><LoaderCircle className="tryon-spin" size={28}/><span>{fa ? 'در حال آماده‌سازی…' : 'Preparing…'}</span></div> : null}
            {status === 'idle' && <div className="finder-camera-state"><ScanFace size={36}/><span>{fa ? 'آماده تحلیل چهره' : 'Ready for face analysis'}</span></div>}
            {status === 'error' && <div className="finder-camera-error-state" role="alert">
              <XCircle size={30}/>
              <strong>{fa ? 'نتیجه اسکن آماده نشد' : 'The scan did not produce a result'}</strong>
              <span>{message}</span>
              <button type="button" className="button button-outline" onClick={startAnalysis}>{fa ? 'تلاش دوباره' : 'Try again'}</button>
            </div>}
          </div>
          <div className="finder-camera-footer"><span className={status === 'complete' ? 'is-success' : ''}>{status === 'complete' ? <CheckCircle2 size={15}/> : <CircleHelp size={15}/>} {message}</span>{isActive && <button className="finder-cancel-button" type="button" onClick={() => cancelScan(true)} aria-label={fa ? 'لغو کامل اسکن' : 'Cancel the full scan'}><X size={15}/><span>{fa ? 'لغو اسکن' : 'Cancel scan'}</span></button>}</div>
        </div>

        <div className="finder-controls-panel">
          <span className="section-kicker">STEP 01 / PERSONAL FIT</span>
          <h2>{fa ? 'برای چه کسی دنبال فریم هستیم؟' : 'Who are you shopping for?'}</h2>
          <p>{fa ? 'این انتخاب فقط برای محدودکردن پیشنهادهای استایلی استفاده می‌شود.' : 'This preference only refines the styling suggestions.'}</p>
          <div className={`gender-options ${isActive ? 'is-disabled' : ''}`} aria-disabled={isActive}>
            <button type="button" disabled={isActive} className={gender === 'women' ? 'selected' : ''} onClick={() => changeGender('women')}><span>♀</span>{fa ? 'زنانه' : 'Women'}</button>
            <button type="button" disabled={isActive} className={gender === 'men' ? 'selected' : ''} onClick={() => changeGender('men')}><span>♂</span>{fa ? 'مردانه' : 'Men'}</button>
          </div>
          <button type="button" className={`finder-voice-toggle ${voiceGuidance ? 'is-enabled' : ''}`} disabled={!speechSupported} aria-pressed={voiceGuidance} onClick={toggleVoiceGuidance}><span className="finder-voice-toggle-icon">{voiceGuidance ? <Volume2 size={17}/> : <VolumeX size={17}/>}</span><span><strong>{fa ? 'راهنمای صوتی' : 'Voice guidance'}</strong><small>{!speechSupported ? (fa ? 'پخش صدا در این مرورگر در دسترس نیست' : 'Speech is not supported in this browser') : voiceGuidance ? (fa ? audioPlaybackError ? 'خطا در پخش فایل صوتی؛ دوباره فعالش کن' : 'صدای فارسی همراه پروژه · بدون نیاز به صدای دستگاه' : 'On · browser voice') : (fa ? 'خاموش' : 'Off')}</small></span><i>{voiceGuidance ? (fa ? 'روشن' : 'ON') : (fa ? 'خاموش' : 'OFF')}</i></button>
          <div className="finder-model-note"><ShieldCheck size={16}/><span>{fa ? 'پردازش نقاط چهره روی دستگاه انجام می‌شود. هیچ تصویر یا ویدیویی به سرور ارسال نمی‌شود.' : 'Facial landmarks are processed on this device. No camera image or video is uploaded.'}</span></div>
          {status === 'complete' && shape && shapeLabel ? <div className="finder-result-summary"><span>{fa ? 'نزدیک‌ترین فرم هندسی' : 'Closest geometric match'}</span><strong>{fa ? shapeLabel.fa : shapeLabel.en}</strong><p>{fa ? 'این امتیازها میزان نزدیکی اندازه‌گیری‌های چهره به الگوهای هندسی را نشان می‌دهند؛ احتمال قطعی یا دقت علمی تشخیص نیستند.' : 'These scores show geometric similarity to reference profiles; they are not calibrated probabilities or validated accuracy.'}</p>{analysisConsistency === 'borderline' ? <p className="finder-ambiguous-note">{fa ? 'اندازه‌گیری‌ها کمی اختلاف داشتند؛ نتیجه از ترکیب دو برداشت روبه‌رو محاسبه شده است.' : 'The two frontal captures differed slightly; this result is based on their combined measurements.'}</p> : null}<div className="finder-shape-match-list"><h4>{fa ? 'سه فرم نزدیک به چهره تو' : 'Your three closest face-shape matches'}</h4>{matches.map((match, index) => { const label = FACE_SHAPE_LABELS[match.shape]; return <div className={`finder-shape-match ${index === 0 ? 'is-top-match' : ''}`} key={match.shape}><div className="finder-shape-match-meta"><span>{fa ? label.fa : label.en}{index === 0 ? <b>{fa ? 'نزدیک‌ترین' : 'Closest'}</b> : null}</span><strong>{fa ? `${match.score.toLocaleString('fa-IR')}٪` : `${match.score}%`}</strong></div><div className="finder-shape-match-track"><i style={{ width: `${match.score}%` }}/></div></div>; })}</div>{matches.length > 1 && matches[0].score - matches[1].score <= 4 ? <p className="finder-ambiguous-note">{fa ? `نتیجه نزدیک به مرز دو فرم است؛ ${FACE_SHAPE_LABELS[matches[0].shape].fa} و ${FACE_SHAPE_LABELS[matches[1].shape].fa} شباهت هندسی بسیار نزدیکی دارند.` : `This result is borderline: ${FACE_SHAPE_LABELS[matches[0].shape].en} and ${FACE_SHAPE_LABELS[matches[1].shape].en} have very similar geometric scores.`}</p> : null}<small>{fa ? `پردازش: ${backend} · ۶ مرحله بررسی شد` : `Processing: ${backend} · 6 scan stages checked`}</small><button className="button button-outline full" onClick={reset}>{fa ? 'تحلیل دوباره' : 'Analyse again'}</button></div> : !isActive ? <button className="button button-dark full finder-start-button" type="button" onClick={startAnalysis} disabled={!gender}><Camera size={17}/>{fa ? status === 'error' ? 'تلاش دوباره برای اسکن' : 'فعال‌سازی دوربین و تحلیل' : status === 'error' ? 'Try face scan again' : 'Enable camera & analyse'} <ArrowLeft size={16}/></button> : <div className="finder-scan-locked-note"><LoaderCircle className="tryon-spin" size={16}/><span>{fa ? 'در زمان اسکن انتخاب جنسیت قفل است. برای تغییر، ابتدا اسکن را لغو کن.' : 'Gender selection is locked during scanning. Cancel the scan to change it.'}</span></div>}
        </div>
      </div>

      {shape && shapeLabel && <section className="finder-results">
        <div className="section-heading"><div><span className="section-kicker">YOUR NOORÉVA EDIT</span><h2>{fa ? `پیشنهادهایی برای صورت ${shapeLabel.fa}` : `Frames for a ${shapeLabel.en} face`}</h2></div><Link href={`/${locale}/explore`} className="text-link">{fa ? 'مشاهده مجموعه' : 'Explore all frames'} <ArrowLeft size={15}/></Link></div>
        <p>{fa ? 'پیشنهاد محصولات از روی فرم فریم و جدول راهنمای انتخاب ارسالی تو انجام می‌شود. تناسب واقعی به اندازه فریم، فاصله مردمک‌ها و فیت روی بینی و گوش هم بستگی دارد.' : 'Product suggestions use frame style and the supplied compatibility guide. Real-world fit also depends on frame dimensions, pupillary distance and bridge/temple fit.'}</p>
        {suggestions.length ? <div className="product-grid finder-product-grid">{suggestions.map((product) => <ProductCard key={product.id} product={product} locale={locale}/>)}</div> : <p className="notice-box">{fa ? 'در محصولات نمونه فعلی فریمی با این ترکیب پیدا نشد.' : 'No sample frame currently matches this combination.'}</p>}
        <div className="finder-compatibility-block">
          <div className="finder-compatibility-heading"><span className="section-kicker">FRAME / FACE GUIDE</span><h3>{fa ? 'جدول تطبیق فرم چهره و سبک فریم' : 'Face shape and frame style guide'}</h3><p>{fa ? 'این جدول مطابق تصویر مرجع ارسالی توست. ستون فرم چهره تشخیص‌داده‌شده برجسته شده است.' : 'This matrix follows the reference chart you supplied. Your detected face-shape column is highlighted.'}</p></div>
          <div className="finder-matrix-scroll" role="region" aria-label={fa ? 'جدول تطبیق فریم و فرم چهره' : 'Frame and face-shape compatibility matrix'} tabIndex={0}>
            <table className="finder-compatibility-table">
              <thead><tr><th>{fa ? 'سبک فریم' : 'Frame style'}</th>{(Object.keys(FACE_SHAPE_LABELS) as Exclude<FaceShape, 'oblong'>[]).map((faceShape) => <th key={faceShape} className={shape === faceShape ? 'is-current-shape' : ''}>{fa ? FACE_SHAPE_LABELS[faceShape].fa : FACE_SHAPE_LABELS[faceShape].en}</th>)}</tr></thead>
              <tbody>{FRAME_STYLE_ORDER.map((style) => {
                return <tr key={style}><th>{fa ? FRAME_STYLE_LABELS[style].fa : FRAME_STYLE_LABELS[style].en}</th>{(Object.keys(FACE_SHAPE_LABELS) as Exclude<FaceShape, 'oblong'>[]).map((faceShape) => {
                  const match = FRAME_STYLE_COMPATIBILITY[style].includes(faceShape);
                  return <td key={faceShape} className={`${shape === faceShape ? 'is-current-shape ' : ''}${match ? 'is-compatible' : 'is-not-compatible'}`}>{match ? <Check size={17} aria-label={fa ? 'مناسب' : 'Recommended'}/> : <XCircle size={16} aria-label={fa ? 'کمتر پیشنهاد می‌شود' : 'Less suggested'}/>}</td>;
                })}</tr>;
              })}</tbody>
            </table>
          </div>
          <div className="finder-matrix-legend"><span><CheckCircle2 size={14}/>{fa ? 'در راهنمای مرجع مناسب' : 'Marked as suitable'}</span><span><XCircle size={14}/>{fa ? 'در راهنمای مرجع کمتر پیشنهاد شده' : 'Marked as less suitable'}</span></div>
          <p className="finder-matrix-disclaimer">{fa ? 'راهنمای استایل قطعی نیست؛ برای انتخاب نهایی ابعاد واقعی فریم و راحتی آن را بررسی کن.' : 'This is a styling guide, not a definitive fit rule. Check actual frame dimensions and comfort before choosing.'}</p>
        </div>
      </section>}
    </div>
  );
}
