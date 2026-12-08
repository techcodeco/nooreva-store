import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const read = (file) => readFileSync(join(process.cwd(), file), 'utf8');
const pkg = JSON.parse(read('package.json'));

test('account route is retained as a redirect to the localized dashboard route', () => {
  const legacy = read('src/app/[locale]/account/page.tsx');
  const dashboard = read('src/app/[locale]/dashboard/page.tsx');
  assert.match(legacy, /redirect\(`\/\$\{locale\}\/dashboard`\)/);
  assert.match(dashboard, /AccountDashboard/);
  assert.match(dashboard, /داشبورد من/);
  assert.doesNotMatch(dashboard, /EyewearBoutiqueEntry/);
  assert.doesNotMatch(dashboard, /category="dashboard"/);
  assert.match(read('src/components/storefront/account-dashboard.tsx'), /dashboard-page-heading/);
});

test('header and footer account destinations use dashboard, including wishlist deep link', () => {
  const header = read('src/components/layout/site-header.tsx');
  const footer = read('src/components/layout/site-footer.tsx');
  assert.match(header, /\/dashboard#wishlist/);
  assert.match(header, /\/dashboard`/);
  assert.match(footer, /\/dashboard`/);
});

test('dashboard contains sidebar identity, adjacent wallet and the main account sections', () => {
  const dashboard = read('src/components/storefront/account-dashboard.tsx');
  for (const token of ['dashboard-identity-card', 'dashboard-wallet-card', 'dashboard-nav-list', "'orders'", "'later'", "'wishlist'", "'addresses'", "'profile'"]) {
    assert.ok(dashboard.includes(token), `Expected dashboard token: ${token}`);
  }
  assert.match(dashboard, /firstName/);
  assert.match(dashboard, /lastName/);
  assert.match(dashboard, /email/);
  assert.match(dashboard, /phone/);
  assert.match(dashboard, /مرجوع شده/);
  assert.match(read('src/data/mock/content.ts'), /status: 'مرجوع شده'/);
});

test('address book supports multiple addresses, postal codes and map coordinates', () => {
  const dashboard = read('src/components/storefront/account-dashboard.tsx');
  assert.match(dashboard, /type SavedAddress/);
  assert.match(dashboard, /postalCode/);
  assert.match(dashboard, /MapLocationPicker/);
  assert.match(dashboard, /navigator\.geolocation/);
  assert.match(dashboard, /basemaps\.cartocdn\.com\/rastertiles\/voyager/);
  assert.match(dashboard, /account-map-picker/);
  assert.match(dashboard, /account-map-drag-hint/);
  assert.match(dashboard, /© OpenStreetMap contributors · © CARTO/);
  const css = read('src/app/globals.css');
  assert.match(css, /dashboard-address-editor \.account-map-picker \{ margin-top:30px; padding-top:23px;/);
  assert.match(css, /account-map-canvas \{ position:relative; height:310px;[\s\S]*?border-radius:14px/);
  assert.match(css, /account-map-zoom \{[\s\S]*?backdrop-filter:blur\(12px\)/);
  assert.match(dashboard, /latitude|lat:/i);
  assert.match(dashboard, /longitude|lng:/i);
});

test('order status changes from admin are reflected in the customer order history', () => {
  const dashboard = read('src/components/storefront/account-dashboard.tsx');
  assert.match(dashboard, /readAdminOrderOverrides/);
  assert.match(dashboard, /ADMIN_ORDER_UPDATED_EVENT/);
  assert.match(dashboard, /const accountOrders = useMemo/);
  assert.match(dashboard, /adminOrderOverrides\[order\.id\]\?\.status \?\? order\.status/);
  assert.match(dashboard, /const cancelledOrders = accountOrders\.filter/);
});

test('dashboard private data is declared as browser demo data, not a live backend integration', () => {
  const dashboard = read('src/components/storefront/account-dashboard.tsx');
  assert.match(dashboard, /localStorage\.setItem\(ADDRESS_KEY/);
  assert.match(dashboard, /not sent to a server|به سرور ارسال نمی‌شود/);
  assert.match(read('src/app/robots.ts'), /'\/fa\/dashboard', '\/en\/dashboard'/);
});

test('release version and changelog are updated', () => {
  assert.equal(pkg.version, '4.6.71');
  assert.match(read('CHANGELOG.md'), /## 4\.6\.23/);
});
