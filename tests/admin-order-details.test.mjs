import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const [pkg, route, list, detail, records, storage, css, changelog] = await Promise.all([
  read('../package.json').then(JSON.parse),
  read('../src/app/[locale]/admin/orders/[id]/page.tsx'),
  read('../src/components/admin/admin-data-pages.tsx'),
  read('../src/components/admin/order-details-admin.tsx'),
  read('../src/data/mock/admin-orders.ts'),
  read('../src/lib/admin-orders.ts'),
  read('../src/app/globals.css'),
  read('../CHANGELOG.md')
]);

test('admin orders expose a dedicated details route from both order id and manage action', () => {
  assert.match(route, /getOrderDetail\(id\)/);
  assert.match(route, /OrderDetailsAdmin/);
  assert.match(route, /notFound\(\)/);
  assert.match(list, /admin\/orders\/\$\{order\.id\}/);
  assert.match(list, /مشاهده و مدیریت|View & manage/);
});

test('order list shows current status as information and no longer relies on inline status editing', () => {
  const ordersBlock = list.slice(list.indexOf('export function OrdersAdmin'), list.indexOf('type UserRow'));
  assert.match(ordersBlock, /admin-order-status-pill/);
  assert.match(ordersBlock, /readAdminOrderOverrides/);
  assert.doesNotMatch(ordersBlock, /className="admin-status-select"/);
  assert.match(ordersBlock, /<AdminPagination/);
});

test('each demo order contains buyer, recipient, contact, shipping, payment and line-item details', () => {
  assert.match(records, /buyer: \{ name:/);
  assert.match(records, /recipient: \{ name:/);
  assert.match(records, /postalCode:/);
  assert.match(records, /trackingCode:/);
  assert.match(records, /payment: \{/);
  assert.match(records, /items: \[/);
  assert.match(records, /timeline: timeline/);
  assert.match(records, /export const mockOrderDetails/);
  assert.match(records, /NR-2048/);
  assert.match(records, /NR-2043/);
});

test('order status is staged and saved only with the explicit save action', () => {
  assert.match(detail, /CustomSelect/);
  assert.match(detail, /const updateStatus =/);
  assert.match(detail, /setDraftStatus\(nextStatus as Order\['status'\]\)/);
  assert.doesNotMatch(detail.slice(detail.indexOf('const updateStatus ='), detail.indexOf('const commitStatus =')), /writeAdminOrderOverride|setTimeline/);
  assert.match(detail, /const saveStatusDraft =/);
  assert.match(detail, /onClick=\{saveStatusDraft\}/);
  assert.match(detail, /admin-order-select-row[\s\S]*?admin-order-status-actions/);
  assert.match(detail, /onClick=\{saveStatusDraft\}/);
  assert.match(detail, /showSaveConfirmation/);
  assert.match(detail, /Confirm this order status update/);
  assert.doesNotMatch(detail, /admin-order-save-card/);
  assert.match(detail, /writeAdminOrderOverride\(order\.id, \{ status: nextStatus, timeline: nextTimeline \}\)/);
  assert.match(detail, /admin-order-timeline/);
});

test('cancelling an order requires a second confirmation and preserves the customer order record', async () => {
  assert.match(detail, /draftStatus === 'لغو شده'/);
  assert.match(detail, /showSaveConfirmation/);
  assert.match(detail, /role="alertdialog"/);
  assert.match(detail, /بله، تأیید و ذخیره کن/);
  assert.match(detail, /در حساب خریدار با وضعیت لغوشده باقی می‌ماند/);
  const account = await read('../src/components/storefront/account-dashboard.tsx');
  assert.match(account, /readAdminOrderOverrides/);
  assert.match(account, /ADMIN_ORDER_UPDATED_EVENT/);
  assert.match(account, /adminOrderOverrides\[order\.id\]\?\.status \?\? order\.status/);
  assert.match(account, /const cancelledOrders = accountOrders\.filter/);
});

test('order detail displays contact details, registration date, product links and visual variant swatches', async () => {
  for (const token of ['mailto:', 'tel:', 'order.buyer.email', 'order.buyer.phone', 'order.recipient.phone', 'order.shipping.address', 'order.shipping.postalCode', 'order.items.map', 'order.subtotal', 'order.discount', 'order.total', 'تاریخ و ساعت ثبت سفارش']) {
    assert.ok(detail.includes(token), `Missing order detail field: ${token}`);
  }
  assert.ok(detail.indexOf('order.buyer.phone') < detail.indexOf('order.buyer.email'), 'Buyer phone should appear before email.');
  assert.match(detail, /\/product\/\$\{item\.productSlug\}/);
  assert.match(detail, /admin-order-variant-swatches/);
  assert.match(records, /productSlug: 'solstice-cat-eye-03'/);
  assert.match(records, /variantSwatches: \['#171717'\]/);
  const [orderOnlyProducts, productRoute, publicProducts] = await Promise.all([
    read('../src/data/mock/order-only-products.ts'),
    read('../src/app/[locale]/product/[slug]/page.tsx'),
    read('../src/data/mock/products.ts')
  ]);
  assert.match(orderOnlyProducts, /slug: 'aria-optical-frame'/);
  assert.match(orderOnlyProducts, /slug: 'everyday-clear-lenses'/);
  assert.match(orderOnlyProducts, /slug: 'lens-cleaning-spray'/);
  assert.match(productRoute, /const routableProducts = \[\.\.\.mockProducts, \.\.\.orderOnlyProducts\]/);
  const slugs = [...records.matchAll(/productSlug: '([^']+)'/g)].map((match) => match[1]);
  for (const slug of slugs) {
    assert.ok(publicProducts.includes(`slug: '${slug}'`) || orderOnlyProducts.includes(`slug: '${slug}'`), `Missing product page for order item slug: ${slug}`);
  }
});

test('admin can add persistent internal notes to each order', () => {
  assert.match(detail, /const addNote =/);
  assert.match(detail, /admin-order-note-form/);
  assert.match(detail, /writeAdminOrderOverride\(order\.id, \{ notes: nextNotes \}\)/);
  assert.match(detail, /admin-order-notes-list/);
  assert.match(storage, /localStorage\.getItem\(ADMIN_ORDER_STORAGE_KEY\)/);
  assert.match(storage, /localStorage\.setItem\(ADMIN_ORDER_STORAGE_KEY/);
  assert.match(storage, /ADMIN_ORDER_UPDATED_EVENT/);
});

test('order details reflow to one column and keep line-item table scroll contained on mobile', () => {
  assert.match(css, /\.admin-order-lines-table \{[^}]*border:1px solid var\(--line\)/s);
  assert.match(css, /\.responsive-table \{[^}]*overflow:auto/s);
  assert.match(css, /@media \(max-width: 700px\)[\s\S]*?\.admin-order-contact-grid,\.admin-order-bottom-grid \{ grid-template-columns:1fr; \}/);
  assert.match(css, /@media \(max-width: 420px\)/);
  assert.match(css, /\.admin-order-address-meta \{ grid-template-columns:1fr; \}/);
  assert.match(css, /\.admin-order-select-row \{ display:grid;grid-template-columns:minmax\(0,1fr\) auto/);
  assert.match(css, /\.admin-order-save-confirm \{ grid-column:1 \/ -1;display:grid/);
  assert.match(css, /\.admin-order-variant-swatches i \{ display:block;width:17px;height:17px/);
});

test('release metadata records the order management experience', () => {
  assert.equal(pkg.version, '4.6.71');
  assert.match(changelog, /^## 4\.6\.64/m);
});
