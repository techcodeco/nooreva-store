import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (path) => readFileSync(resolve(process.cwd(), path), 'utf8');
const pkg = JSON.parse(read('package.json'));

test('admin navbar profile avatar opens a dropdown with profile, storefront and sign-out actions', () => {
  const shell = read('src/components/admin/admin-shell.tsx');
  assert.match(shell, /admin-top-avatar-trigger/);
  assert.match(shell, /aria-haspopup="menu"/);
  assert.match(shell, /admin-profile-dropdown/);
  assert.match(shell, /href=\{`\/\$\{locale\}\/admin\/profile`\}[^\n]*Profile|پروفایل/);
  assert.match(shell, /Store|رفتن به فروشگاه/);
  assert.match(shell, /setLogoutConfirmOpen\(true\)/);
});

test('admin sign-out from sidebar and profile menu shares an explicit confirmation dialog', () => {
  const shell = read('src/components/admin/admin-shell.tsx');
  assert.match(shell, /className="admin-logout-link" onClick=\{\(\) => setLogoutConfirmOpen\(true\)\}/);
  assert.match(shell, /className="is-danger" onClick=\{\(\) => \{ setOpenPopover\(null\); setLogoutConfirmOpen\(true\); \}\}/);
  assert.match(shell, /role="alertdialog" aria-modal="true" aria-labelledby="admin-logout-title"/);
  assert.match(shell, /nooreva\.admin\.session/);
  assert.match(shell, /window\.location\.assign\(`\/\$\{locale\}`\)/);
});

test('admin notification bell opens a manageable notification dropdown', () => {
  const shell = read('src/components/admin/admin-shell.tsx');
  const notifications = read('src/lib/admin-notifications.ts');
  assert.match(shell, /aria-label=\{fa \? 'اعلان‌ها' : 'Notifications'\}/);
  assert.match(shell, /admin-notification-dropdown/);
  assert.match(shell, /markAllNotificationsRead/);
  assert.match(shell, /admin\/notifications/);
  assert.match(notifications, /ADMIN_NOTIFICATIONS_STORAGE_KEY/);
  assert.match(notifications, /ADMIN_NOTIFICATIONS_UPDATED_EVENT/);
  assert.match(notifications, /readAdminNotifications/);
  assert.match(notifications, /writeAdminNotifications/);
});

test('admin sidebar includes a notification centre route with read, unread and delete management', () => {
  const shell = read('src/components/admin/admin-shell.tsx');
  const route = read('src/app/[locale]/admin/notifications/page.tsx');
  const page = read('src/components/admin/admin-notifications.tsx');
  assert.match(shell, /href: '\/admin\/notifications', fa: 'اعلان‌ها', en: 'Notifications'/);
  assert.match(route, /AdminNotifications locale=\{locale\}/);
  assert.match(page, /Mark all read|خواندن همه/);
  assert.match(page, /Delete notification|حذف اعلان/);
  assert.match(page, /Mark as unread|خوانده‌نشده/);
  assert.match(page, /nooreva:admin-notifications-updated/);
});

test('customer account details tab includes the same three-field account security and recovery form', () => {
  const dashboard = read('src/components/storefront/account-dashboard.tsx');
  const security = read('src/components/account/account-security-card.tsx');
  assert.match(dashboard, /AccountSecurityCard locale=\{locale\}/);
  assert.match(security, /Current password|رمز عبور فعلی/);
  assert.match(security, /New password|رمز عبور جدید/);
  assert.match(security, /Confirm new password|تکرار رمز عبور جدید/);
  assert.equal((security.match(/type="password"/g) ?? []).length, 3);
  assert.match(security, /forgot-password/);
  assert.match(security, /passwords\.next !== passwords\.confirm/);
});


test('customer dashboard sign-out requires an explicit confirmation before navigating to login', () => {
  const dashboard = read('src/components/storefront/account-dashboard.tsx');
  assert.match(dashboard, /className="account-logout-trigger" onClick=\{\(\) => setLogoutConfirmOpen\(true\)\}/);
  assert.doesNotMatch(dashboard, /dashboard-sidebar-bottom[^\n]*<Link href=\{`\/\$\{locale\}\/login`\}/);
  assert.match(dashboard, /role="alertdialog" aria-modal="true" aria-labelledby="account-logout-title"/);
  assert.match(dashboard, /آیا مطمئنی می‌خواهی از حساب کاربری خود خارج شوی؟/);
  assert.match(dashboard, /onClick=\{\(\) => setLogoutConfirmOpen\(false\)\}[^>]*>\{fa \? 'انصراف'/);
  assert.match(dashboard, /onClick=\{confirmSignOut\}/);
  assert.match(dashboard, /window\.location\.assign\(`\/\$\{locale\}\/login`\)/);
  assert.match(dashboard, /event\.key === 'Escape'/);
  const css = read('src/app/globals.css');
  assert.match(css, /dashboard-sidebar-bottom>\.account-logout-trigger/);
  assert.match(css, /dashboard-sidebar-bottom>\.account-logout-trigger:hover/);
});

test('customer security demo does not persist password values and explains backend requirement', () => {
  const security = read('src/components/account/account-security-card.tsx');
  assert.doesNotMatch(security, /localStorage\.setItem|sessionStorage\.setItem/);
  assert.match(security, /رمز عبور در این نسخه ذخیره نمی‌شود|Passwords are not stored in this demo/);
  assert.match(security, /authentication|احراز هویت/);
});

test('4.6.71 release metadata is synchronized', () => {
  assert.equal(pkg.version, '4.6.71');
  assert.match(read('CHANGELOG.md'), /^## 4\.6\.71/m);
  assert.match(read('RELEASE-NOTES-4.6.71-FA.md'), /مرا به خاطر بسپار/);
});
