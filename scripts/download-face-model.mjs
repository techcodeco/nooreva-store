import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const destination = resolve(root, 'public/models/face_landmarker.task');
const url = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';
console.log('Downloading the official MediaPipe Face Landmarker model for optional local hosting…');
const response = await fetch(url);
if (!response.ok) throw new Error(`Model download failed: HTTP ${response.status}`);
const bytes = new Uint8Array(await response.arrayBuffer());
await mkdir(dirname(destination), { recursive: true });
await writeFile(destination, bytes);
console.log(`Saved ${(bytes.byteLength / (1024 * 1024)).toFixed(2)} MB to public/models/face_landmarker.task`);
