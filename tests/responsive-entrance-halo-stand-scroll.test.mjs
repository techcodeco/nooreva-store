import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const css = await read('../src/app/globals.css');
const tail = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.16'));
const modernHome = await read('../src/components/storefront/modern-home.tsx');

test('bottom glass halo spans the complete viewport width', () => {
  assert.match(tail, /\.viewport-glass-halo\s*\{[^}]*width:\s*100vw;[^}]*max-width:\s*none;[^}]*left:\s*0;[^}]*right:\s*0;[^}]*transform:\s*none/s);
});

test('footer bottom padding is reduced while safe-area support remains', () => {
  assert.match(tail, /\.site-footer\s*\{[^}]*padding-bottom:\s*calc\(clamp\(68px, 7\.5vh, 84px\) \+ env\(safe-area-inset-bottom, 0px\)\)/s);
  assert.match(tail, /\.footer-bottom\s*\{\s*z-index:\s*81;/);
  assert.doesNotMatch(tail, /clamp\(96px, 11vh, 128px\)/);
});

test('only homepage has cinematic doors; Journal starts directly with its content while other inner pages use PageIntro', async () => {
  const homeEntrance = await read('../src/components/storefront/cinematic-entrance.tsx');
  const pageIntro = await read('../src/components/storefront/page-intro.tsx');
  assert.match(homeEntrance, /cinematic-entrance/);
  assert.match(homeEntrance, /entrance-door-left/);
  assert.match(homeEntrance, /entrance-door-right/);
  assert.match(pageIntro, /page-intro/);
  const journal = await read('../src/app/[locale]/journal/page.tsx');
  assert.doesNotMatch(journal, /PageIntro|kind="journal"/);
  assert.doesNotMatch(css, /\.eyewear-entry/);
});

test('selected-frame sticky panel lets wheel and touch scrolling continue through the page', () => {
  assert.match(tail, /\.wall-display-section \{ overflow:\s*visible !important; \}/);
  assert.match(tail, /\.wall-display-detail\s*\{[\s\S]*?position:\s*sticky !important;[\s\S]*?overflow:\s*visible !important;[\s\S]*?overscroll-behavior:\s*auto !important;/);
  assert.match(tail, /max-height:\s*none !important;/);
  assert.doesNotMatch(tail, /overscroll-behavior:\s*contain/);
});


