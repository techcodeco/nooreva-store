import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const home = await read('../src/components/storefront/modern-home.tsx');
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

test('the removed signature stand is absent from the homepage and its styles', async () => {
  assert.doesNotMatch(home, /DeferredInteractiveProductStand|InteractiveProductStand|wall-display-section/);
  assert.doesNotMatch(css, /wall-display-|stands-collection|deferred-stand|interactive-stand/);
  const header = await read('../src/components/layout/site-header.tsx');
  assert.doesNotMatch(header, /href: '\/stands'|استند منتخب|The stand/);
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
