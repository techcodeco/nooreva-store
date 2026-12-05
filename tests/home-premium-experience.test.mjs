import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const home = await read('../src/components/storefront/modern-home.tsx');
const stand = await read('../src/components/features/interactive-product-stand.tsx');
const css = await read('../src/app/globals.css');

test('quick discovery hover remains high-contrast in dark theme', () => {
  assert.match(css, /\.dark \.quick-discovery-links a:hover[\s\S]*?color:\s*#23352d/);
  assert.match(css, /\.dark \.quick-discovery-links a:hover[\s\S]*?background:\s*#e8ddca/);
  assert.match(css, /\.dark \.quick-discovery-links a:focus-visible/);
});

test('campaign seal is localized and hidden on small screens', () => {
  assert.match(home, /استایل،<br\/>نه قانون/);
  assert.match(home, /STYLE<br\/>NOT RULES/);
  assert.match(css, /@media \(max-width: 760px\)\s*\{\s*\.campaign-sticker \{ display: none !important;/);
});

test('featured products enter with a staggered animation when filters change', () => {
  assert.match(home, /className="modern-product-entry" key=\{`\$\{activeTab\}-\$\{product\.id\}`\}/);
  assert.match(css, /\.products-edit\.is-revealed \.modern-product-entry\s*\{[\s\S]*?animation:\s*nooreva-product-arrive/);
  assert.match(css, /@keyframes nooreva-product-arrive/);
  assert.match(css, /@keyframes nooreva-product-sheen/);
  assert.match(css, /prefers-reduced-motion: reduce[\s\S]*?\.modern-product-entry[\s\S]*?animation: none !important/);
});

test('stand navigation is grouped above the selected-frame content', () => {
  const head = stand.indexOf('className="wall-display-detail-head"');
  const controls = stand.indexOf('className="wall-display-controls"');
  const image = stand.indexOf('className="wall-display-detail-image"');
  assert.ok(head >= 0 && controls > head && image > controls, 'navigation must precede selected-frame image');
  assert.equal((stand.match(/className="wall-display-controls"/g) ?? []).length, 1, 'there must be one control group');
});

test('stand is constrained, sticky on desktop, and compact on mobile', () => {
  assert.match(css, /\.wall-display-section\s*\{[\s\S]*?width:\s*min\(1480px, calc\(100% - 48px\)\)/);
  assert.match(css, /\.wall-display-detail\s*\{[\s\S]*?position:\s*sticky[\s\S]*?top:\s*96px/);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.wall-display-detail,[\s\S]*?position:\s*relative/);
});

test('four featured frames occupy one balanced row and six remain a three-column display', () => {
  assert.match(stand, /className=\"wall-display-bays\" data-count=\{items\.length\}/);
  assert.match(css, /\.wall-display-bays\[data-count=\"4\"\] \{ grid-template-columns: repeat\(4, minmax\(0, 1fr\)\); \}/);
  assert.match(css, /@media \(max-width: 1100px\)[\s\S]*?\.wall-display-bays,\s*\.wall-display-bays\[data-count=\"4\"\] \{ grid-template-columns: repeat\(2, minmax\(0, 1fr\)\); \}/);
});

test('stand uses lightweight CSS 3D depth with a reduced-motion fallback', () => {
  assert.match(css, /\.wall-display-bays\s*\{[\s\S]*?perspective:\s*1450px/);
  assert.match(css, /\.wall-display-bay\s*\{[\s\S]*?transform-style:\s*preserve-3d/);
  assert.match(css, /\.wall-display-bay\.is-active\s*\{[\s\S]*?translateZ\(17px\)/);
  assert.match(css, /prefers-reduced-motion: reduce[\s\S]*?\.wall-display-bay,[\s\S]*?transform: none !important/);
});

test('stand footnote uses customer-facing language rather than implementation details', () => {
  assert.match(stand, /هر فریم، با دقت انتخاب شده تا جزئیاتش را از نزدیک کشف کنی/);
  assert.match(stand, /A considered selection, made to be explored up close/);
  assert.doesNotMatch(stand, /heavy 3D scene|بارگذاری صحنه سه‌بعدی سنگین/);
});

test('featured product cards use a layered 3D entrance with staggered timing', () => {
  assert.match(css, /\.modern-product-grid\s*\{[\s\S]*?perspective:\s*1800px/);
  assert.match(css, /\.modern-product-entry\s*\{[\s\S]*?transform-style:\s*preserve-3d/);
  assert.match(css, /nooreva-product-arrive-3d/);
  assert.match(css, /rotateY\(var\(--product-angle\)\)/);
  assert.match(css, /\.modern-product-entry \.product-card-media\s*\{[\s\S]*?translateZ\(22px\)/);
  assert.match(css, /\.products-edit\.is-revealed \.modern-product-entry\s*\{[\s\S]*?animation-delay:\s*calc\(var\(--product-order, 0\) \* 135ms\)/);
});

test('featured product 3D entrance is gentler on mobile and disabled for reduced motion', () => {
  assert.match(css, /@media \(max-width: 760px\)\s*\{[\s\S]*?\.modern-product-grid \{ perspective: 1200px/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.modern-product-entry::before \{ opacity: 0 !important/);
  assert.match(css, /modern-product-entry \.product-card-media,[\s\S]*?transform: none !important/);
});
