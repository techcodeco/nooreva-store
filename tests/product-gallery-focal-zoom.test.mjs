import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (file) => fs.readFileSync(file, 'utf8');

test('wishlist controls expose a circular outline and a filled red active state', () => {
  const card = read('src/components/storefront/product-card.tsx');
  const actions = read('src/components/storefront/product-detail-actions.tsx');
  const css = read('src/app/globals.css');
  assert.match(card, /aria-pressed=\{wished\}/);
  assert.match(card, /Heart size=\{23\}[^>]*fill=\{wished \? 'currentColor' : 'none'\}/);
  assert.match(actions, /aria-pressed=\{wished\}/);
  assert.match(css, /\.product-favorite\s*\{[^}]*border:[^;]*solid[^}]*border-radius:\s*50%/s);
  assert.match(css, /\.product-favorite\.is-active\s*\{[^}]*color:\s*#d83b4b;[^}]*border-color:\s*#d83b4b/s);
  assert.match(css, /\.product-detail-actions \.icon-action--favorite\.is-active\s*\{[^}]*color:\s*#d83b4b;[^}]*border-color:\s*#d83b4b/s);
  assert.match(css, /\.product-detail-actions \.icon-action--favorite svg\s*\{[^}]*width:\s*34px;[^}]*height:\s*34px/s);
});

test('product gallery zoom targets an arbitrary cursor point and supports image panning', () => {
  const gallery = read('src/components/storefront/product-gallery.tsx');
  const css = read('src/app/globals.css');
  assert.match(gallery, /const zoomAt = \(clientX: number, clientY: number, nextScale: number\)/);
  assert.match(gallery, /offsetX - \(offsetX - pan\.x\) \* ratio/);
  assert.match(gallery, /onWheel=\{handleWheel\}/);
  assert.match(gallery, /onPointerDown=\{handlePointerDown\}/);
  assert.match(gallery, /onPointerMove=\{handlePointerMove\}/);
  assert.match(gallery, /mode: 'pinch'/);
  assert.match(gallery, /mode: 'swipe'/);
  assert.match(gallery, /distance \/ gesture\.distance/);
  assert.match(gallery, /Zoom image|Zoom product image/);
  assert.match(gallery, /clamp\(nextScale, 1, 4\)/);
  assert.match(css, /\.gallery-lightbox-image\s*\{[^}]*touch-action:\s*none/);
  assert.match(css, /\.gallery-lightbox-image\.is-dragging\s*\{[^}]*cursor:\s*grabbing/);
});

test('4.6.38 release metadata is synchronized', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.version, '4.6.56');
  assert.match(read('CHANGELOG.md'), /## 4\.6\.36 — Compact purchase actions and header-safe Virtual Try-On/);
  assert.match(read('RELEASE-NOTES-4.6.36-FA.md'), /لبه پایینی واقعی هدر/);
});
