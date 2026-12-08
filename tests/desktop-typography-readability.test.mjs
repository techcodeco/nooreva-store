import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const css = await read('../src/app/globals.css');
const packageJson = JSON.parse(await read('../package.json'));
const notes = await read('../RELEASE-NOTES-4.6.50-FA.md');
const typographyStart = css.lastIndexOf('/* NOORÉVA 4.6.50');
const responsiveStart = css.lastIndexOf('/* NOORÉVA 4.6.55');
const desktopTypography = css.slice(typographyStart, responsiveStart);
const finalResponsiveTypography = css.slice(responsiveStart);

test('desktop readability scale is scoped to desktop widths only', () => {
  assert.match(desktopTypography, /@media \(min-width:\s*901px\)/);
  assert.doesNotMatch(desktopTypography, /@media \(max-width:/);
  assert.match(finalResponsiveTypography, /@media \(min-width: 901px\)[\s\S]*?font-size: clamp\(\.76rem, calc\(\.65rem \+ \.2vw\), \.9rem\) !important/);
});

test('main editorial and product descriptions use readable desktop sizes', () => {
  assert.match(desktopTypography, /\.hero-copy > p,[\s\S]*?font-size:\s*15px !important/);
  assert.match(desktopTypography, /\.journal-card-content > p[\s\S]*?font-size:\s*15px !important/);
  assert.match(desktopTypography, /\.product-card-info p[\s\S]*?font-size:\s*13px !important/);
  assert.match(desktopTypography, /\.product-title\s*\{\s*font-size:\s*15px !important/);
});

test('navigation, controls and labels receive a readable minimum size on desktop', () => {
  assert.match(desktopTypography, /\.modern-nav \.mega-menu-column a[\s\S]*?font-size:\s*14px !important/);
  assert.match(desktopTypography, /\.breadcrumbs,[\s\S]*?font-size:\s*13px !important/);
  assert.match(desktopTypography, /\.finder-intro-block > p,[\s\S]*?font-size:\s*12px !important/);
  assert.match(desktopTypography, /\.dashboard-content-heading p[\s\S]*?font-size:\s*13px !important/);
});

test('desktop typography release version is synchronized', () => {
  assert.equal(packageJson.version, '4.6.71');
  assert.match(notes, /فقط در عرض‌های دسکتاپ/);
});
