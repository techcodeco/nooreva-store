import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const read = (file) => readFileSync(join(process.cwd(), file), 'utf8');

test('cart uses a minimal dashboard-style heading and compact per-line quantity controls', () => {
  const cart = read('src/components/storefront/cart-view.tsx');
  assert.match(cart, /dashboard-page-heading cart-page-heading/);
  assert.doesNotMatch(cart, /page-hero/);
  assert.match(cart, /cart-quantity-control/);
  assert.match(cart, /cart-line-price/);
  assert.match(cart, /totalUnits/);
  assert.match(cart, /removeFromCart/);
  const css = read('src/app/globals.css');
  assert.match(css, /cart-quantity-control \{ width:104px; height:34px;/);
  assert.match(css, /cart-line \{ display:grid; grid-template-columns:116px minmax\(0,1fr\) 34px;/);
});

test('product cards and detail pages surface the quantity already in the cart', () => {
  const card = read('src/components/storefront/product-card.tsx');
  const detail = read('src/components/storefront/product-detail-actions.tsx');
  assert.match(card, /product-in-cart-note/);
  assert.match(card, /quantityInCart/);
  assert.match(card, /\/\$\{locale\}\/cart/);
  assert.match(detail, /product-detail-in-cart/);
  assert.match(detail, /quantityInCart/);
});

test('checkout loads saved addresses and selects the preferred default address', () => {
  const checkout = read('src/components/storefront/checkout-view.tsx');
  assert.match(checkout, /nooreva\.dashboard\.addresses\.v1/);
  assert.match(checkout, /find\(\(address\) => address\.isDefault\)/);
  assert.match(checkout, /nooreva\.dashboard\.profile\.v1/);
  assert.match(checkout, /recipientName/);
  assert.match(checkout, /recipientPhone/);
  assert.match(checkout, /selectedAddressId/);
  assert.match(checkout, /NEW_ADDRESS/);
});

test('checkout only shows manual location fields for a new address', () => {
  const checkout = read('src/components/storefront/checkout-view.tsx');
  assert.match(checkout, /selectedAddress \? <div className="checkout-selected-address/);
  assert.match(checkout, /: <div className="checkout-manual-address/);
  for (const field of ['manualProvince', 'manualCity', 'manualAddress', 'manualPostalCode']) assert.ok(checkout.includes(field));
  assert.match(checkout, /postalCode/);
  assert.match(checkout, /coordinates/);
});

test('discount precedes payment and demo order is blocked until delivery information is complete', () => {
  const checkout = read('src/components/storefront/checkout-view.tsx');
  assert.ok(checkout.indexOf('checkout-discount-card') < checkout.indexOf('checkout-payment-card'));
  assert.match(checkout, /const shippingValid = Boolean\(/);
  assert.match(checkout, /disabled=\{!lines\.length \|\| !shippingValid\}/);
  assert.match(checkout, /checkout-page-heading/);
  assert.doesNotMatch(checkout, /page-hero/);
});

test('release version and notes match 4.6.26', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.version, '4.6.26');
  assert.match(read('CHANGELOG.md'), /## 4\.6\.26/);
});
