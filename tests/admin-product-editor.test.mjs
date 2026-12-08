import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const [pkg, editor, table, types, css] = await Promise.all([
  read('../package.json').then(JSON.parse),
  read('../src/components/admin/product-editor.tsx'),
  read('../src/components/admin/products-table.tsx'),
  read('../src/types/index.ts'),
  read('../src/app/globals.css')
]);

test('product table renders a read-only price cell and shows compare-at price only when discounted', () => {
  assert.match(table, /admin-product-price/);
  assert.match(table, /formatToman\(product\.price, locale\)/);
  assert.match(table, /formatToman\(product\.compareAtPrice, locale\)/);
  assert.doesNotMatch(table, /inline-edit-input/);
  assert.doesNotMatch(table, /productPatched/);
});

test('product editor accepts base price and discount percentage, then derives the sale price', () => {
  assert.match(editor, /const \[basePrice, setBasePrice\]/);
  assert.match(editor, /const \[discountPercent, setDiscountPercent\]/);
  assert.match(editor, /Math\.round\(normalizedBasePrice \* \(100 - normalizedDiscount\) \/ 100\)/);
  assert.match(editor, /price: salePrice/);
  assert.match(editor, /compareAtPrice: normalizedDiscount > 0 \? normalizedBasePrice : undefined/);
  assert.match(editor, /Final sale price|قیمت نهایی پس از تخفیف/);
  assert.doesNotMatch(editor, /Compare-at price/);
});

test('price editor displays original, calculated sale and savings values live', () => {
  assert.match(editor, /product-pricing-summary/);
  assert.match(editor, /aria-live="polite"/);
  assert.match(editor, /pricing-savings/);
  assert.match(editor, /formatToman\(discountAmount, locale\)/);
});

test('eyewear-only fields do not leak into contact lens, accessory or lens-care forms', () => {
  assert.match(editor, /\{isEyewear && <div className="category-specific-fields eyewear-specific-fields"/);
  assert.match(editor, /\{isContactLens && <div className="category-specific-fields contact-lens-specific-fields"/);
  assert.match(editor, /\{\(isAccessory \|\| isLensCare\) && <div className="category-specific-fields general-product-specific-fields"/);
  assert.match(editor, /diameter/);
  assert.match(editor, /baseCurve/);
  assert.match(editor, /replacementPeriod/);
  assert.match(editor, /compatibleWith/);
  assert.match(editor, /packageContents/);
  assert.match(editor, /const enabledTryOn = isEyewear && tryOnEnabled/);
  assert.match(types, /category: ProductCategory/);
  assert.match(types, /accessoryType\?: AccessoryType/);
});

test('variant rows preserve editable SKU and inventory fields on small screens', () => {
  assert.match(editor, /variant-sku-field/);
  assert.match(editor, /variant-stock-field/);
  assert.match(css, /\.variant-sku-field \{ grid-column: 1 \/ 3; grid-row: 4; \}/);
  assert.match(css, /\.variant-stock-field \{ grid-column: 3 \/ 5; grid-row: 4; \}/);
  assert.doesNotMatch(css, /\.variant-editor-top input:nth-of-type\(4\) \{ display:\s*none/);
});

test('admin workspace has responsive rules down to 320px without clipping core content', () => {
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.admin-content \{ width: 100%; min-width: 0;/);
  assert.match(css, /@media \(max-width: 480px\)[\s\S]*?\.product-pricing-fields \{ grid-template-columns: minmax\(0, 1fr\); \}/);
  assert.match(css, /@media \(max-width: 350px\)[\s\S]*?\.admin-content \{ padding-inline: 8px; \}/);
  assert.match(css, /\.responsive-table \{ max-width: 100%; overflow-x: auto;/);
  assert.match(css, /\.product-preview-dialog \{ width: min\(860px, 94vw\); max-height: min\(90dvh, 900px\); overflow: auto;/);
});

test('release metadata is synchronized for admin product pricing and category-aware form', async () => {
  assert.equal(pkg.version, '4.6.65');
  assert.match(await read('../CHANGELOG.md'), /^## 4\.6\.59/m);
  assert.match(await read('../RELEASE-NOTES-4.6.59-FA.md'), /قیمت نهایی/);
  assert.match(await read('../RELEASE-NOTES-4.6.59-FA.md'), /واکنش‌گرایی/);
});
