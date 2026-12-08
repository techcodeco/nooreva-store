import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (file) => fs.readFileSync(file, 'utf8');
const grid = read('src/components/storefront/product-grid.tsx');
const eyewear = read('src/app/[locale]/eyewear/page.tsx');
const lenses = read('src/app/[locale]/contact-lenses/page.tsx');
const accessories = read('src/app/[locale]/accessories/page.tsx');
const header = read('src/components/layout/site-header.tsx');
const navCss = read('src/app/globals.css');
const brandsPage = read('src/app/[locale]/brands/page.tsx');
const pageIntro = read('src/components/storefront/page-intro.tsx');
const sitemap = read('src/app/sitemap.ts');
const config = read('next.config.ts');
const pkg = JSON.parse(read('package.json'));

test('all three product collections accept only the five supported page-size values', () => {
  for (const page of [eyewear, lenses, accessories]) {
    assert.match(page, /resolvedSearchParams\.limit/);
    assert.match(page, /showSinglePagePagination/);
    assert.match(page, /\[20, 50, 100, 150, 200\]\.includes\(requestedLimit\)/);
    assert.match(page, /pageSize=\{pageSize\}/);
  }
});

test('catalogue filter includes a custom select with all page-size choices', () => {
  assert.match(grid, /useRouter/);
  assert.match(grid, /تعداد نمایش/);
  assert.match(grid, /catalog-page-size-field/);
  assert.match(grid, /\[20, 50, 100, 150, 200\]/);
  assert.match(grid, /params\.set\('limit', value\)/);
  assert.match(grid, /params\.set\('page', '1'\)/);
  assert.match(grid, /router\.push\(/);
});

test('page-size selection is retained when navigating pagination links', () => {
  assert.match(grid, /new URLSearchParams\(paginationQuery\)/);
  for (const page of [eyewear, lenses, accessories]) {
    assert.match(page, /paginationParams\.toString\(\)/);
  }
});

test('brands collection uses a simple editorial intro with selected-brand copy', () => {
  assert.match(brandsPage, /PageIntro locale=\{locale\} kind="brands"/);
  assert.match(pageIntro, /امضای نام‌های ماندگار/);
  assert.match(pageIntro, /The signature of lasting names/);
  assert.doesNotMatch(brandsPage, /EyewearBoutiqueEntry|eyewear-entry/);
  assert.match(navCss, /\.brand-grid/);
});

test('Shop dropdown no longer exposes frame and lens feature shortcuts', () => {
  assert.doesNotMatch(header, /Shop by detail|Frame shape|Lens features|انتخاب براساس ویژگی|فرم فریم|ویژگی عدسی/);
  assert.match(header, /برندهای منتخب/);
  assert.match(header, /\/brands/);
});

test('desktop Shop dropdown opens and closes through React hover state and route changes', () => {
  assert.match(header, /onMouseEnter=\{\(\) => setShopOpen\(true\)\}/);
  assert.match(header, /onMouseLeave=\{\(\) => setShopOpen\(false\)\}/);
  assert.match(header, /onClick=\{closeShopMenu\}/);
  assert.match(header, /\[pathname\]/);
  assert.doesNotMatch(navCss, /\.nav-shop-wrap:hover\s+\.nav-mega-menu/);
  assert.match(navCss, /\.nav-mega-menu\.is-open/);
});


test('mobile Shop dropdown links have no text-width underlines and the finder CTA is separated from Journal', () => {
  assert.match(navCss, /\.modern-nav \.nav-finder\s*\{[^}]*margin-block-start:\s*9px;[^}]*border-bottom:\s*0 !important;/s);
  assert.match(navCss, /\.modern-nav \.nav-mega-menu a::after\s*\{\s*display:\s*none !important;/);
  assert.match(navCss, /\.modern-nav \.mega-menu-column a\s*\{[^}]*border:\s*0 !important;/s);
});

test('Explore page is removed, hidden from sitemap and legacy routes redirect to eyewear', () => {
  assert.equal(fs.existsSync('src/app/[locale]/explore/page.tsx'), false);
  assert.doesNotMatch(sitemap, /'\/explore'/);
  assert.match(config, /source: '\/fa\/explore', destination: '\/fa\/eyewear'/);
  assert.match(config, /source: '\/en\/explore', destination: '\/en\/eyewear'/);
  for (const file of [
    'src/components/storefront/hero.tsx',
    'src/components/storefront/sections.tsx',
    'src/components/storefront/modern-home.tsx',
    'src/components/storefront/cart-view.tsx',
    'src/components/features/face-finder.tsx',
    'src/components/layout/site-header.tsx',
    'src/components/layout/site-footer.tsx',
    'src/app/[locale]/product/[slug]/page.tsx',
  ]) {
    assert.doesNotMatch(read(file), /\/explore(?:[?`'"/]|$)/, `${file} should not link to Explore`);
  }
});

test('new regression suite is included in the project check command', () => {
  assert.equal(pkg.version, '4.6.71');
  assert.match(pkg.scripts.check, /tests\/\*\.test\.mjs/);
});
