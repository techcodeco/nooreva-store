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


test('single product pages share the selected variant with the gallery and render product badges', () => {
  const experience = read('src/components/storefront/product-detail-experience.tsx');
  const gallery = read('src/components/storefront/product-gallery.tsx');
  const page = read('src/app/[locale]/product/[slug]/page.tsx');
  assert.match(page, /<ProductDetailExperience product=\{product\} locale=\{locale\}\/>/);
  assert.match(experience, /const activeImages = Array\.from\(new Set\(\[\.\.\.\(activeVariant\?\.images \?\? \[\]\), \.\.\.product\.images\]\)\)/);
  assert.match(experience, /onVariantChange=\{setVariantId\}/);
  assert.match(experience, /product-detail-badges/);
  assert.match(experience, /product-discount-badge/);
  assert.match(experience, /product-fast-shipping-badge/);
});

test('single product actions hide compare and only offer virtual try-on for eyewear', () => {
  const actions = read('src/components/storefront/product-detail-actions.tsx');
  assert.doesNotMatch(actions, /toggleComparison|compare-line|GitCompareArrows/);
  assert.match(actions, /product\.category === 'eyewear' && <button className=\{`button button-tryon/);
  assert.match(actions, /icon-action--favorite/);
  assert.match(actions, /Heart size=\{29\}/);
});

test('product gallery fills a smaller rounded frame and keeps accessible lightbox zoom controls', () => {
  const gallery = read('src/components/storefront/product-gallery.tsx');
  const css = read('src/app/globals.css');
  assert.match(gallery, /gallery-lightbox-zoom-controls/);
  assert.match(gallery, /setZoomScale\(\(current\) => Math\.min\(3/);
  assert.match(gallery, /onWheel=/);
  assert.match(css, /\.product-gallery-main \.gallery-zoom-trigger img \{ object-fit: cover; padding: 0;/);
  assert.match(css, /\.product-gallery-main \{ height: 438px/);
  assert.match(css, /\.product-gallery-main \.gallery-arrow \{ z-index: 5;/);
  assert.match(css, /\.product-detail-badges \{ position: static;/);
  assert.match(css, /\.icon-action--favorite svg \{ width: 34px; height: 34px;/);
  assert.match(css, /\.product-specs \{ display: grid; grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.product-specs \{ grid-template-columns: 1fr;/);
});

test('virtual try-on tuning updates renderer immediately without leaving the live canvas', () => {
  const runtime = read('src/features/virtual-try-on/try-on-runtime.tsx');
  assert.match(runtime, /const updateTuning = \(key: 'fitScale' \| 'verticalOffset' \| 'bridgeDepth', value: number\)/);
  assert.match(runtime, /rendererRef\.current\?\.update\(lastLandmarksRef\.current, lastYawRef\.current\)/);
  assert.match(runtime, /updateTuning\('fitScale', Number\(event\.target\.value\)\)/);
  assert.match(runtime, /updateTuning\('verticalOffset', Number\(event\.target\.value\)\)/);
  assert.match(runtime, /updateTuning\('bridgeDepth', Number\(event\.target\.value\)\)/);
});

test('virtual try-on modal remains above gallery controls and keeps the mobile canvas and settings together', () => {
  const css = read('src/app/globals.css');
  const modal = read('src/features/virtual-try-on/try-on-modal.tsx');
  assert.match(modal, /createPortal\(/);
  assert.match(modal, /document\.body/);
  assert.match(css, /\.tryon-modal-backdrop \{ position: fixed; inset: 76px 0 0; z-index: 2000;/);
  assert.match(css, /\.tryon-modal-card \{ position: relative; z-index: 1;/);
  assert.match(css, /\.tryon-runtime \{ flex: 1 1 auto; min-height: 0; min-width: 0; grid-template-columns:/);
  assert.match(css, /\.tryon-modal-backdrop \{ inset: 70px 0 0; height: calc\(100dvh - 70px\);/);
  assert.match(css, /\.tryon-camera-stage \{ flex: none; width: 100%; height: auto; min-height: 0; max-height: 40dvh; aspect-ratio: 4 \/ 3;/);
});


test('accessory colour variants have distinct local product photos when the catalogue defines separate colours', () => {
  const products = read('src/data/mock/products.ts');
  const assetMap = read('public/images/ASSET-MAP.md');
  assert.match(products, /id: 'v-006-black'[\s\S]*?images: \['\/images\/products\/nooreva-case-black\.svg'\]/);
  assert.match(assetMap, /products\/nooreva-case-black\.svg/);
  assert.ok(fs.existsSync(path.join(root, 'public/images/products/nooreva-case-black.svg')));
});

test('Solstice detail gallery contains multiple distinct local editorial and detail images', () => {
  const products = read('src/data/mock/products.ts');
  const start = products.indexOf("id: 'p-003'");
  const end = products.indexOf('\n  },', start);
  const item = products.slice(start, end);
  const assets = ['products/nooreva-black-cat-eye.webp', 'products/nooreva-studio.webp', 'archive-assets/black-sunglasses-reference.jpg', 'archive-assets/black-sunglasses-cutout-reference.webp'];
  for (const asset of assets) {
    assert.ok(item.includes(asset.split('/').at(-1)), `missing ${asset}`);
    assert.ok(fs.existsSync(path.join(root, 'public/images', asset)), `missing local file ${asset}`);
  }
});
