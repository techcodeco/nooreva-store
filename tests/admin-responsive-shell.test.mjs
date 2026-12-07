import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const [pkg, shell, css, changelog, notes] = await Promise.all([
  read('../package.json').then(JSON.parse),
  read('../src/components/admin/admin-shell.tsx'),
  read('../src/app/globals.css'),
  read('../CHANGELOG.md'),
  read('../RELEASE-NOTES-4.6.60-FA.md')
]);
const responsiveCss = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.60'));

test('mobile admin navigation is a viewport-fixed drawer anchored to the logical start edge', () => {
  assert.match(responsiveCss, /@media \(max-width: 900px\)/);
  assert.match(responsiveCss, /\.admin-sidebar\s*\{[^}]*position:\s*fixed/);
  assert.match(responsiveCss, /inset-inline-start:\s*0/);
  assert.match(responsiveCss, /inset-inline-end:\s*auto/);
  assert.match(responsiveCss, /html\[dir="rtl"\] \.admin-sidebar\s*\{[^}]*translateX\(105%\)/);
  assert.match(responsiveCss, /html\[dir="ltr"\] \.admin-sidebar\s*\{[^}]*translateX\(-105%\)/);
  assert.match(responsiveCss, /\.admin-shell\.mobile-sidebar-open \.admin-sidebar\s*\{[^}]*translateX\(0\)/);
});

test('mobile drawer has a real backdrop, safe viewport height and body scroll lock', () => {
  assert.match(responsiveCss, /\.admin-sidebar-backdrop\s*\{[^}]*position:\s*fixed/);
  assert.match(responsiveCss, /z-index:\s*90/);
  assert.match(responsiveCss, /height:\s*100dvh/);
  assert.match(shell, /document\.body\.style\.overflow = 'hidden'/);
  assert.match(shell, /event\.key === 'Escape'/);
  assert.match(shell, /window\.removeEventListener\('keydown'/);
});

test('mobile menu button exposes state and controls the actual admin navigation', () => {
  assert.match(shell, /id="admin-navigation"/);
  assert.match(shell, /aria-controls="admin-navigation" aria-expanded=\{mobileOpen\}/);
  assert.match(shell, /setMobileOpen\(\(open\) => !open\)/);
  assert.match(responsiveCss, /\.mobile-admin-menu\s*\{[^}]*display:\s*inline-flex/);
  assert.match(responsiveCss, /\.desktop-sidebar-toggle\s*\{[^}]*display:\s*none/);
});

test('collapsed desktop state cannot hide labels inside the mobile drawer', () => {
  assert.match(responsiveCss, /\.admin-shell\.sidebar-collapsed \.admin-nav a > span\s*\{\s*display:\s*block/);
  assert.match(responsiveCss, /\.admin-shell\.sidebar-collapsed \.admin-nav-label\s*\{\s*display:\s*block/);
  assert.match(responsiveCss, /\.admin-shell\.sidebar-collapsed \.admin-sidebar-bottom > a span\s*\{\s*display:\s*inline/);
});

test('admin content, tables, dialogs and product editor remain bounded from 350px upward', () => {
  assert.match(responsiveCss, /\.admin-main\s*\{[^}]*min-width:\s*0/);
  assert.match(responsiveCss, /\.admin-content\s*\{[^}]*width:\s*100%[^}]*min-width:\s*0/);
  assert.match(responsiveCss, /\.responsive-table\s*\{[^}]*overflow-x:\s*auto/);
  assert.match(responsiveCss, /\.data-table\s*\{[^}]*min-width:\s*760px/);
  assert.match(responsiveCss, /@media \(max-width: 520px\)/);
  assert.match(responsiveCss, /@media \(max-width: 390px\)/);
});

test('release metadata is synchronized for the responsive admin shell', () => {
  assert.equal(pkg.version, '4.6.60');
  assert.match(changelog, /^## 4\.6\.60/m);
  assert.match(notes, /Drawer/);
  assert.match(notes, /۳۵۰/);
});
