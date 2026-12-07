import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const css = await read('../src/app/globals.css');
const header = await read('../src/components/layout/site-header.tsx');
const pkg = JSON.parse(await read('../package.json'));

const responsive = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.55'), css.indexOf('/* NOORÉVA 4.6.58')); 

test('desktop keeps the full horizontal navbar throughout the 901–1220px range', () => {
  assert.match(responsive, /@media \(min-width: 901px\)/);
  assert.match(responsive, /\.mobile-menu-button \{ display: none !important; \}/);
  assert.match(responsive, /\.modern-nav \{[\s\S]*?display: flex !important/);
  assert.match(responsive, /font-size: clamp\(\.76rem, calc\(\.65rem \+ \.2vw\), \.9rem\) !important/);
  assert.match(responsive, /font-size: clamp\(\.78rem, calc\(\.65rem \+ \.22vw\), \.95rem\) !important/);
  assert.match(responsive, /justify-content: flex-start/);
  assert.doesNotMatch(responsive, /justify-content: space-between/);
  const latestSpacing = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.57'));
  assert.match(latestSpacing, /gap: clamp\(\.9rem, calc\(\.9vw \+ \.2rem\), 1\.3rem\)/);
  assert.match(latestSpacing, /@media \(min-width: 901px\) and \(max-width: 1220px\)[\s\S]*?gap: \.94rem[\s\S]*?margin-inline-start: \.9rem/);
  assert.match(responsive, /@media \(min-width: 901px\) and \(max-width: 1220px\)[\s\S]*?font-size: clamp\(\.72rem, calc\(\.58rem \+ \.25vw\), \.82rem\) !important/);
  assert.doesNotMatch(css, /@media \(min-width: 901px\) and \(max-width: 1220px\)[\s\S]*?mobile-menu-button[\s\S]*?display: grid !important/);
});

test('hamburger navigation remains limited to mobile and compact widths at or below 900px', () => {
  const mobileRules = css.slice(0, css.lastIndexOf('/* NOORÉVA 4.6.55'));
  assert.match(mobileRules, /@media \(max-width: 900px\)[\s\S]*?\.mobile-menu-button \{ display: grid/);
  assert.match(mobileRules, /\.modern-nav\.is-open \{ display: flex/);
  assert.match(header, /onClick=\{\(\) => \{ setSearchOpen\(false\); setMenuOpen\(\(v\) => !v\); \}\}/);
});

test('stand page, navigation entry, homepage section and components are removed', async () => {
  const nav = await read('../src/components/layout/site-header.tsx');
  const footer = await read('../src/components/layout/site-footer.tsx');
  const sitemap = await read('../src/app/sitemap.ts');
  const home = await read('../src/components/storefront/modern-home.tsx');
  assert.doesNotMatch(nav, /href: '\/stands'|استند منتخب|The stand/);
  assert.doesNotMatch(footer, /\/stands|استندها|Stands/);
  assert.doesNotMatch(sitemap, /\/stands/);
  assert.doesNotMatch(home, /DeferredInteractiveProductStand|InteractiveProductStand|wall-display/);
  assert.doesNotMatch(css, /wall-display-|stands-collection|deferred-stand|interactive-stand/);
  const virtualStoreScene = await read('../src/components/features/virtual-store-scene.tsx');
  assert.doesNotMatch(virtualStoreScene, /DisplayStand|cylinderGeometry|<Stand\b/);
  assert.doesNotMatch(css, /\.entrance-shelves|\.entrance-display/);
  assert.equal(existsSync(new URL('../src/app/[locale]/stands/page.tsx', import.meta.url)), false);
});

test('release version is synchronized', () => {
  assert.equal(pkg.version, '4.6.60');
});
