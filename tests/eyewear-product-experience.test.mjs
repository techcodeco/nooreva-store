import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read = (file) => fs.readFileSync(file,'utf8');
const page = read('src/app/[locale]/eyewear/page.tsx');
const grid = read('src/components/storefront/product-grid.tsx');
const card = read('src/components/storefront/product-card.tsx');
const css = read('src/app/globals.css');

test('eyewear catalogue keeps pagination and uses native CSS reveal without observers', () => {
  assert.match(page, /animateOnScroll\s+paginate\s+showSinglePagePagination\s+pageSize=\{pageSize\}/);
  assert.match(grid, /eyewear-product-grid/);
  assert.doesNotMatch(grid, /IntersectionObserver|isGridRevealed|setIsGridRevealed/);
  assert.match(css, /\.eyewear-product-entry\s*\{[^}]*opacity: 1/);
  assert.match(css, /\.eyewear-product-entry,[\s\S]*?animation-timeline: view\(block\)/);
});

test('product swatches use semantic spans with valid accessible image roles', () => {
  assert.match(card, /className="swatches" aria-label/);
  assert.match(card, /className="swatch-dot"[\s\S]*?role="img" aria-label/);
  assert.doesNotMatch(card, /<i[^>]*aria-label/);
  assert.match(css, /\.swatches \.swatch-dot\s*\{/);
});
