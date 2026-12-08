import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (file) => fs.readFileSync(file, 'utf8');
const header = read('src/components/layout/site-header.tsx');
const css = read('src/app/globals.css');
const pkg = JSON.parse(read('package.json'));

test('navbar search opens an in-place search panel instead of linking to a catalogue page', () => {
  assert.match(header, /className="icon-button header-search-trigger"/);
  assert.match(header, /setSearchOpen\(\(open\) => !open\)/);
  assert.match(header, /id="noreva-header-search"/);
  assert.doesNotMatch(header, /<Link className="icon-button desktop-search"/);
});

test('navbar search is localized and live-filters published catalogue products', () => {
  assert.match(header, /placeholder=\{fa \? 'دنبال چی می‌گردی؟' : 'What are you looking for\?'/);
  assert.match(header, /product\.status !== 'published'/);
  assert.match(header, /product\.title\.fa, product\.title\.en/);
  assert.match(header, /product\.brandName, product\.slug/);
  assert.match(header, /return terms\.every\(\(term\) => haystack\.includes\(term\)\)/);
  assert.match(header, /\.slice\(0, 5\)/);
});

test('search panel supports focus, Escape, outside click, localized results and mobile layout', () => {
  assert.match(header, /searchInputRef\.current\?\.focus\(\)/);
  assert.match(header, /event\.key === 'Escape'/);
  assert.match(header, /header-search-backdrop/);
  assert.match(header, /header-search-result/);
  assert.match(css, /\.header-search-panel[\s\S]*?@media \(max-width: 900px\)/);
  assert.match(css, /\.header-search-form input \{[^}]*font-size: 16px/);
});

test('cart count badge remains circular and has a compact overflow label', () => {
  assert.match(header, /count > 99 \? '99\+' : count/);
  assert.match(header, /aria-label=\{count > 0 \? cartLabel/);
  assert.match(css, /\.modern-header \.count-dot[^}]*inline-size: 20px; block-size: 20px;[^}]*border-radius: 50%/);
});

test('release version is incremented for the navbar search and badge refinement', () => {
  assert.equal(pkg.version, '4.6.71');
  assert.match(read('CHANGELOG.md'), /## 4\.6\.20/);
});
