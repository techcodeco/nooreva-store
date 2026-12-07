import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const css = await read('../src/app/globals.css');
const header = await read('../src/components/layout/site-header.tsx');
const pkg = JSON.parse(await read('../package.json'));

const responsive = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.51'));

test('storefront switches to the hamburger menu across the 901–1220px overlap range', () => {
  assert.match(responsive, /@media \(min-width: 901px\) and \(max-width: 1220px\)/);
  assert.match(responsive, /\.mobile-menu-button \{[\s\S]*?display: grid !important/);
  assert.match(responsive, /\.modern-nav \{\s*display: none !important/);
  assert.match(responsive, /\.modern-nav\.is-open \{[\s\S]*?display: flex !important/);
  assert.match(header, /onClick=\{\(\) => \{ setSearchOpen\(false\); setMenuOpen\(\(v\) => !v\); \}\}/);
});

test('wide desktop navigation uses a fluid, smaller type scale above 1220px', () => {
  assert.match(responsive, /@media \(min-width: 1221px\)/);
  assert.match(responsive, /font-size: clamp\(12\.5px, \.95vw, 13\.5px\) !important/);
  assert.match(responsive, /font-size: clamp\(11\.5px, \.9vw, 13px\) !important/);
});

test('mobile stand detail cannot pin over the next section and follows the architecture', () => {
  const mobile = responsive.slice(responsive.lastIndexOf('/* On phones, the selected-frame panel'));
  assert.match(mobile, /@media \(max-width: 700px\)/);
  assert.match(mobile, /\.wall-display-architecture \{\s*grid-row: 1 !important;/);
  assert.match(mobile, /\.wall-display-detail,[\s\S]*?position: relative !important;[\s\S]*?top: auto !important;[\s\S]*?grid-row: 2 !important;/);
  assert.match(mobile, /max-height: none !important/);
  assert.match(mobile, /overflow: visible !important/);
});

test('release version is synchronized', () => {
  assert.equal(pkg.version, '4.6.51');
});
