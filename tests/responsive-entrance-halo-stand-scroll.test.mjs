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

test('inner-page intro stages use full viewport width without changing homepage entrance', () => {
  assert.match(tail, /\.eyewear-entry\s*\{[^}]*width:\s*100vw;[^}]*max-width:\s*100vw;[^}]*margin-inline:\s*calc\(50% - 50vw\)/s);
  assert.match(tail, /\.eyewear-entry \.eyewear-entry-stage\s*\{[^}]*width:\s*100%;[^}]*max-width:\s*none/s);
  assert.match(tail, /@media \(max-width: 700px\)[\s\S]*?--entry-stage-height:\s*clamp\(340px, 64svh, 470px\)/);
  assert.match(tail, /@media \(max-width: 390px\)[\s\S]*?--entry-stage-height:\s*clamp\(320px, 58svh, 410px\)/);
  assert.doesNotMatch(tail, /\.cinematic-entrance|\.entrance-sticky-stage/);
  assert.match(modernHome, /modern-storefront/);
});

test('selected-frame sticky panel lets wheel and touch scrolling continue through the page', () => {
  assert.match(tail, /\.wall-display-section \{ overflow:\s*visible !important; \}/);
  assert.match(tail, /\.wall-display-detail\s*\{[\s\S]*?position:\s*sticky !important;[\s\S]*?overflow:\s*visible !important;[\s\S]*?overscroll-behavior:\s*auto !important;/);
  assert.match(tail, /max-height:\s*none !important;/);
  assert.doesNotMatch(tail, /overscroll-behavior:\s*contain/);
});


test('all inner-page doors below lg translate beyond the viewport and fade completely out', () => {
  const doorFix = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.18'));
  assert.match(doorFix, /@media \(max-width: 1023\.98px\)/);
  assert.match(doorFix, /\.eyewear-entry \.eyewear-entry-door\s*\{[^}]*opacity:\s*clamp\(0, calc\(\(1 - var\(--entry-progress\)\) \* 2\.5\), 1\)/s);
  assert.match(doorFix, /eyewear-entry \.eyewear-entry-door-left\s*\{[^}]*translate3d\(calc\(var\(--entry-progress\) \* -112vw\)/s);
  assert.match(doorFix, /eyewear-entry \.eyewear-entry-door-right\s*\{[^}]*translate3d\(calc\(var\(--entry-progress\) \* 112vw\)/s);
  assert.match(doorFix, /rotateY\(calc\(var\(--entry-progress\) \* -78deg\)\)/);
  assert.match(doorFix, /rotateY\(calc\(var\(--entry-progress\) \* 78deg\)\)/);
  assert.match(doorFix, /pointer-events:\s*none/);
});


test('inner-page intro doors span the full viewport together below lg while homepage entry stays isolated', () => {
  const mobileDoors = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.19'));
  assert.match(mobileDoors, /@media \(max-width: 1023\.98px\)/);
  assert.match(mobileDoors, /\.eyewear-entry \.eyewear-entry-door\s*\{[^}]*width:\s*50%;/s);
  assert.match(mobileDoors, /\.eyewear-entry \.eyewear-entry-door-left\s*\{[^}]*left:\s*0;[^}]*right:\s*auto;/s);
  assert.match(mobileDoors, /\.eyewear-entry \.eyewear-entry-door-right\s*\{[^}]*right:\s*0;[^}]*left:\s*auto;/s);
  assert.match(mobileDoors, /\.eyewear-entry \.eyewear-entry-door\s*\{[^}]*width:\s*50%;/s);
  assert.doesNotMatch(mobileDoors, /\.cinematic-entrance|\.entrance-door/);
});
