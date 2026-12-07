import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const sections = await read('../src/components/storefront/sections.tsx');
const css = await read('../src/app/globals.css');
const home = await read('../src/components/storefront/modern-home.tsx');

test('homepage face finder has its own editorial portrait and the requested Persian copy', () => {
  assert.match(sections, /src="\/images\/editorial\/nooreva-face-finder\.webp"/);
  assert.match(sections, /راهنمای انتخاب فریم/);
  assert.match(sections, /فریم مناسب چهره‌ات/);
  assert.match(sections, /شروع تحلیل چهره/);
  assert.match(sections, /یک تجربه کوتاه · انتخابی نزدیک‌تر به تو/);
  assert.match(home, /<FinderBanner locale=\{locale\}\/?>/);
});

test('face finder has a compact controlled two-column desktop card and stacked mobile layout', () => {
  assert.match(css, /\.face-guide\s*\{[\s\S]*?grid-template-columns: minmax\(0, \.94fr\) minmax\(0, 1\.06fr\)/);
  assert.match(css, /\.face-guide-visual\s*\{[\s\S]*?min-height: clamp\(390px, 37vw, 500px\)/);
  assert.match(css, /object-fit: cover/);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.face-guide\s*\{[^}]*grid-template-columns: minmax\(0, 1fr\)/);
  assert.match(css, /\.face-guide-visual > img\s*\{[^}]*object-position: 50% 27%/);
});

test('image and section motion are CSS-driven and do not require JavaScript observers', () => {
  assert.match(sections, /className="face-guide-visual" data-scroll-parallax/);
  assert.match(css, /@keyframes noreva-image-parallax/);
  assert.doesNotMatch(home, /new IntersectionObserver|classList\.add\('is-revealed'\)/);
});
