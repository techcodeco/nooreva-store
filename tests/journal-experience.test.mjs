import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const page = await read('../src/app/[locale]/journal/page.tsx');
const explorer = await read('../src/components/storefront/journal-explorer.tsx');
const content = await read('../src/data/mock/content.ts');
const css = await read('../src/app/globals.css');

test('journal skips the redundant editorial intro and opens directly on its article explorer', () => {
  assert.doesNotMatch(page, /PageIntro|NOORÉVA \/ JOURNAL|روایت‌هایی از دنیای نگاه/);
  assert.match(page, /journal-library-wrap/);
  assert.doesNotMatch(page, /EyewearBoutiqueEntry/);
});

test('journal explorer provides URL-backed search, custom sorting and pagination', () => {
  assert.match(explorer, /useSearchParams/);
  assert.match(explorer, /CustomSelect/);
  assert.match(explorer, /value: 'newest'/);
  assert.match(explorer, /value: 'oldest'/);
  assert.match(explorer, /value: 'views'/);
  assert.match(explorer, /value: 'popular'/);
  assert.match(explorer, /PAGE_SIZE = 6/);
  assert.match(explorer, /journal-pagination/);
  assert.match(explorer, /params\.set\('q'/);
  assert.match(explorer, /params\.set\('page'/);
});

test('journal article cards use native timeline reveal without client-side replay observers', () => {
  assert.match(explorer, /<div className="journal-card-reveal"/);
  assert.doesNotMatch(explorer, /ScrollReplayReveal|scroll-replay-reveal/);
  assert.match(explorer, /journal-article-card/);
  assert.match(css, /\.journal-card-reveal \.journal-article-card/);
  assert.match(css, /animation-timeline: view\(block\)/);
  assert.doesNotMatch(explorer, /IntersectionObserver/);
});

test('journal mock stories use distinct local cover images', () => {
  const paths = [...content.matchAll(/image:\s*'([^']+)'/g)].map((match) => match[1]).slice(0,9);
  assert.equal(paths.length, 9);
  assert.equal(new Set(paths).size, 9);
  assert.ok(paths.every((path) => path.startsWith('/images/')));
});
