import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (path) => readFileSync(resolve(process.cwd(), path), 'utf8');
const pkg = JSON.parse(read('package.json'));

test('admin profile card navigates to the dedicated profile page', () => {
  const shell = read('src/components/admin/admin-shell.tsx');
  const route = read('src/app/[locale]/admin/profile/page.tsx');
  assert.equal(pkg.version, '4.6.71');
  assert.match(shell, /href=\{`\/\$\{locale\}\/admin\/profile`\} className=\{`admin-profile/);
  assert.match(shell, /currentPath === '\/admin\/profile'/);
  assert.match(route, /<AdminProfile locale=\{locale\}\/>/);
});

test('admin shell provides a working sign-out navigation action', () => {
  const shell = read('src/components/admin/admin-shell.tsx');
  assert.match(shell, /className="admin-logout-link"/);
  assert.match(shell, /localStorage\.removeItem\('nooreva\.admin\.session'\)/);
  assert.match(shell, /sessionStorage\.removeItem\('nooreva\.admin\.session'\)/);
  assert.match(shell, /window\.location\.assign\(`\/\$\{locale\}`\)/);
});

test('admin profile includes account details and three password security fields', () => {
  const profile = read('src/components/admin/admin-profile.tsx');
  assert.match(profile, /اطلاعات حساب|Account details/);
  assert.match(profile, /رمز عبور فعلی|Current password/);
  assert.match(profile, /رمز عبور جدید|New password/);
  assert.match(profile, /تکرار رمز عبور جدید|Confirm new password/);
  assert.match(profile, /passwords\.next !== passwords\.confirm/);
  assert.match(profile, /forgot-password/);
});

test('password recovery has its own accessible route and demo form', () => {
  const route = read('src/app/[locale]/forgot-password/page.tsx');
  const panel = read('src/components/storefront/forgot-password-panel.tsx');
  assert.match(route, /ForgotPasswordPanel/);
  assert.match(panel, /type="email"/);
  assert.match(panel, /درخواست در محیط نمایشی ثبت شد|Demo request recorded/);
});

test('face-shape quick action is separated from the four discovery chips', () => {
  const home = read('src/components/storefront/modern-home.tsx');
  const section = home.slice(home.indexOf('className="quick-discovery-strip"'), home.indexOf('</section>', home.indexOf('className="quick-discovery-strip"')));
  assert.equal((section.match(/<Link href=/g) ?? []).length, 5);
  assert.match(section, /className="quick-discovery-face-link"/);
  assert.match(section, /پیشنهاد برای فرم صورتم/);
});

test('mobile home shape cards render in two columns without an inner scroll container', () => {
  const css = read('src/app/globals.css');
  assert.match(css, /@media \(max-width: 700px\)\s*\{[\s\S]*?\.shape-stage \{ grid-template-columns: repeat\(2,minmax\(0,1fr\)\); gap: 9px; overflow: visible;/);
  assert.match(css, /\.shape-tile:nth-child\(5\) \{ grid-column: 1 \/ -1; width: calc\(\(100% - 9px\) \/ 2\); justify-self: center;/);
});

test('quick discovery section centers face-shape CTA and uses a wrapping mobile grid', () => {
  const css = read('src/app/globals.css');
  assert.match(css, /\.quick-discovery-face-link \{[\s\S]*?margin: 1px auto 0/);
  assert.match(css, /\.quick-discovery-links \{ display: grid; grid-template-columns: repeat\(2,minmax\(0,1fr\)\); width: 100%; gap: 7px; padding: 0; overflow: visible;/);
});

test('NOORÉVA loading wordmark animates each letter with a reduced-motion fallback', () => {
  const component = read('src/components/layout/route-loading-emblem.tsx');
  const css = read('src/app/globals.css');
  assert.match(component, /const letters = \['N', 'O', 'O', 'R', 'É', 'V', 'A'\]/);
  assert.match(component, /className="route-loading-letter"/);
  assert.match(css, /@keyframes route-loading-letter-arrive/);
  assert.match(css, /\.route-loading-letter \{ animation: none !important; opacity: 1 !important; transform: none !important; \}/);
});
