import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { localizeColor, localizeFaceShape, localizeFrameShape, localizeLensFeature, localizeSpecValue } from '../src/lib/product-localization.ts';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

const grid = await read('../src/components/storefront/product-grid.tsx');
const select = await read('../src/components/ui/custom-select.tsx');
const css = await read('../src/app/globals.css');
const eyewear = await read('../src/app/[locale]/eyewear/page.tsx');
const eyewearEntry = await read('../src/components/storefront/eyewear-boutique-entry.tsx');
const card = await read('../src/components/storefront/product-card.tsx');
const detail = await read('../src/app/[locale]/product/[slug]/page.tsx');
const header = await read('../src/components/layout/site-header.tsx');

 test('the application has no native select elements left in source', async () => {
  const { readdir } = await import('node:fs/promises');
  const { join } = await import('node:path');
  async function walk(directory) {
    const entries = await readdir(directory, { withFileTypes: true });
    const files = [];
    for (const entry of entries) {
      const full = join(directory, entry.name);
      if (entry.isDirectory()) files.push(...await walk(full));
      else if (/\.(tsx|jsx|ts|js)$/.test(entry.name)) files.push(full);
    }
    return files;
  }
  const files = await walk(new URL('../src', import.meta.url).pathname);
  const nativeSelects = [];
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    if (/<select\b|<\/select>/i.test(source)) nativeSelects.push(file);
  }
  assert.deepEqual(nativeSelects, []);
});

test('custom select uses an accessible custom listbox rendered through a portal', () => {
  assert.match(select, /role="combobox"/);
  assert.match(select, /role="listbox"/);
  assert.match(select, /role="option"/);
  assert.match(select, /createPortal\(/);
  assert.match(select, /ArrowDown/);
  assert.match(select, /Escape/);
});

test('catalog filters sit above search in one compact panel', () => {
  assert.ok(grid.indexOf('catalog-filter-grid') < grid.indexOf('explore-toolbar'));
  assert.match(grid, /catalog-control-panel/);
  assert.match(grid, /catalog-layout/);
  assert.match(css, /\.catalog-layout\s*\{\s*display:\s*block/);
  assert.match(css, /\.catalog-filter-grid\s*\{\s*display:\s*grid/);
});

test('audience filter contains only all, women and men', () => {
  const start = grid.indexOf('const audienceOptions');
  const end = grid.indexOf('const sortOptions', start);
  const audienceBlock = grid.slice(start, end);
  assert.match(audienceBlock, /value:\s*'women'/);
  assert.match(audienceBlock, /value:\s*'men'/);
  assert.doesNotMatch(audienceBlock, /unisex/i);
});

test('maximum price select is replaced by a dual range slider', () => {
  assert.match(grid, /type="range"/);
  assert.match(grid, /کمترین قیمت/);
  assert.match(grid, /بیشترین قیمت/);
  assert.doesNotMatch(grid, /حداکثر قیمت \(تومان\)/);
  assert.doesNotMatch(grid, /Maximum price \(/);
});

test('frame shapes, lens colours and lens features are localized in Persian', () => {
  assert.equal(localizeFrameShape('Aviator', 'fa'), 'خلبانی');
  assert.equal(localizeFrameShape('Cat-eye', 'fa'), 'گربه‌ای');
  assert.equal(localizeFrameShape('Rounded rectangle', 'fa'), 'مستطیلی با گوشه‌های گرد');
  assert.equal(localizeColor('Smoke', 'fa'), 'دودی');
  assert.equal(localizeColor('Gold/Smoke', 'fa'), 'طلایی / دودی');
  assert.equal(localizeColor('Hazel', 'fa'), 'عسلی');
  assert.equal(localizeLensFeature('Polarized', 'fa'), 'پلاریزه');
  assert.equal(localizeSpecValue('lensFeatures', ['Polarized', 'UV400'], 'fa'), 'پلاریزه، محافظت UV400');
});

test('English labels preserve their canonical catalogue names', () => {
  assert.equal(localizeFrameShape('Aviator', 'en'), 'Aviator');
  assert.equal(localizeColor('Smoke', 'en'), 'Smoke');
  assert.equal(localizeLensFeature('Polarized', 'en'), 'Polarized');
});

test('product cards and product details render localized frame and lens labels', () => {
  assert.match(card, /localizeFrameShape\(product\.frameShape, locale\)/);
  assert.match(card, /localizeColor\(color, locale\)/);
  assert.match(detail, /localizeFrameShape\(String\(value\), locale\)/);
  assert.match(detail, /localizeColor\(color, locale\)/);
  assert.match(detail, /localizeSpecValue\(key, value, locale\)/);
});

test('eyewear page uses a pinned double-door boutique entrance without photo or CTA buttons', () => {
  assert.match(eyewear, /EyewearBoutiqueEntry/);
  assert.match(eyewearEntry, /eyewear-entry-door-left/);
  assert.match(eyewearEntry, /eyewear-entry-door-right/);
  assert.match(eyewearEntry, /هر نگاه، روایت تازه‌ای از توست/);
  assert.match(eyewearEntry, /از میان فرم‌ها، رنگ‌ها و جزئیاتی عبور کن/);
  assert.match(eyewearEntry, /Every glance tells a story that is yours/);
  assert.match(eyewearEntry, /Move through the shapes, colours and details/);
  assert.match(eyewearEntry, /برای دیدن محصولات، اسکرول کن/);
  assert.match(eyewearEntry, /SCROLL TO EXPLORE THE COLLECTION/);
  assert.match(eyewearEntry, /eyewear-entry-interior-message/);
  assert.match(eyewearEntry, /--entry-progress/);
  assert.doesNotMatch(eyewear, /nooreva-model\.webp|<Image\b|<Link\b/);
  assert.doesNotMatch(eyewearEntry, /<button\b|next\/link|eyewear-entry-content/);
  assert.match(css, /\.eyewear-entry\s*\{[^}]*height:\s*calc\(var\(--entry-stage-height\) \+ var\(--entry-open-distance\)\)/s);
  assert.match(css, /\.eyewear-entry-stage\s*\{[^}]*position:\s*sticky/);
  assert.match(css, /eyewear-entry-door-left[^}]*translate3d/);
  assert.match(css, /eyewear-entry-door-right[^}]*translate3d/);
});

test('navbar frame finder CTA has horizontal breathing room', () => {
  const cssRule = css.match(/\.main-nav \.nav-finder\s*\{[^}]*\}/g) ?? [];
  assert.ok(cssRule.some((rule) => /padding:\s*10px\s+20px/.test(rule)));
  assert.match(header, /className="nav-finder"/);
});


test('product cards include compact stock-aware quantity and add-to-cart controls', () => {
  assert.match(card, /addToCart/);
  assert.match(card, /product-card-quantity/);
  assert.match(card, /product-card-add/);
  assert.match(card, /remainingStock/);
  assert.match(card, /Math\.min\(quantity, remainingStock\)/);
  assert.match(card, /Out of stock/);
});

test('discounted products show a localized discount badge and old price', () => {
  assert.match(card, /product-discount-badge/);
  assert.match(card, /discountPercent/);
  assert.match(card, /compareAtPrice/);
  assert.match(card, /٪ تخفیف/);
  assert.match(card, /% OFF/);
});

test('catalog sorting includes highest and lowest discount in both languages', () => {
  assert.match(grid, /discount-desc/);
  assert.match(grid, /discount-asc/);
  assert.match(grid, /بیشترین تخفیف/);
  assert.match(grid, /کمترین تخفیف/);
  assert.match(grid, /Biggest discount/);
  assert.match(grid, /Smallest discount/);
  assert.match(grid, /discountRate\(b\) - discountRate\(a\)/);
  assert.match(grid, /discountRate\(a\) - discountRate\(b\)/);
});

test('demo catalogue has multiple products with real compare-at prices', async () => {
  const data = await read('../src/data/mock/products.ts');
  assert.ok((data.match(/compareAtPrice:/g) ?? []).length >= 3);
});
