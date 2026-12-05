import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const page = read('src/app/[locale]/eyewear/page.tsx');
const grid = read('src/components/storefront/product-grid.tsx');
const card = read('src/components/storefront/product-card.tsx');
const types = read('src/types/index.ts');
const products = read('src/data/mock/products.ts');
const css = read('src/app/globals.css');

test('eyewear page enables scroll-triggered reveal and pagination', () => {
  assert.match(page, /animateOnScroll\s+paginate\s+showSinglePagePagination\s+pageSize=\{pageSize\}/);
});

test('eyewear product cards replay their reveal with IntersectionObserver', () => {
  assert.match(grid, /new IntersectionObserver/);
  assert.match(grid, /setIsGridRevealed\(Boolean\(entry\?\.isIntersecting\)\)/);
  assert.match(grid, /eyewear-product-grid.*is-revealed/s);
});

test('eyewear product cards use layered perspective and a staggered 3D keyframe', () => {
  assert.match(css, /\.eyewear-product-grid\s*\{[^}]*perspective:\s*1650px/s);
  assert.match(css, /@keyframes nooreva-eyewear-card-reveal/);
  assert.match(css, /rotateX\(13deg\).*rotateY\(var\(--eyewear-angle\)\)/s);
});

test('product swatches cannot shrink into ovals', () => {
  assert.match(css, /\.swatches i\s*\{[^}]*flex:\s*0 0 14px/s);
  assert.match(css, /\.swatches i\s*\{[^}]*aspect-ratio:\s*1\s*\/\s*1/s);
  assert.match(css, /\.swatches i\s*\{[^}]*border-radius:\s*50%/s);
});

test('fast-shipping is optional product data and is localized on cards', () => {
  assert.match(types, /fastShipping\?: boolean/);
  assert.match(card, /product\.fastShipping[\s\S]*?fa \? 'ارسال سریع' : 'Fast shipping'/);
  for (const id of ['p-001', 'p-003', 'p-008']) {
    const start = products.indexOf(`id: '${id}'`);
    const nextEnd = products.indexOf('\n  },', start);
    const end = nextEnd < 0 ? products.length : nextEnd;
    assert.ok(start >= 0 && end > start, `missing product record ${id}`);
    assert.match(products.slice(start, end), /fastShipping:\s*true/, `${id} should have fast shipping`);
  }
});

test('discount and fast-shipping badges have readable desktop and mobile sizing', () => {
  assert.match(css, /\.product-discount-badge\s*\{[^}]*font-size:\s*10px/s);
  assert.match(css, /\.product-fast-shipping-badge\s*\{[^}]*font-size:\s*9px/s);
  assert.match(css, /\.product-fast-shipping-badge\s*\{[^}]*font-size:\s*8px/s);
});

test('pagination supports previous, next, numbered pages and accessible current page', () => {
  assert.match(grid, /className="catalog-pagination"/);
  assert.match(grid, /Previous page/);
  assert.match(grid, /Next page/);
  assert.match(grid, /aria-current=\{safePage === page \? 'page' : undefined\}/);
  assert.match(grid, /visible\.slice\(\(safePage - 1\) \* pageSize, safePage \* pageSize\)/);
});

test('pagination is localized and styled for light and dark NOORÉVA themes', () => {
  assert.match(grid, /fa \? 'صفحه‌بندی محصولات' : 'Product pagination'/);
  assert.match(css, /\.catalog-pagination\s*\{/);
  assert.match(css, /\.dark \.catalog-pagination/);
  assert.match(css, /html\[dir="rtl"\] \.eyewear-product-entry/);
});
