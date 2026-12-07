'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, Camera, CheckCircle2, Cpu, Gauge, LoaderCircle, Monitor, RotateCcw, ScanFace, ShieldCheck, XCircle } from 'lucide-react';
import type { ProductVariant } from '@/types';
import { GlassesScene, supportsWebGL2 } from './engine/glasses-scene.js';
import { Fallback2D } from './engine/fallback-2d.js';
import { createGlassesViews } from './engine/glasses-views.js';
import { estimateHeadYawDegrees } from './engine/head-pose.js';

type RuntimeStatus = 'idle' | 'requesting' | 'loading' | 'ready' | 'error';
type Renderer = { update: (landmarks: Float32Array | null, yawDegrees?: number | null) => void; dispose: () => void; resize: (width: number, height: number) => void };
type VideoWithFrameCallback = HTMLVideoElement & {
  requestVideoFrameCallback?: (callback: (now: number) => void) => number;
  cancelVideoFrameCallback?: (handle: number) => void;
};

export function VirtualTryOnRuntime({ variant, locale, onExit }: { variant: ProductVariant; locale: 'fa' | 'en'; onExit: () => void }) {
  const fa = locale === 'fa';
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const statusRef = useRef<RuntimeStatus>('idle');
  const rendererRef = useRef<Renderer | null>(null);
  const lastLandmarksRef = useRef<Float32Array | null>(null);
  const lastYawRef = useRef<number | null>(null);
  const settingsRef = useRef({ fitScale: { value: '1' }, verticalOffset: { value: '0' }, bridgeDepth: { value: '9' } });
  const [status, setStatus] = useState<RuntimeStatus>('idle');
  const [sessionActive, setSessionActive] = useState(false);
  const [statusMessage, setStatusMessage] = useState(fa ? 'برای شروع، دوربین را فعال کن.' : 'Enable the camera when you are ready.');
  const [backend, setBackend] = useState('—');
  const [rendererName, setRendererName] = useState('—');
  const [fps, setFps] = useState(0);
  const [yaw, setYaw] = useState<number | null>(null);
  const [scale, setScale] = useState(1);
  const [vertical, setVertical] = useState(0);
  const [depth, setDepth] = useState(9);
  const [mirror, setMirror] = useState(true);
  const [faceFound, setFaceFound] = useState(false);

  useEffect(() => {
    settingsRef.current.fitScale.value = String(scale);
    settingsRef.current.verticalOffset.value = String(vertical);
    settingsRef.current.bridgeDepth.value = String(depth);
    if (lastLandmarksRef.current) rendererRef.current?.update(lastLandmarksRef.current, lastYawRef.current);
  }, [scale, vertical, depth]);

  const updateTuning = (key: 'fitScale' | 'verticalOffset' | 'bridgeDepth', value: number) => {
    settingsRef.current[key].value = String(value);
    if (key === 'fitScale') setScale(value);
    if (key === 'verticalOffset') setVertical(value);
    if (key === 'bridgeDepth') setDepth(value);
    // Apply the new value to the current frame immediately; users can see each
    // adjustment on the live canvas without scrolling away and back.
    rendererRef.current?.update(lastLandmarksRef.current, lastYawRef.current);
  };

  const startCamera = useCallback(() => { statusRef.current = 'requesting'; setStatus('requesting'); setSessionActive(true); }, []);

  useEffect(() => {
    if (!sessionActive) return;

    let disposed = false;
    let stream: MediaStream | null = null;
    let worker: Worker | null = null;
    let renderer: Renderer | null = null;
    let inferenceBusy = false;
    let lastVideoTime = -1;
    let smoothPoints: Float32Array | null = null;
    let frameHandle: number | null = null;
    let frameKind: 'video' | 'raf' | null = null;
    let fpsFrames = 0;
    let fpsStarted = performance.now();
    const video = videoRef.current as VideoWithFrameCallback | null;
    const canvas = canvasRef.current;

    const setRuntimeStatus = (next: RuntimeStatus, message?: string) => {
      if (disposed) return;
      statusRef.current = next;
      setStatus(next);
      if (message) setStatusMessage(message);
    };

    const stopFrameLoop = () => {
      if (frameHandle === null || !video) return;
      if (frameKind === 'video') video.cancelVideoFrameCallback?.(frameHandle);
      if (frameKind === 'raf') cancelAnimationFrame(frameHandle);
      frameHandle = null;
      frameKind = null;
    };

    const scheduleFrame = () => {
      if (disposed || !worker || statusRef.current !== 'ready' || !video) return;
      if (typeof video.requestVideoFrameCallback === 'function') {
        frameKind = 'video';
        frameHandle = video.requestVideoFrameCallback((now) => {
          void sendFrame(now);
          scheduleFrame();
        });
      } else {
        frameKind = 'raf';
        frameHandle = requestAnimationFrame((now) => {
          void sendFrame(now);
          scheduleFrame();
        });
      }
    };

    const sendFrame = async (timestamp: number) => {
      if (!worker || !video || inferenceBusy || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || video.currentTime === lastVideoTime) return;
      lastVideoTime = video.currentTime;
      inferenceBusy = true;
      try {
        const bitmap = await createImageBitmap(video);
        if (disposed || !worker) {
          bitmap.close();
          inferenceBusy = false;
          return;
        }
        worker.postMessage({ type: 'FRAME', bitmap, timestampMs: timestamp }, [bitmap]);
      } catch (error) {
        inferenceBusy = false;
        setStatusMessage(error instanceof Error ? error.message : String(error));
      }
    };

    const handleWorkerMessage = (event: MessageEvent) => {
      const data = event.data as { type: string; backend?: string; message?: string; found?: boolean; landmarks?: Float32Array };
      if (data.type === 'STATUS') {
        setRuntimeStatus('loading', data.message || (fa ? 'در حال آماده‌سازی مدل…' : 'Preparing face model…'));
        return;
      }
      if (data.type === 'READY' || data.type === 'BACKEND_CHANGED') {
        setBackend(data.backend === 'GPU' ? 'GPU / WebGL' : 'CPU / WASM');
        if (data.type === 'READY') {
          setRuntimeStatus('ready', fa ? 'چهره را مقابل دوربین قرار بده.' : 'Look toward the camera.');
          scheduleFrame();
        }
        return;
      }
      if (data.type === 'RESULT') {
        inferenceBusy = false;
        fpsFrames += 1;
        const now = performance.now();
        if (now - fpsStarted >= 900) {
          setFps(Math.round((fpsFrames * 1000) / (now - fpsStarted)));
          fpsFrames = 0;
          fpsStarted = now;
        }
        if (data.found && data.landmarks && video) {
          if (!smoothPoints || smoothPoints.length !== data.landmarks.length) smoothPoints = new Float32Array(data.landmarks);
          else {
            const alpha = 0.62;
            for (let i = 0; i < data.landmarks.length; i += 1) smoothPoints[i] += (data.landmarks[i] - smoothPoints[i]) * alpha;
          }
          const measuredYaw = estimateHeadYawDegrees(data.landmarks, video.videoWidth, video.videoHeight);
          lastLandmarksRef.current = new Float32Array(smoothPoints);
          lastYawRef.current = measuredYaw;
          setYaw(measuredYaw);
          setFaceFound(true);
          renderer?.update(smoothPoints, measuredYaw);
        } else {
          lastLandmarksRef.current = null;
          lastYawRef.current = null;
          setYaw(null);
          setFaceFound(false);
          renderer?.update(null);
        }
        return;
      }
      if (data.type === 'FRAME_ERROR') {
        inferenceBusy = false;
        setStatusMessage(data.message || (fa ? 'یک فریم قابل پردازش نبود.' : 'A video frame could not be processed.'));
        return;
      }
      if (data.type === 'FATAL') {
        stopFrameLoop();
        setRuntimeStatus('error', data.message || (fa ? 'آماده‌سازی مدل ناموفق بود.' : 'Could not initialize the face model.'));
        setSessionActive(false);
      }
    };

    const boot = async () => {
      try {
        if (!video || !canvas) throw new Error(fa ? 'بخش دوربین در دسترس نیست.' : 'Camera stage is unavailable.');
        if (!navigator.mediaDevices?.getUserMedia) throw new Error(fa ? 'دسترسی دوربین نیازمند HTTPS یا localhost است.' : 'Camera access requires HTTPS or localhost.');
        setRuntimeStatus('requesting', fa ? 'در حال درخواست اجازه دوربین…' : 'Requesting camera permission…');
        const compact = window.matchMedia('(max-width: 700px)').matches;
        stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: { ideal: 'user' },
            width: { ideal: compact ? 640 : 1280 },
            height: { ideal: compact ? 480 : 720 },
            frameRate: { ideal: compact ? 24 : 30, max: 30 },
          },
        });
        if (disposed) { stream.getTracks().forEach((track) => track.stop()); return; }
        video.srcObject = stream;
        await video.play();
        const width = video.videoWidth || (compact ? 640 : 1280);
        const height = video.videoHeight || (compact ? 480 : 720);
        canvas.width = width;
        canvas.height = height;
        const views = createGlassesViews(variant.tryOn, variant.tryOn.calibration);
        const useWebGL2 = supportsWebGL2();
        const nextRenderer: Renderer = useWebGL2
          ? new GlassesScene({ video, canvas, settings: settingsRef.current, views })
          : new Fallback2D(canvas, video, settingsRef.current, views);

        // Both renderer implementations expose resize; initialize the fallback
        // canvas before publishing the renderer to refs and frame callbacks.
        if (!useWebGL2) nextRenderer.resize(width, height);

        renderer = nextRenderer;
        rendererRef.current = nextRenderer;
        setRendererName(useWebGL2 ? 'Three.js / WebGL 2' : 'Canvas 2D');
        worker = new Worker('/workers/nooreva-face.worker.js', { name: 'noreva-face-landmarker' });
        worker.addEventListener('message', handleWorkerMessage);
        worker.addEventListener('error', (event) => {
          stopFrameLoop();
          setRuntimeStatus('error', event.message || (fa ? 'خطا در پردازش Worker.' : 'Face worker failed.'));
          setSessionActive(false);
        });
        setRuntimeStatus('loading', fa ? 'در حال آماده‌سازی تشخیص چهره…' : 'Preparing face tracking…');
        worker.postMessage({ type: 'INIT', modelUrl: '/models/face_landmarker.task' });
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        setRuntimeStatus('error', message);
        setSessionActive(false);
      }
    };

    void boot();

    return () => {
      disposed = true;
      stopFrameLoop();
      if (worker) {
        const workerToDispose = worker;
        workerToDispose.removeEventListener('message', handleWorkerMessage);
        const forceStop = window.setTimeout(() => workerToDispose.terminate(), 1500);
        const onDisposed = (event: MessageEvent) => {
          if ((event.data as { type?: string }).type !== 'DISPOSED') return;
          window.clearTimeout(forceStop);
          workerToDispose.removeEventListener('message', onDisposed);
          workerToDispose.terminate();
        };
        workerToDispose.addEventListener('message', onDisposed);
        try { workerToDispose.postMessage({ type: 'DISPOSE' }); }
        catch { window.clearTimeout(forceStop); workerToDispose.terminate(); }
        worker = null;
      }
      if (renderer) {
        renderer.dispose();
        renderer = null;
      }
      rendererRef.current = null;
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
        stream = null;
      }
      if (video) {
        video.pause();
        video.srcObject = null;
      }
      if (canvas) {
        const context = canvas.getContext('2d');
        context?.clearRect(0, 0, canvas.width, canvas.height);
        canvas.width = 0;
        canvas.height = 0;
      }
      lastLandmarksRef.current = null;
      lastYawRef.current = null;
    };
  // Runtime is intentionally keyed by a selected color variant. Switching color
  // closes the previous camera session and loads only the new variant's three images.
  }, [sessionActive, variant.id]);

  const resetControls = () => {
    updateTuning('fitScale', 1);
    updateTuning('verticalOffset', 0);
    updateTuning('bridgeDepth', 9);
  };

  const stop = () => {
    setSessionActive(false);
    setStatus('idle');
    statusRef.current = 'idle';
    setBackend('—');
    setRendererName('—');
    setFaceFound(false);
    setFps(0);
    setYaw(null);
    lastLandmarksRef.current = null;
    lastYawRef.current = null;
    onExit();
  };

  return (
    <div className="tryon-runtime">
      <div className="tryon-stage-wrap">
        <div className={`tryon-camera-stage ${status === 'ready' ? 'is-live' : ''}`}>
          <video ref={videoRef} autoPlay muted playsInline style={{ transform: mirror ? 'scaleX(-1)' : undefined }} />
          <canvas ref={canvasRef} style={{ transform: mirror ? 'scaleX(-1)' : undefined }} />
          {status !== 'ready' && <div className="tryon-stage-placeholder">
            {status === 'error' ? <AlertCircle size={30}/> : status === 'loading' || status === 'requesting' ? <LoaderCircle className="tryon-spin" size={32}/> : <ScanFace size={34}/>}
            <strong>{status === 'error' ? (fa ? 'راه‌اندازی ناموفق بود' : 'Setup could not start') : status === 'loading' ? (fa ? 'در حال آماده‌سازی مدل چهره' : 'Preparing face model') : status === 'requesting' ? (fa ? 'در انتظار اجازه دوربین' : 'Waiting for camera permission') : (fa ? 'آماده تجربه مجازی' : 'Ready for virtual try-on')}</strong>
            <p>{statusMessage}</p>
            {status === 'idle' && <button className="button button-dark" onClick={startCamera}><Camera size={16}/>{fa ? 'فعال‌سازی دوربین' : 'Enable camera'}</button>}
            {status === 'error' && <button className="button button-dark" onClick={() => { setStatus('idle'); statusRef.current = 'idle'; }}><RotateCcw size={15}/>{fa ? 'تلاش دوباره' : 'Try again'}</button>}
          </div>}
          {status === 'ready' && <div className="tryon-live-badge"><i/>{faceFound ? (fa ? 'چهره شناسایی شد' : 'Face detected') : (fa ? 'در انتظار چهره' : 'Looking for a face')}</div>}
        </div>
        <div className="tryon-stage-footer"><span><ShieldCheck size={14}/>{fa ? 'پردازش تصویر در مرورگر شما انجام می‌شود.' : 'Camera frames are processed in your browser.'}</span><label className="tryon-check"><input type="checkbox" checked={mirror} onChange={(event) => setMirror(event.target.checked)}/>{fa ? 'نمای آینه‌ای' : 'Mirror view'}</label></div>
      </div>

      <aside className="tryon-controls-panel">
        <div className="tryon-stats-grid">
          <div><span><Gauge size={14}/> FPS</span><strong>{fps || '—'}</strong></div>
          <div><span><Cpu size={14}/>{fa ? 'پردازش' : 'Inference'}</span><strong>{backend}</strong></div>
          <div><span><Monitor size={14}/>{fa ? 'رندر' : 'Renderer'}</span><strong>{rendererName}</strong></div>
          <div><span><ScanFace size={14}/>{fa ? 'چرخش سر' : 'Head yaw'}</span><strong>{yaw === null ? '—' : `${yaw.toFixed(1)}°`}</strong></div>
        </div>
        <div className="tryon-control-item"><label htmlFor="tryon-scale">{fa ? 'اندازه عینک' : 'Frame scale'} <strong>{scale.toFixed(2)}×</strong></label><input id="tryon-scale" type="range" min="0.75" max="1.25" step="0.01" value={scale} onChange={(event) => updateTuning('fitScale', Number(event.target.value))}/></div>
        <div className="tryon-control-item"><label htmlFor="tryon-y">{fa ? 'موقعیت عمودی' : 'Vertical position'} <strong>{vertical}px</strong></label><input id="tryon-y" type="range" min="-35" max="35" step="1" value={vertical} onChange={(event) => updateTuning('verticalOffset', Number(event.target.value))}/></div>
        <div className="tryon-control-item"><label htmlFor="tryon-depth">{fa ? 'فاصله از صورت' : 'Bridge depth'} <strong>{depth}px</strong></label><input id="tryon-depth" type="range" min="0" max="28" step="1" value={depth} onChange={(event) => updateTuning('bridgeDepth', Number(event.target.value))}/></div>
        <button className="button button-outline full" onClick={resetControls}><RotateCcw size={15}/>{fa ? 'بازنشانی تنظیمات' : 'Reset controls'}</button>
        {status === 'ready' && <button className="button button-danger full" onClick={stop}><XCircle size={15}/>{fa ? 'توقف دوربین و بستن تجربه' : 'Stop camera and close'}</button>}
        {status === 'idle' && <button className="button button-outline full" onClick={onExit}>{fa ? 'بستن' : 'Close'}</button>}
        {status === 'error' && <button className="button button-outline full" onClick={onExit}>{fa ? 'بستن' : 'Close'}</button>}
      </aside>
    </div>
  );
}
