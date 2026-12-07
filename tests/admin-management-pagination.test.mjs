import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const [pkg, shell, adminData, pagination, products, content, dashboard, css, adminRoute] = await Promise.all([
  read('../package.json').then(JSON.parse),
  read('../src/components/admin/admin-shell.tsx'),
  read('../src/components/admin/admin-data-pages.tsx'),
  read('../src/components/admin/admin-pagination.tsx'),
  read('../src/components/admin/products-table.tsx'),
  read('../src/components/admin/content-manager.tsx'),
  read('../src/components/admin/admin-dashboard.tsx'),
  read('../src/app/globals.css'),
  read('../src/app/[locale]/admin/admins/page.tsx')
]);

test('administrator management is routed and listed immediately above customers', () => {
  assert.match(adminRoute, /AdminsAdmin/);
  assert.ok(shell.indexOf("href: '\/admin\/admins'") < shell.indexOf("href: '\/admin\/users'"));
  assert.match(adminData, /export function AdminsAdmin/);
});

test('administrator demo can add, revoke and restore roles while protecting the owner and final active admin', () => {
  assert.match(adminData, /localStorage\.getItem\(ADMIN_STORAGE_KEY\)/);
  assert.match(adminData, /localStorage\.setItem\(ADMIN_STORAGE_KEY/);
  assert.match(adminData, /const addAdmin =/);
  assert.match(adminData, /setAdmins\(\(current\) => current\.map/);
  assert.match(adminData, /targetAdmin\.role === 'owner' \|\| activeCount <= 1/);
  assert.match(adminData, /Protected|محافظت‌شده/);
  assert.match(adminData, /به Backend و کنترل دسترسی سمت سرور لازم است/);
});

test('shared pagination is wired below every requested admin list or table', () => {
  for (const [name, source] of [
    ['orders and customers', adminData],
    ['brands and categories', adminData],
    ['reviews and discounts', adminData],
    ['administrators', adminData],
    ['products', products],
    ['articles and journal', content]
  ]) {
    assert.match(source, /<AdminPagination/, `${name} must use shared pagination`);
  }
  assert.match(pagination, /onPageChange/);
  assert.match(pagination, /aria-current/);
  assert.match(pagination, /totalItems/);
});

test('pagination renders a bounded page window and disabled boundary controls', () => {
  assert.match(pagination, /new Set<number>/);
  assert.match(pagination, /disabled=\{currentPage === 1\}/);
  assert.match(pagination, /disabled=\{currentPage === totalPages\}/);
});

test('desktop admin sidebar toggle has compact-state styling and accessible state', () => {
  assert.match(shell, /setCollapsed\(\(value\) => !value\)/);
  assert.match(shell, /aria-expanded=\{!collapsed\}/);
  assert.match(css, /\.admin-shell\.sidebar-collapsed \.admin-sidebar\s*\{/);
  assert.match(css, /\.admin-shell\.sidebar-collapsed \.admin-nav a\s*\{[^}]*justify-content:\s*center/s);
});

test('dashboard chart supports hover and keyboard-focus tooltips with visitor values', () => {
  assert.match(dashboard, /data-tooltip=\{tooltip\}/);
  assert.match(dashboard, /aria-label=\{tooltip\}/);
  assert.match(css, /\.bar-column:hover::after,[\s\S]*?\.bar-column:focus-visible::after/);
});

test('release metadata is synchronized', async () => {
  assert.equal(pkg.version, '4.6.58');
  assert.match(await read('../CHANGELOG.md'), /^## 4\.6\.58/m);
  assert.match(await read('../RELEASE-NOTES-4.6.58-FA.md'), /مدیریت ادمین‌ها/);
});
