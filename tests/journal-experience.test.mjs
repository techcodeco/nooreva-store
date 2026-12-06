import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const entry = await read('../src/components/storefront/eyewear-boutique-entry.tsx');
const page = await read('../src/app/[locale]/journal/page.tsx');
const explorer = await read('../src/components/storefront/journal-explorer.tsx');
const content = await read('../src/data/mock/content.ts');
const css = await read('../src/app/globals.css');

test('journal entrance reuses the shared boutique doors and reveals a book within the domed vitrine', () => {
  assert.match(entry, /type BoutiqueEntryCategory =[^;]*'journal'/);
  assert.match(page, /EyewearBoutiqueEntry locale=\{locale\} category="journal"/);
  assert.match(entry, /function JournalRevealArtwork/);
  assert.match(entry, /eyewear-entry-vitrine-art--journal/);
  assert.match(entry, /کتابخانهٔ روایت‌های اپتیک/);
  assert.match(entry, /به دنیای روایت‌های نوروا خوش آمدی/);
  assert.match(entry, /هر فریم، فصلی از یک داستان/);
  assert.match(entry, /برای خواندن روایت‌های نوروا، اسکرول کن/);
  assert.match(css, /\.eyewear-entry--journal \.eyewear-entry-vitrine-art--journal/);
});

test('journal explorer provides URL-backed search, custom sorting and pagination', () => {
  assert.match(explorer, /useSearchParams/);
  assert.match(explorer, /name|placeholder/);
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

test('journal article cards are individually replayable, framed and responsive', () => {
  assert.match(explorer, /<ScrollReplayReveal className="journal-card-reveal"/);
  assert.match(explorer, /journal-article-card/);
  assert.match(explorer, /journal-card-category/);
  assert.match(css, /\.journal-article-card::before/);
  assert.match(css, /\.journal-card-reveal\.is-revealed \.journal-article-card/);
  assert.match(css, /@keyframes journal-card-arrive/);
  assert.match(css, /\.journal-grid \{ display:grid; grid-template-columns:repeat\(3/);
});

test('journal contains enough published mock stories to exercise pagination and sort profiles', () => {
  const publishedIds = [...content.matchAll(/status: 'published'/g)];
  assert.ok(publishedIds.length >= 8, `expected at least 8 published stories, found ${publishedIds.length}`);
  assert.match(content, /popularity: 97/);
});
