import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

const worker = await read('../src/features/virtual-try-on/engine/face.worker.js');
const finder = await read('../src/components/features/face-finder.tsx');
const tryOn = await read('../src/features/virtual-try-on/try-on-runtime.tsx');
const assetScript = await read('../scripts/copy-mediapipe-wasm.mjs');
const styles = await read('../src/app/globals.css');

test('MediaPipe worker is a classic worker entry with deferred ESM API loading', () => {
  assert.match(worker, /import\(VISION_BUNDLE_URL\)/);
  assert.match(worker, /vision_bundle\.mjs/);
  assert.match(worker, /FilesetResolver\.forVisionTasks\(WASM_ROOT\)/);
  assert.doesNotMatch(worker, /^\s*import\s+\{/m);
  assert.doesNotMatch(worker, /import\.meta/);
});

test('face finder and virtual try-on use the same classic worker URL', () => {
  assert.match(finder, /new Worker\('\/workers\/nooreva-face\.worker\.js', \{ name: 'nooreva-face-finder' \}\)/);
  assert.match(tryOn, /new Worker\('\/workers\/nooreva-face\.worker\.js', \{ name: 'noreva-face-landmarker' \}\)/);
  assert.doesNotMatch(tryOn, /type:\s*'module'/);
});

test('predev/prebuild asset preparation copies the local ESM bundle, classic worker and classic WASM runtime', () => {
  assert.match(assetScript, /vision_bundle\.mjs/);
  assert.match(assetScript, /public\/workers\/nooreva-face\.worker\.js/);
  assert.match(assetScript, /vision_wasm_internal\.js/);
  assert.match(assetScript, /vision_wasm_internal\.wasm/);
  assert.match(assetScript, /await cp\(visionBundleSource/);
  assert.match(assetScript, /await cp\(workerSource/);
});

test('face finder offers only women and men; legacy Any option is not rendered', () => {
  assert.match(finder, /useState<\'women\' \| \'men\' \| \'\'>/);
  assert.match(finder, /changeGender\('women'\)/);
  assert.match(finder, /changeGender\('men'\)/);
  assert.doesNotMatch(finder, /changeGender\('unisex'\)/);
  assert.doesNotMatch(finder, /: 'Any'/);
  assert.equal((finder.match(/className=\{gender ===/g) || []).length, 2);
  assert.match(styles, /\.gender-options \{[^}]*grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
});


test('multi-angle scanner exposes cancellation and locks the gender controls while active', () => {
  assert.match(finder, /isActive && <button className="finder-cancel-button"[^>]*onClick=\{\(\) => cancelScan\(true\)\}/);
  const genderBlock = finder.match(/<div className=\{`gender-options[\s\S]*?<\/div>/)?.[0] || '';
  assert.equal((genderBlock.match(/\sdisabled=\{isActive\}/g) || []).length, 2);
  assert.match(finder, /scanSessionRef\.current \+= 1/);
  assert.match(finder, /track\.stop\(\)/);
});

test('face finder requires a final frontal verification before calling the result resolver', () => {
  assert.match(finder, /'recenter'/);
  assert.match(finder, /FACE_SCAN_RECHECK_MIN_SAMPLES/);
  assert.match(finder, /FACE_SCAN_RECHECK_MIN_DURATION_MS/);
  assert.match(finder, /resolveStableFaceAnalysisWithDiagnostics\(frontSamplesRef\.current, frontStableDurationRef\.current, recenterSamplesRef\.current, recenterStableDurationRef\.current\)/);
  assert.match(finder, /resolution\.reason \?\? 'invalid-analysis'/);
});


test('face finder adds animated directional arrows and locale-specific voice guidance', () => {
  assert.match(finder, /finder-direction-arrow/);
  assert.match(finder, /className="finder-direction-arrow-head" d=\{directionArrow\.head\}/);
  assert.doesNotMatch(finder, /markerEnd=/);
  assert.match(finder, /fa-IR/);
  assert.match(finder, /en-US/);
  assert.match(finder, /window\.speechSynthesis/);
  assert.match(finder, /aria-pressed=\{voiceGuidance\}/);
});


test('no-result scan failures have a visible retry panel and explicit diagnostics', () => {
  assert.match(finder, /finder-camera-error-state/);
  assert.match(finder, /نتیجه اسکن آماده نشد/);
  assert.match(finder, /Try again/);
  assert.match(finder, /دو اندازه‌گیری روبه‌رو با هم سازگار نبودند/);
  assert.match(finder, /completeScan\(video, resolution\.analysis\)/);
  assert.doesNotMatch(finder, /پردازش:\\s*\\$\\{backend\\}|Processing:\\s*\\$\\{backend\\}/);
});

test('worker does not silently drop a frame when the landmarker is unavailable', () => {
  assert.match(worker, /if \(!landmarker\) throw new Error/);
  assert.match(worker, /type: 'FRAME_ERROR'/);
});

test('face inference watchdog reports a stopped worker instead of leaving a blank scan', () => {
  assert.match(finder, /inferenceStartedAtRef/);
  assert.match(finder, /now - inferenceStartedAtRef\.current > 5000/);
  assert.match(finder, /پردازش تصویر پاسخ نداد/);
});
