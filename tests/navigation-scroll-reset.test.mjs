import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const routeProgress = await read('../src/components/layout/route-progress-indicator.tsx');
const loadingFallback = await read('../src/app/[locale]/loading.tsx');
const css = await read('../src/app/globals.css');

 test('route navigation resets the document scroll before starting the loading indicator', () => {
  assert.match(routeProgress, /root\.style\.scrollBehavior = 'auto'/);
  assert.match(routeProgress, /window\.scrollTo\(0, 0\)/);
  assert.match(routeProgress, /root\.scrollTop = 0/);
  assert.match(routeProgress, /document\.body\.scrollTop = 0/);
  const clickHandler = routeProgress.slice(routeProgress.indexOf('const handleClick'), routeProgress.indexOf('const handlePopState'));
  assert.ok(clickHandler.indexOf('resetScrollPosition()') < clickHandler.indexOf('start()'));
});

test('browser history and custom router starts also reset scroll before showing progress', () => {
  assert.match(routeProgress, /const handlePopState = \(\) => \{ resetScrollPosition\(\); start\(\); \}/);
  assert.match(routeProgress, /const handleCustomStart = \(\) => \{ resetScrollPosition\(\); start\(\); \}/);
});

test('the streaming route fallback contains both the loading emblem and content skeleton', () => {
  assert.match(loadingFallback, /RouteLoadingEmblem/);
  assert.match(loadingFallback, /stream-loading-grid/);
  assert.match(loadingFallback, /stream-loading-card/);
  assert.match(css, /\.route-loading-emblem\s*\{[^}]*position:\s*fixed/s);
});
