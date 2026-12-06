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
const entry = read('src/components/storefront/eyewear-boutique-entry.tsx');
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

test('brands entrance reuses the category domed vitrine and displays a dedicated brand-house emblem', () => {
  assert.match(entry, /function BrandSelectionArtwork/);
  assert.match(entry, /eyewear-entry-vitrine-art--brands/);
  assert.match(entry, /M72 500V276C72 120 190 35 360 35s288 85 288 241v224/);
  assert.match(entry, /brand-portal-main/);
  assert.match(entry, /brand-emblem-mark/);
  assert.match(entry, /محبوب‌ترین برندها/);
  assert.match(entry, /THE MOST LOVED BRANDS/);
  assert.match(entry, /از نام‌های شناخته‌شده تا نگاه‌های تازه/);
  assert.match(entry, /A CURATED WORLD OF OPTICAL BRANDS/);
  assert.match(entry, /eyewear-entry-vitrine-label-top/);
  assert.match(entry, /eyewear-entry-door-copy eyewear-entry-door-copy-left/);
  assert.match(entry, /id=\{!isBrands && !isJournal && !isService \? titleId : undefined\}>NOORÉVA/);
  assert.doesNotMatch(css, /eyewear-entry--brands \.eyewear-entry-brands-centre::before/);
  assert.match(css, /eyewear-entry--brands \.eyewear-entry-vitrine-art--brands/);
  assert.match(css, /eyewear-entry--brands \.brand-emblem-mark/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?brand-emblem-mark/);
  assert.match(entry, /برای دیدن برندهای منتخب، اسکرول کن/);
  assert.match(entry, /SCROLL TO DISCOVER SELECTED BRANDS/);
  assert.match(entry, /به مجموعه برندهای منتخب NOORÉVA خوش آمدی/);
});
test('brand cards use typographic wordmarks, staged reveal animation and URL pagination', () => {
  assert.match(brandsPage, /pageSize = 6/);
  assert.match(brandsPage, /resolvedSearchParams\.page/);
  assert.match(brandsPage, /catalog-pagination brands-pagination/);
  assert.match(brandGrid, /brand-card-wordmark/);
  assert.match(brandGrid, /brand\.logo \?/);
  assert.match(brandGrid, /brand-card-official-logo/);
  assert.match(brandGrid, /IntersectionObserver/);
  assert.match(css, /brand-grid\.is-revealed \.brand-card/);
  assert.match(css, /brand-card:hover/);
});

test('new brand and filter profile tests are included in check and package version is bumped', () => {
  assert.equal(pkg.version, '4.6.22');
  assert.match(pkg.scripts.check, /tests\/\*\.test\.mjs/);
});
