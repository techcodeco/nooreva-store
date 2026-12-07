import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const css = await read('../src/app/globals.css');
const pkg = JSON.parse(await read('../package.json'));
const layoutRules = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.55'), css.lastIndexOf('/* NOORÉVA 4.6.56'));
const spacingRules = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.57'));

test('desktop navbar keeps the grouped layout and balances the logo-to-link gap', () => {
  assert.match(layoutRules, /\.modern-header\s*\{[^}]*justify-content:\s*flex-start/s);
  assert.match(layoutRules, /\.modern-brand\s*\{[^}]*margin-inline-start:\s*\.25rem/s);
  assert.match(layoutRules, /\.modern-nav\s*\{[^}]*flex:\s*0 1 auto[^}]*justify-content:\s*flex-start/s);
  assert.match(layoutRules, /\.modern-header-actions\s*\{[^}]*margin-inline-start:\s*auto[^}]*margin-inline-end:\s*\.35rem[^}]*padding-inline:\s*\.22rem/s);
  assert.match(spacingRules, /\.modern-nav\s*\{[^}]*gap:\s*clamp\(\.9rem, calc\(\.9vw \+ \.2rem\), 1\.3rem\)[^}]*margin-inline-start:\s*clamp\(\.8rem, calc\(\.9vw \+ \.2rem\), 1\.25rem\)/s);
});

test('tablet-desktop navigation increases both gaps by 3.2px without changing menu mode', () => {
  assert.match(spacingRules, /@media \(min-width: 901px\) and \(max-width: 1220px\)[\s\S]*?gap:\s*\.94rem[\s\S]*?margin-inline-start:\s*\.9rem/);
  assert.match(spacingRules, /gap:\s*clamp\(\.9rem, calc\(\.9vw \+ \.2rem\), 1\.3rem\)/);
});

test('finder navigation button stays larger and readable during hover and focus in both themes', () => {
  assert.match(css, /\.modern-nav \.nav-finder\s*\{[^}]*min-height:\s*2\.28rem[^}]*font-size:\s*clamp\(\.78rem, calc\(\.65rem \+ \.22vw\), \.95rem\) !important/s);
  assert.match(css, /\.modern-nav \.nav-finder:hover,[\s\S]*?color:\s*#203b32 !important;[\s\S]*?background:\s*#dce6da !important/s);
  assert.match(css, /\.dark \.modern-nav \.nav-finder:hover,[\s\S]*?background:\s*#ead4a6 !important/s);
});

test('frame-shape hover has no underline, sweep or progress rail beneath the cards', () => {
  assert.match(css, /\.modern-storefront \.shape-tile::before,[\s\S]*?\.modern-storefront \.shape-tile::after\s*\{[^}]*content:\s*none !important;[^}]*display:\s*none !important/s);
  assert.match(css, /\.modern-storefront \.shape-tile:hover \.frame-silhouette,[\s\S]*?transform:\s*none !important;[^}]*filter:\s*none !important/s);
  assert.match(css, /\.modern-storefront \.shape-tile strong,[\s\S]*?text-decoration:\s*none !important/s);
  assert.doesNotMatch(css, /shape-progress/);
});

test('release version is synchronized', () => {
  assert.equal(pkg.version, '4.6.58');
});

test('Next image optimizer accepts the existing quality 78 requests', async () => {
  const config = await read('../next.config.ts');
  assert.match(config, /qualities:\s*\[75, 78\]/);
});
