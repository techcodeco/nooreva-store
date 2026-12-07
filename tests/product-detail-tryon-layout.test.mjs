import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (file) => fs.readFileSync(file, 'utf8');

test('add-to-cart action is compact and aligned with the circular wishlist action', () => {
  const css = read('src/app/globals.css');
  assert.match(css, /\.product-detail-actions \.purchase-actions > \.button-dark\s*\{[^}]*height:\s*42px;[^}]*min-height:\s*42px/s);
  assert.match(css, /\.product-detail-actions \.purchase-actions > \.icon-action--favorite\s*\{[^}]*width:\s*42px;[^}]*height:\s*42px/s);
  assert.match(css, /\.product-detail-actions \.purchase-actions > \.icon-action--favorite svg\s*\{[^}]*width:\s*28px;[^}]*height:\s*28px/s);
});

test('Virtual Try-On frame color label stays beside its swatches on compact screens', () => {
  const modal = read('src/features/virtual-try-on/try-on-modal.tsx');
  const css = read('src/app/globals.css');
  assert.match(modal, /'رنگ عینک' : 'Frame color'/);
  assert.match(css, /\.tryon-variant-strip\s*\{[^}]*flex-direction:\s*row/);
  assert.match(css, /\.tryon-variant-strip > span\s*\{[^}]*white-space:\s*nowrap/);
  assert.match(css, /\.tryon-variant-strip > div\s*\{[^}]*flex-wrap:\s*wrap/);
  assert.match(css, /@media \(max-width: 760px\)\s*\{[\s\S]*?\.tryon-variant-strip \{ flex-direction: row/);
});

test('Virtual Try-On backdrop is below the header in geometry and stacking order', () => {
  const css = read('src/app/globals.css');
  const header = read('src/components/layout/site-header.tsx');
  assert.match(header, /new ResizeObserver/);
  assert.match(header, /--noreva-sticky-header-bottom/);
  assert.match(header, /addEventListener\('scroll', syncViewportOffset/);
  assert.doesNotMatch(header, /getBoundingClientRect\(\)/);
  assert.match(css, /\.dialog-backdrop\.tryon-modal-backdrop \{[\s\S]*?inset: var\(--noreva-sticky-header-bottom, 103px\) 0 0;[\s\S]*?z-index: 49/s);
  assert.match(css, /\.site-header \{[^}]*z-index:50/);
  assert.match(css, /noreva-tryon-open \.viewport-glass-halo/);
});

test('release metadata stays synchronized after the performance update', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.version, '4.6.60');
  assert.match(read('CHANGELOG.md'), /## 4\.6\.36 — Compact purchase actions and header-safe Virtual Try-On/);
  assert.match(read('RELEASE-NOTES-4.6.36-FA.md'), /۴۲ پیکسل/);
});
