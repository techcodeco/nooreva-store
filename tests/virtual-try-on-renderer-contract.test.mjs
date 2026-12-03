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
