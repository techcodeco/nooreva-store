import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function source(relativePath) {
  return readFile(path.join(root, relativePath), 'utf8');
}

test('WebGL renderer documents nullable landmarks and numeric yaw', async () => {
  const code = await source('src/features/virtual-try-on/engine/glasses-scene.js');
  assert.match(code, /@param \{Float32Array \| null\} landmarks/);
  assert.match(code, /@param \{number \| null\} \[yawDegrees\]/);
});

test('Canvas fallback renderer documents the same update contract', async () => {
  const code = await source('src/features/virtual-try-on/engine/fallback-2d.js');
  assert.match(code, /@param \{Float32Array \| null\} landmarks/);
  assert.match(code, /@param \{number \| null\} \[yawDegrees\]/);
});

test('runtime initializes a non-null renderer before resizing or publishing it', async () => {
  const code = await source('src/features/virtual-try-on/try-on-runtime.tsx');
  assert.match(code, /type Renderer = \{[\s\S]*?resize: \(width: number, height: number\) => void \}/);
  assert.match(code, /const nextRenderer: Renderer = useWebGL2[\s\S]*?new Fallback2D/);
  assert.match(code, /if \(!useWebGL2\) nextRenderer\.resize\(width, height\)/);
  assert.match(code, /renderer = nextRenderer;\s*rendererRef\.current = nextRenderer;/);
});


test('Virtual Try-On keeps a compact close-only header and gives more room to the live canvas', async () => {
  const modal = await source('src/features/virtual-try-on/try-on-modal.tsx');
  const runtime = await source('src/features/virtual-try-on/try-on-runtime.tsx');
  const css = await source('src/app/globals.css');
  assert.match(modal, /aria-label=\{fa \? 'امتحان مجازی عینک' : 'Virtual try-on'\}/);
  assert.match(modal, /<header className="tryon-modal-header">\s*<button className="icon-button"/);
  assert.match(modal, /className="tryon-close-glyph"[^>]*>×<\/span>/);
  assert.doesNotMatch(modal, /<X\s/);
  assert.doesNotMatch(modal, /این فریم را روی چهره‌ات ببین|سه نمای واقعی از همین رنگ|IMAGE-BASED TRY-ON/);
  assert.doesNotMatch(runtime, /tryon-fineprint|زاویه نما به‌صورت خودکار|The view switches directly from head yaw|calibrated three-view image set/);
  assert.match(runtime, /yaw/); // Head-yaw detection remains part of the live runtime.
  assert.match(css, /tryon-camera-stage \{ max-height: 62dvh; \}/);
  assert.match(css, /height: min\(48dvh, 460px\); max-height: 48dvh/);
  assert.match(css, /height: min\(43dvh, 360px\); max-height: 43dvh/);
  assert.doesNotMatch(css, /tryon-fineprint/);
});
