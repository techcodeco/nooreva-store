import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { localizeColor, localizeFaceShape, localizeFrameShape, localizeLensFeature, localizeSpecValue } from '../src/lib/product-localization.ts';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

const grid = await read('../src/components/storefront/product-grid.tsx');
const select = await read('../src/components/ui/custom-select.tsx');
const css = await read('../src/app/globals.css');
const eyewear = await read('../src/app/[locale]/eyewear/page.tsx');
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

test('eyewear hero uses a full desktop editorial split with a local visual', () => {
  assert.match(eyewear, /eyewear-hero/);
  assert.match(eyewear, /nooreva-model\.webp/);
  assert.match(css, /\.eyewear-hero\s*\{[^}]*grid-template-columns:\s*minmax\(0,1\.02fr\) minmax\(390px,\.98fr\)/s);
  assert.match(css, /\.eyewear-hero-visual\s*\{[^}]*min-height:\s*480px/s);
});

test('navbar frame finder CTA has horizontal breathing room', () => {
  const cssRule = css.match(/\.main-nav \.nav-finder\s*\{[^}]*\}/g) ?? [];
  assert.ok(cssRule.some((rule) => /padding:\s*10px\s+20px/.test(rule)));
  assert.match(header, /className="nav-finder"/);
});
