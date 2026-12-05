import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const home = await read('../src/components/storefront/modern-home.tsx');
const css = await read('../src/app/globals.css');

test('eyewear world cards have an inner 3D depth layer for layered perspective', () => {
  assert.match(home, /<div className="category-card-depth">[\s\S]*?category-card-number[\s\S]*?category-card-image[\s\S]*?category-card-copy[\s\S]*?<\/div>\s*<\/Link>/);
  assert.match(css, /\.category-card-depth\s*\{[\s\S]*?transform-style:\s*preserve-3d/);
  assert.match(css, /\.category-card-image\s*\{[\s\S]*?translate3d\(0,0,30px\)/);
  assert.match(css, /\.category-card-copy\s*\{[\s\S]*?translate3d\(0,0,46px\)/);
});

test('category cards animate only when the section enters view and replay after re-entry', () => {
  assert.match(home, /new IntersectionObserver\(\(entries\) =>/);
  assert.match(home, /entry\.target\.classList\.add\('is-revealed'\)[\s\S]*?entry\.target\.classList\.remove\('is-revealed'\)/);
  assert.match(css, /\.category-explorer\.is-revealed \.category-card-depth\s*\{[\s\S]*?animation:\s*nooreva-category-card-arrive-3d/);
  assert.match(css, /@keyframes nooreva-category-card-arrive-3d/);
});

test('category entrance staggers cards and has a separate optical-art reveal', () => {
  assert.match(home, /'--card-order': index/);
  assert.match(css, /animation-delay:\s*calc\(var\(--card-order, 0\) \* 145ms\)/);
  assert.match(css, /@keyframes nooreva-category-art-arrive/);
});

test('category 3D motion adapts to mobile and respects reduced-motion preferences', () => {
  assert.match(css, /@media \(max-width: 900px\)[\s\S]*?\.category-explorer \.category-card-grid \{ perspective:\s*1250px/);
  assert.match(css, /@media \(max-width: 700px\)[\s\S]*?\.category-explorer \.category-card-depth \{ padding:\s*9px/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.category-explorer \.category-card-depth[\s\S]*?animation:\s*none !important/);
});
