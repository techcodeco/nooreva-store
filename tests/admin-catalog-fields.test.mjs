import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const [pages, editor, registry, types] = await Promise.all([
  read('../src/components/admin/admin-data-pages.tsx'),
  read('../src/components/admin/product-editor.tsx'),
  read('../src/lib/admin-categories.ts'),
  read('../src/types/index.ts'),
]);

test('brand editor includes both a name and a short description', () => {
  assert.match(pages, /Brand name/);
  assert.match(pages, /Short brand description/);
  assert.match(pages, /نام برند/);
  assert.match(pages, /توضیح کوتاه برند/);
});

test('category management requires bilingual labels and a lowercase English code with automatic type inference', () => {
  for (const token of ['نام دسته‌بندی (فارسی)', 'Category name (English)', 'کد انگلیسی دسته‌بندی', 'inferProductCategoryType(code)', '^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$', 'ADMIN_CATEGORIES_UPDATED_EVENT']) {
    assert.ok(pages.includes(token) || registry.includes(token), `Missing category editor requirement: ${token}`);
  }
  assert.doesNotMatch(pages, /نوع دسته‌بندی.*CustomSelect|Category type.*CustomSelect/);
  assert.match(pages, /type: inferProductCategoryType\(code\)/);
  assert.doesNotMatch(pages, /const \[categoryType, setCategoryType\]/);
  assert.match(registry, /contact\(\?:s\|-/);
  assert.match(registry, /localStorage\.setItem\(ADMIN_CATEGORIES_STORAGE_KEY/);
  assert.match(registry, /writeAdminCategories/);
});

test('new category codes flow into product.category while category type drives product-specific fields', () => {
  assert.match(editor, /categoryOptions = categories\.map/);
  assert.match(editor, /category,\s+categoryType,/);
  assert.match(editor, /categoryType === 'eyewear'/);
  assert.match(editor, /readAdminCategories\(\)/);
  assert.match(types, /category: ProductCategory/);
  assert.match(types, /categoryType\?: ProductCategoryType/);
});

test('customer table displays lifetime purchases and wallet balance', () => {
  assert.match(pages, /مجموع خرید/);
  assert.match(pages, /موجودی کیف پول/);
  assert.match(pages, /Wallet balance/);
  assert.match(pages, /'U-1001'.*'۱۲,۴۰۰,۰۰۰'.*'۱,۲۵۰,۰۰۰'/);
});
