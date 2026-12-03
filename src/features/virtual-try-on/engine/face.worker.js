// This worker is deliberately loaded as a CLASSIC worker. MediaPipe's
// generated Emscripten runtime uses importScripts(), which is unavailable in
// module workers. The ESM API bundle is dynamically imported from a same-origin
// static asset, while FilesetResolver selects the classic *.js WASM loader.
const WASM_ROOT = '/wasm';
const VISION_BUNDLE_URL = new URL('/mediapipe/vision_bundle.mjs', self.location.origin).href;
let FaceLandmarker = null;
let FilesetResolver = null;
let visionModulePromise = null;
let visionFilesetPromise = null;

async function loadVisionModule() {
  if (!visionModulePromise) {
    visionModulePromise = import(VISION_BUNDLE_URL).then((vision) => {
      if (!vision.FaceLandmarker || !vision.FilesetResolver) {
        throw new Error('MediaPipe vision bundle is missing FaceLandmarker or FilesetResolver exports.');
      }
      FaceLandmarker = vision.FaceLandmarker;
      FilesetResolver = vision.FilesetResolver;
    }).catch((error) => {
      visionModulePromise = null;
      throw error;
    });
  }
  return visionModulePromise;
}

async function getVisionFileset() {
  if (!visionFilesetPromise) {
    visionFilesetPromise = (async () => {
      await loadVisionModule();
      // Do not pass `true`: this classic worker must use the classic Emscripten
      // loader (vision_wasm_internal.js), not the module loader.
      return FilesetResolver.forVisionTasks(WASM_ROOT);
    })().catch((error) => {
      visionFilesetPromise = null;
      throw error;
    });
  }
  return visionFilesetPromise;
}
const DEFAULT_MODEL_URL = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';

let landmarker = null;
let modelBuffer = null;
let activeBackend = 'CPU';
let lastTimestamp = -1;

function canUseWorkerWebGL2() {
  if (typeof OffscreenCanvas === 'undefined') return false;
  let canvas;
  try {
    canvas = new OffscreenCanvas(2, 2);
    const gl = canvas.getContext('webgl2');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

async function createTask(delegate) {
  const visionFileset = await getVisionFileset();

  // The classic worker lets MediaPipe load its Emscripten runtime from the
  // same-origin /wasm directory using importScripts().
  return FaceLandmarker.createFromOptions(visionFileset, {
    baseOptions: {
      modelAssetBuffer: new Uint8Array(modelBuffer.slice(0)),
      delegate
    },
    runningMode: 'VIDEO',
    numFaces: 1,
    minFaceDetectionConfidence: 0.55,
    minFacePresenceConfidence: 0.55,
    minTrackingConfidence: 0.55,
    outputFaceBlendshapes: false,
    outputFacialTransformationMatrixes: true
  });
}

async function initialize(modelUrl = '/models/face_landmarker.task') {
  postMessage({ type: 'STATUS', message: 'در حال دریافت مدل تشخیص چهره…' });
  let response = await fetch(modelUrl, { cache: 'force-cache' });
  if (!response.ok && modelUrl !== DEFAULT_MODEL_URL) {
    postMessage({ type: 'STATUS', message: 'مدل محلی موجود نیست؛ دریافت مدل از مخزن رسمی…' });
    response = await fetch(DEFAULT_MODEL_URL, { cache: 'force-cache' });
  }
  if (!response.ok) throw new Error(`Model download failed (${response.status})`);
  modelBuffer = await response.arrayBuffer();
  if (!modelBuffer.byteLength) throw new Error('Downloaded face model is empty');

  if (canUseWorkerWebGL2()) {
    try {
      postMessage({ type: 'STATUS', message: 'در حال راه‌اندازی پردازش GPU…' });
      landmarker = await createTask('GPU');
      activeBackend = 'GPU';
    } catch (error) {
      console.warn('[NOORÉVA FaceLandmarker] GPU delegate unavailable; switching to CPU.', error);
      landmarker?.close?.();
      landmarker = null;
    }
  }

  if (!landmarker) {
    postMessage({ type: 'STATUS', message: 'در حال راه‌اندازی پردازش CPU / WASM…' });
    landmarker = await createTask('CPU');
    activeBackend = 'CPU';
  }

  postMessage({ type: 'READY', backend: activeBackend });
}

function packLandmarks(face) {
  const packed = new Float32Array(face.length * 3);
  for (let i = 0; i < face.length; i += 1) {
    packed[i * 3] = face[i].x;
    packed[i * 3 + 1] = face[i].y;
    packed[i * 3 + 2] = face[i].z;
  }
  return packed;
}

async function switchToCpu() {
  try { landmarker?.close?.(); } catch { /* ignore */ }
  landmarker = await createTask('CPU');
  activeBackend = 'CPU';
  postMessage({ type: 'BACKEND_CHANGED', backend: activeBackend });
}

async function processFrame(bitmap, timestampMs) {
  try {
    if (!landmarker) throw new Error('FaceLandmarker is not initialized; cannot process a camera frame.');
    const safeTimestamp = Math.max(timestampMs, lastTimestamp + 0.001);
    lastTimestamp = safeTimestamp;

    let result;
    try {
      result = landmarker.detectForVideo(bitmap, safeTimestamp);
    } catch (error) {
      if (activeBackend !== 'GPU') throw error;
      console.warn('[FaceAR] GPU inference failed; retrying with CPU.', error);
      await switchToCpu();
      result = landmarker.detectForVideo(bitmap, safeTimestamp);
    }

    const face = result.faceLandmarks?.[0];
    if (!face) {
      postMessage({ type: 'RESULT', found: false });
      return;
    }

    const landmarks = packLandmarks(face);
    const transform = result.facialTransformationMatrixes?.[0]?.data;
    const matrix = transform ? Float32Array.from(transform) : null;
    const transfer = [landmarks.buffer];
    if (matrix) transfer.push(matrix.buffer);

    postMessage({ type: 'RESULT', found: true, landmarks, matrix }, transfer);
  } finally {
    bitmap.close();
  }
}

async function disposeWorker() {
  try { landmarker?.close?.(); } catch { /* ignore cleanup failures */ }
  landmarker = null;
  modelBuffer = null;
  visionFilesetPromise = null;
  visionModulePromise = null;
  FaceLandmarker = null;
  FilesetResolver = null;
  postMessage({ type: 'DISPOSED' });
}

self.onmessage = async ({ data }) => {
  if (data.type === 'DISPOSE') {
    await disposeWorker();
    self.close();
    return;
  }

  if (data.type === 'INIT') {
    try {
      await initialize(data.modelUrl);
    } catch (error) {
      postMessage({ type: 'FATAL', message: error?.message || String(error) });
    }
    return;
  }

  if (data.type === 'FRAME' && data.bitmap) {
    try {
      await processFrame(data.bitmap, data.timestampMs);
    } catch (error) {
      data.bitmap.close?.();
      postMessage({ type: 'FRAME_ERROR', message: error?.message || String(error) });
    }
  }
};
