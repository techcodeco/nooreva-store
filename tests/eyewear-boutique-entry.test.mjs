import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = (file) => readFileSync(file, 'utf8');
const intro = read('src/components/storefront/page-intro.tsx');
const css = read('src/app/globals.css');
const pages = ['eyewear','accessories','contact-lenses','brands','services','stands'];

test('all inner collection pages except the intentionally intro-free Journal use the simple PageIntro, not door scenes', () => {
  for (const page of pages) {
    const source = read(`src/app/[locale]/${page}/page.tsx`);
    assert.match(source, /<PageIntro\b/, `${page} should use PageIntro`);
    assert.doesNotMatch(source, /EyewearBoutiqueEntry|eyewear-boutique-entry/);
  }
  const journal = read('src/app/[locale]/journal/page.tsx');
  assert.doesNotMatch(journal, /<PageIntro\b|kind=\"journal\"/);
  assert.equal(existsSync('src/components/storefront/eyewear-boutique-entry.tsx'), false);
});

test('the simple intro provides localized title, explanation and a philosophical quote', () => {
  assert.match(intro, /quote:/);
  assert.match(intro, /انتخاب درست، از جایی آغاز می‌شود/);
  assert.match(intro, /A thoughtful choice begins/);
  assert.match(intro, /page-intro-quote/);
  assert.doesNotMatch(intro, /page-intro-signature/);
  assert.match(css, /\.page-intro\s*\{/);
  assert.match(css, /\.page-intro-quote\s*\{/);
});

test('only the homepage retains the cinematic double-door entrance', () => {
  const home = read('src/components/storefront/cinematic-entrance.tsx');
  assert.match(home, /cinematic-entrance/);
  assert.match(home, /entrance-door-left/);
  assert.match(home, /entrance-door-right/);
  assert.match(home, /requestAnimationFrame/);
  assert.match(home, /ResizeObserver/);
  assert.match(css, /will-change: transform/);
  assert.doesNotMatch(css, /animation-timeline: --noreva-entrance/);
  assert.doesNotMatch(intro, /entrance-door|eyewear-entry/);
  assert.doesNotMatch(css, /\.eyewear-entry/);
});
