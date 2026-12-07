import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const home = await read('../src/components/storefront/modern-home.tsx');
const css = await read('../src/app/globals.css');

test('category cards keep their image and caption layers without JavaScript scroll observers', () => {
  assert.match(home, /category-card-image/);
  assert.match(home, /category-card-copy/);
  assert.match(home, /data-reveal/);
  assert.doesNotMatch(home, /new IntersectionObserver|classList\.add\('is-revealed'\)/);
});

test('category card depth uses compositor-friendly native view-timeline properties', () => {
  assert.match(css, /\.modern-storefront \.category-explorer \.category-card-depth/);
  assert.match(css, /animation-timeline: view\(block\)/);
  assert.match(css, /@keyframes noreva-card-sheet/);
  assert.doesNotMatch(css, /@keyframes nooreva-category-card-arrive-3d/);
});
