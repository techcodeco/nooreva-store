import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (file) => fs.readFileSync(file, 'utf8');
const grid = read('src/components/storefront/product-grid.tsx');
const eyewear = read('src/app/[locale]/eyewear/page.tsx');
const lenses = read('src/app/[locale]/contact-lenses/page.tsx');
const accessories = read('src/app/[locale]/accessories/page.tsx');
const types = read('src/types/index.ts');
const products = read('src/data/mock/products.ts');
const brandsPage = read('src/app/[locale]/brands/page.tsx');
const brandGrid = read('src/components/storefront/brand-collection-grid.tsx');
const pageIntro = read('src/components/storefront/page-intro.tsx');
const css = read('src/app/globals.css');
const pkg = JSON.parse(read('package.json'));

const selectSequence = (source) => {
  const block = source.match(/<div className={`catalog-filter-grid[\s\S]*?<\/div>\s*<div className="explore-toolbar"/)?.[0] ?? '';
  return [...block.matchAll(/<span>\{fa \? '([^']+)' : '[^']+'\}<\/span>/g)].map((m) => m[1]);
};

test('category pages pass a dedicated filter profile to ProductGrid', () => {
  assert.match(eyewear, /filterProfile="eyewear"/);
  assert.match(lenses, /filterProfile="contact-lenses"/);
  assert.match(accessories, /filterProfile="accessories"/);
});

test('eyewear filters include only the requested eyewear attributes and put page size last', () => {
  assert.match(grid, /filterProfile === 'eyewear' && <div className="catalog-filter-field"><span>\{fa \? 'نوع فریم'/);
  assert.match(grid, /filterProfile === 'eyewear' && <div className="catalog-filter-field"><span>\{fa \? 'فرم صورت مناسب'/);
  assert.match(grid, /filterProfile !== 'eyewear' \|\| shape/);
  assert.match(grid, /filterProfile !== 'eyewear' \|\| frame/);
  assert.match(grid, /paginate && <div className="catalog-filter-field catalog-page-size-field"/);
  assert.doesNotMatch(grid, /filterProfile === 'eyewear' && <div className="catalog-filter-field"><span>\{fa \? 'دسته‌بندی'/);
});

test('contact lenses keep brand, colour, feature and audience but omit frame and face filters', () => {
  assert.match(grid, /\['eyewear', 'contact-lenses'\]\.includes\(filterProfile\).*?برند/s);
  assert.match(grid, /\['eyewear', 'contact-lenses'\]\.includes\(filterProfile\).*?رنگ لنز/s);
  assert.match(grid, /\['eyewear', 'contact-lenses'\]\.includes\(filterProfile\).*?ویژگی لنز/s);
  assert.match(grid, /fa \? 'گروه مخاطب'/);
  assert.match(grid, /filterProfile === 'eyewear' && <div className="catalog-filter-field"><span>\{fa \? 'نوع فریم'/);
  assert.doesNotMatch(lenses, /filterProfile="eyewear"/);
});

test('accessories have only accessory type, audience and page-size selects', () => {
  assert.match(types, /export type AccessoryType = 'frame-case' \| 'eyewear-cleaning' \| 'lens-storage'/);
  assert.match(types, /accessoryType\?: AccessoryType/);
  for (const option of ['قاب عینک', 'نظافت عینک', 'نگهداری لنز']) assert.ok(grid.includes(option));
  assert.match(products, /accessoryType: 'frame-case'/);
  assert.match(products, /accessoryType: 'lens-storage'/);
  assert.match(grid, /filterProfile === 'accessories' && <div className="catalog-filter-field"><span>\{fa \? 'دسته‌بندی'/);
  assert.match(grid, /'frame-case'.*?'eyewear-cleaning'.*?'lens-storage'/s);
  assert.match(grid, /filterProfile !== 'accessories' \|\| accessoryType === 'all'/);
  assert.doesNotMatch(grid, /filterProfile === 'accessories' && <div className="catalog-filter-field"><span>\{fa \? 'برند'/);
});

test('page-size select is rendered after every category-specific select field', () => {
  const source = grid.slice(grid.indexOf('<div className={`catalog-filter-grid'), grid.indexOf('<div className="explore-toolbar">'));
  const pageSizeIndex = source.indexOf('catalog-page-size-field');
  const audienceIndex = source.indexOf("fa ? 'گروه مخاطب'");
  assert.ok(pageSizeIndex > audienceIndex);
  assert.match(grid, /\[20, 50, 100, 150, 200\]/);
});

test('brands page uses simple contextual copy and unique typographic brand cards', () => {
  assert.match(brandsPage, /PageIntro locale=\{locale\} kind="brands"/);
  assert.match(pageIntro, /امضای نام‌های ماندگار/);
  assert.match(brandGrid, /brand-card-wordmark/);
  assert.match(brandGrid, /brand\.logo \?/);
  assert.match(brandGrid, /brand-card-official-logo/);
  assert.doesNotMatch(brandGrid, /IntersectionObserver|useEffect|useState/);
  assert.match(css, /\.brand-card:hover/);
  assert.match(css, /\.brand-card[\s\S]*?animation-timeline: view\(block\)/);
});

test('new brand and filter profile tests are included in check and package version is bumped', () => {
  assert.equal(pkg.version, '4.6.58');
  assert.match(pkg.scripts.check, /tests\/\*\.test\.mjs/);
});
