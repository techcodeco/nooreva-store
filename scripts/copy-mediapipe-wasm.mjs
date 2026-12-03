import { access, cp, mkdir, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packageRoot = resolve(root, 'node_modules/@mediapipe/tasks-vision');
const source = resolve(packageRoot, 'wasm');
const destination = resolve(root, 'public/wasm');
const visionBundleSource = resolve(packageRoot, 'vision_bundle.mjs');
const visionBundleDestination = resolve(root, 'public/mediapipe/vision_bundle.mjs');
const workerSource = resolve(root, 'src/features/virtual-try-on/engine/face.worker.js');
const workerDestination = resolve(root, 'public/workers/nooreva-face.worker.js');

try {
  await access(source);
  await access(visionBundleSource);
  await access(workerSource);
} catch {
  throw new Error(
    'MediaPipe assets are missing. Run your package manager install command and verify vision_bundle.mjs exists in @mediapipe/tasks-vision.'
  );
}

const files = await readdir(source);
const hasClassicRuntime =
  files.includes('vision_wasm_internal.js') &&
  files.includes('vision_wasm_internal.wasm');

if (!hasClassicRuntime) {
  throw new Error(
    `The classic MediaPipe JS/WASM runtime pair is required by the NOORÉVA classic worker. Expected vision_wasm_internal.js and vision_wasm_internal.wasm in ${source}. Found: ${files.join(', ')}`
  );
}

await mkdir(destination, { recursive: true });
await mkdir(resolve(root, 'public/mediapipe'), { recursive: true });
await mkdir(resolve(root, 'public/workers'), { recursive: true });
await cp(source, destination, { recursive: true, force: true });
await cp(visionBundleSource, visionBundleDestination, { force: true });
await cp(workerSource, workerDestination, { force: true });

console.log(
  `Prepared ${files.length} MediaPipe WASM assets, the local vision ESM bundle, and the classic NOORÉVA worker.`
);
