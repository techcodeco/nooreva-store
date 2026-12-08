import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const layout = await read('../src/app/[locale]/layout.tsx');
const progress = await read('../src/components/layout/route-progress-indicator.tsx');
const loadingEmblem = await read('../src/components/layout/route-loading-emblem.tsx');
const generalLoading = await read('../src/app/[locale]/loading.tsx');
const journalLoading = await read('../src/app/[locale]/journal/loading.tsx');
const explorer = await read('../src/components/storefront/journal-explorer.tsx');
const css = await read('../src/app/globals.css');

test('global route progress is mounted in the shared locale layout and tracks same-origin links', () => {
  assert.match(layout, /RouteProgressIndicator/);
  assert.match(progress, /document\.addEventListener\('click', handleClick, true\)/);
  assert.match(progress, /noreva:route-start/);
  assert.match(progress, /noreva:route-finish/);
  assert.match(progress, /usePathname/);
  assert.match(css, /\.noreva-route-progress \{ position:fixed; z-index:10000; top:0/);
  assert.doesNotMatch(progress, /<b>/);
  assert.match(progress, /<span aria-hidden="true" \/>/);
});

test('locale routes and journal have App Router streaming loading boundaries', () => {
  assert.match(generalLoading, /route-stream-loading/);
  assert.match(journalLoading, /journal-route-loading/);
  assert.match(generalLoading, /RouteLoadingEmblem/);
  assert.match(journalLoading, /RouteLoadingEmblem/);
  assert.doesNotMatch(generalLoading, /NOORÉVA|PLEASE WAIT/i);
  assert.match(loadingEmblem, /route-loading-word/);
  assert.ok(loadingEmblem.includes("const letters = ['N', 'O', 'O', 'R', 'É', 'V', 'A']"));
  assert.match(loadingEmblem, /route-loading-letter/);
  assert.match(css, /\.route-stream-loading > \.route-loading-emblem[\s\S]*?position: relative/);
  assert.match(css, /@keyframes route-loading-letter-arrive/);
  assert.match(css, /route-loading-letter \{ animation: none !important/);
  assert.match(css, /route-loading-track-sweep/);
  assert.match(css, /\.journal-route-loading/);
});

test('journal URL controls notify the shared progress line for query navigations', () => {
  assert.match(explorer, /noreva:route-start/);
  assert.match(explorer, /noreva:route-finish/);
});

test('stream and article reveal effects respect reduced-motion preferences', () => {
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.journal-card-reveal/);
  assert.match(css, /\.stream-loading-kicker[\s\S]*?animation:none/);
  assert.match(css, /\.route-loading-emblem \.route-loading-track i/);
});
