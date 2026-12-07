import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const loader = await read('../src/components/layout/route-loading-emblem.tsx');
const header = await read('../src/components/layout/site-header.tsx');
const css = await read('../src/app/globals.css');
const footer = await read('../src/components/layout/site-footer.tsx');

test('NOORÉVA loading wordmark stays left-to-right in Persian and English layouts', () => {
  assert.match(loader, /className="route-loading-word" dir="ltr" lang="en"/);
  assert.match(css, /\.route-loading-word\s*\{[\s\S]*?direction:\s*ltr;[\s\S]*?unicode-bidi:\s*isolate;/);
});

test('the storefront renders a fixed bottom glass halo that lets content emerge from blur', () => {
  assert.match(header, /<div className="viewport-glass-halo" aria-hidden="true"\/>/);
  assert.match(css, /\.viewport-glass-halo\s*\{[\s\S]*?position:\s*fixed;[\s\S]*?bottom:\s*0;[\s\S]*?pointer-events:\s*none;/);
  assert.match(css, /\.viewport-glass-halo::before\s*\{[\s\S]*?backdrop-filter:\s*blur\(7px\)/);
  assert.match(css, /\.viewport-glass-halo::before\s*\{[\s\S]*?mask-image:\s*linear-gradient\(to top/);
  assert.match(css, /@keyframes noreva-glass-halo-glint/);
  assert.match(css, /\.viewport-glass-halo::after\s*\{[\s\S]*?animation:noreva-glass-halo-glint/);
  assert.match(css, /@media \(prefers-reduced-motion:reduce\)\s*\{[\s\S]*?\.viewport-glass-halo::after\s*\{\s*animation:none !important/);
});

test('stand detail sticky offset is measured from the real sticky header height', () => {
  assert.match(header, /const headerRef = useRef<HTMLElement \| null>\(null\)/);
  assert.match(header, /new ResizeObserver/);
  assert.match(header, /entry\.borderBoxSize/);
  assert.doesNotMatch(header, /getBoundingClientRect\(\)/);
  assert.match(header, /setProperty\('--noreva-sticky-header-height'/);
  assert.match(css, /top:var\(--noreva-sticky-header-height, 76px\) !important/);
  assert.match(css, /top:var\(--noreva-sticky-header-height, 63px\) !important/);
  assert.doesNotMatch(css.slice(css.lastIndexOf('/* NOORÉVA 4.6.14')), /top:(?:94|72)px !important/);
});

test('the bottom glass halo is narrower and less intrusive', () => {
  const halo = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.14'));
  assert.match(halo, /width:min\(680px, calc\(100vw - 32px\)\)/);
  assert.match(halo, /height:clamp\(58px, 8vh, 82px\)/);
  assert.match(halo, /backdrop-filter:blur\(7px\)/);
});

test('footer reserves safe space so copyright and detail credits remain visible above the halo', () => {
  const halo = css.slice(css.lastIndexOf('/* Keep the footer'));
  assert.match(footer, /تمام حقوق محفوظ است/);
  assert.match(footer, /ساخته‌شده با توجه به جزئیات/);
  assert.match(halo, /\.site-footer \{[\s\S]*?padding-bottom:calc\(clamp\(96px, 11vh, 128px\)/);
  assert.match(halo, /\.footer-bottom \{[\s\S]*?z-index:1/);
});
