import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const home = await read('../src/components/storefront/modern-home.tsx');
const stand = await read('../src/components/features/interactive-product-stand.tsx');
const css = await read('../src/app/globals.css');

test('quick discovery hover remains high-contrast in the final dark palette', () => {
  const finalTheme = css.slice(css.lastIndexOf('/* Dark mode: midnight graphite'));
  const tokens = css.slice(css.lastIndexOf('.dark {'));
  assert.match(finalTheme, /\.dark \.quick-discovery-links a:hover[\s\S]*?color:\s*#1a211b/);
  assert.match(finalTheme, /\.dark \.quick-discovery-links a:hover[\s\S]*?background:\s*#d9c18c/);
  assert.match(finalTheme, /\.dark \.quick-discovery-links a:focus-visible/);
  assert.match(tokens, /--bg:\s*#121713/);
  assert.match(tokens, /--gold:\s*#c8a56e/);
});

test('redundant portrait campaign and repeated frame-guide CTA are removed while the face-finder section stays', () => {
  assert.doesNotMatch(home, /campaign-split|nooreva-model\.webp|عینکی که|STYLE\s*NOT RULES/);
  assert.match(home, /<FinderBanner locale=\{locale\}\/>/);
});

test('featured products keep a lightweight CSS scroll reveal with stable filtering keys', () => {
  assert.match(home, /className="modern-product-entry" key=\{`\$\{activeTab\}-\$\{product\.id\}`\}/);
  assert.match(css, /\.modern-storefront \.products-edit \.modern-product-entry[\s\S]*?animation-timeline: view\(block\)/);
  assert.doesNotMatch(css, /nooreva-product-arrive|nooreva-product-sheen|\.products-edit\.is-revealed/);
  assert.match(css, /prefers-reduced-motion: reduce[\s\S]*?\.modern-product-entry[\s\S]*?animation: none !important/);
});

test('stand navigation is grouped above the selected-frame content', () => {
  const head = stand.indexOf('className="wall-display-detail-head"');
  const controls = stand.indexOf('className="wall-display-controls"');
  const image = stand.indexOf('className="wall-display-detail-image"');
  assert.ok(head >= 0 && controls > head && image > controls, 'navigation must precede selected-frame image');
  assert.equal((stand.match(/className="wall-display-controls"/g) ?? []).length, 1, 'there must be one control group');
});

test('stand is constrained and the detail panel never overlays its clickable frame grid', () => {
  assert.match(css, /\.wall-display-section\s*\{[\s\S]*?width:\s*min\(1480px, calc\(100% - 48px\)\)/);
  const hitAreaFix = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.8 —'));
  assert.match(hitAreaFix, /\.wall-display-detail\s*\{[\s\S]*?position:\s*relative !important[\s\S]*?top:\s*auto !important/);
  assert.match(hitAreaFix, /\.wall-display-room\s*\{[\s\S]*?isolation:\s*isolate[\s\S]*?perspective:\s*none !important/);
});

test('four featured frames occupy one balanced row and six remain a three-column display', () => {
  assert.match(stand, /className=\"wall-display-bays\" data-count=\{items\.length\}/);
  assert.match(css, /\.wall-display-bays\[data-count=\"4\"\] \{ grid-template-columns: repeat\(4, minmax\(0, 1fr\)\); \}/);
  assert.match(css, /@media \(max-width: 1100px\)[\s\S]*?\.wall-display-bays,\s*\.wall-display-bays\[data-count=\"4\"\] \{ grid-template-columns: repeat\(2, minmax\(0, 1fr\)\); \}/);
});

test('stand selection uses flat pointer-safe card geometry instead of perspective hit areas', () => {
  const hitAreaFix = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.8 —'));
  assert.match(hitAreaFix, /perspective: none !important/);
  assert.match(hitAreaFix, /transform-style: flat !important/);
  assert.match(hitAreaFix, /backface-visibility: visible !important/);
  assert.match(hitAreaFix, /pointer-events: auto !important/);
  assert.match(hitAreaFix, /wall-display-bay:hover[\s\S]*?translateY\(-3px\) scale\(1\.008\)/);
  assert.match(hitAreaFix, /prefers-reduced-motion: reduce[\s\S]*?wall-display-bay:hover[\s\S]*?transform: none !important/);
});

test('stand footnote uses customer-facing language rather than implementation details', () => {
  assert.match(stand, /هر فریم، با دقت انتخاب شده تا جزئیاتش را از نزدیک کشف کنی/);
  assert.match(stand, /A considered selection, made to be explored up close/);
  assert.doesNotMatch(stand, /heavy 3D scene|بارگذاری صحنه سه‌بعدی سنگین/);
});

test('featured products avoid layered 3D transforms that increase paint and compositing work', () => {
  assert.match(css, /\.modern-product-grid\s*\{[\s\S]*?perspective:\s*none/);
  assert.match(css, /\.modern-product-entry\s*\{[\s\S]*?transform-style:\s*flat/);
  const finalMotion = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.43'));
  assert.match(finalMotion, /\.modern-product-grid \{ perspective:none !important/);
  assert.match(finalMotion, /\.modern-product-entry::before \{ display:\s*none !important/);
});

test('featured product motion stays flat, short and disabled for reduced motion', () => {
  assert.match(css.slice(css.lastIndexOf('/* NOORÉVA 4.6.43')), /\.modern-product-grid \{ perspective:none !important/);
  assert.match(css, /\.modern-product-entry::before\s*\{[^}]*display:\s*none/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.modern-product-entry/);
});


test('desktop boutique caption stays inside the left gutter and its horizontal position is never overwritten by scroll code', async () => {
  const desktopCaption = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.48'));
  const entrance = await read('../src/components/storefront/cinematic-entrance.tsx');
  assert.match(desktopCaption, /\.cinematic-entrance \.entrance-caption \{[\s\S]*?left:\s*clamp\(18px, 3vw, 46px\) !important/);
  assert.match(desktopCaption, /max-width:\s*calc\(50% - 64px\) !important/);
  assert.match(desktopCaption, /padding:\s*clamp\(18px, 2\.1vw, 28px\) clamp\(20px, 2\.4vw, 32px\) !important/);
  assert.match(entrance, /caption\.style\.setProperty\('--caption-progress-y'/);
  assert.doesNotMatch(entrance, /caption\.style\.transform\s*=/);
});


test('mobile entrance caption remains centered while desktop caption is pinned to the physical left gutter', () => {
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.cinematic-entrance \.entrance-caption \{[\s\S]*?left:\s*max\(14px, env\(safe-area-inset-left, 0px\)\) !important[\s\S]*?right:\s*max\(14px, env\(safe-area-inset-right, 0px\)\) !important[\s\S]*?transform: translate3d\(0, var\(--caption-progress-y, 0px\), 0\) !important/);
});
