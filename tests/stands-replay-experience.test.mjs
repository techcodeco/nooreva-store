import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const standsPage = await read('../src/app/[locale]/stands/page.tsx');
const stand = await read('../src/components/features/interactive-product-stand.tsx');
const css = await read('../src/app/globals.css');

test('stands page uses a simple intro and keeps the curated static display', () => {
  assert.match(standsPage, /PageIntro locale=\{locale\} kind="stands"/);
  assert.doesNotMatch(standsPage, /EyewearBoutiqueEntry/);
  assert.match(stand, /wall-display-bay/);
  assert.match(stand, /onClick=\{\(\) => setSelectedId\(item\.id\)\}/);
  assert.doesNotMatch(stand, /new IntersectionObserver/);
});

test('stand collection reveal is a static wrapper with CSS-only scroll motion', () => {
  assert.match(standsPage, /className="stands-collection-reveal"/);
  assert.doesNotMatch(standsPage, /ScrollReplayReveal/);
  assert.match(css, /\.stands-collection-reveal \.stand-card/);
  assert.match(css, /animation-timeline: view\(block\)/);
});

test('stand controls remain interactive and reduced-motion users see static content', () => {
  assert.match(stand, /setSelectedId/);
  assert.match(css, /\.wall-display-bay \* \{ pointer-events: none/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.wall-display-bay/);
});
