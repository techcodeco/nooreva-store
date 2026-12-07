import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const layout = await read('../src/app/[locale]/layout.tsx');
const modernHome = await read('../src/components/storefront/modern-home.tsx');
const productGrid = await read('../src/components/storefront/product-grid.tsx');
const brandGrid = await read('../src/components/storefront/brand-collection-grid.tsx');
const css = await read('../src/app/globals.css');
const journalExplorer = await read('../src/components/storefront/journal-explorer.tsx');
const deferredStand = await read('../src/components/storefront/deferred-interactive-stand.tsx');

test('hydration is deterministic: no imperative scroll-motion component mutates server markup', () => {
  assert.doesNotMatch(layout, /StorefrontScrollMotion|storefront-scroll-motion/);
  assert.doesNotMatch(css, /data-scroll-motion|is-scroll-visible/);
  assert.doesNotMatch(journalExplorer, /data-scroll-motion|dataset\.|setAttribute/);
  assert.doesNotMatch(modernHome, /new IntersectionObserver|classList\.add\('is-revealed'\)/);
});

test('catalogue and brand reveals no longer install IntersectionObservers or React reveal state', () => {
  for (const source of [productGrid, brandGrid]) {
    assert.doesNotMatch(source, /new IntersectionObserver/);
    assert.doesNotMatch(source, /isRevealed|isGridRevealed/);
  }
  assert.doesNotMatch(productGrid, /setIsGridRevealed/);
  assert.doesNotMatch(brandGrid, /useEffect|useRef|useState/);
});

test('scroll storytelling uses native CSS timelines with a static and reduced-motion fallback', () => {
  assert.match(css, /@supports \(animation-timeline: view\(\)\)/);
  assert.match(css, /animation-timeline: view\(block\)/);
  assert.match(css, /@keyframes noreva-image-parallax/);
  assert.match(css, /@keyframes noreva-section-sheet/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?animation: none !important/);
});

test('the homepage door animation follows scroll with cached geometry and compositor-only writes', async () => {
  const entrance = await read('../src/components/storefront/cinematic-entrance.tsx');
  assert.match(entrance, /entrance-door-left/);
  assert.match(entrance, /entrance-door-right/);
  assert.match(entrance, /requestAnimationFrame/);
  assert.match(entrance, /ResizeObserver/);
  assert.match(entrance, /geometry\.sectionTop/);
  assert.match(entrance, /leftDoor\.style\.transform/);
  assert.match(entrance, /rightDoor\.style\.transform/);
  assert.match(entrance, /progressBar\.style\.transform/);
  const updater = entrance.match(/const updateFromCachedGeometry = \(\) => \{([\s\S]*?)\n    \};/)?.[1] ?? '';
  assert.ok(updater, 'scroll updater should be explicit');
  assert.doesNotMatch(updater, /getBoundingClientRect|offsetHeight|clientHeight|offsetWidth|clientWidth/);
  assert.doesNotMatch(css, /view-timeline-name: --noreva-entrance|animation-timeline: --noreva-entrance/);
  assert.match(css, /\.entrance-door-left, \.entrance-door-right \{ transform: translate3d\(0,0,0\); \}/);
  assert.doesNotMatch(layout, /eyewear-boutique-entry/);
});


test('below-the-fold interactive stand is code-split and requested only near the viewport', () => {
  assert.match(modernHome, /DeferredInteractiveProductStand/);
  assert.doesNotMatch(modernHome, /import \{ InteractiveProductStand \}/);
  assert.match(deferredStand, /dynamic\(/);
  assert.match(deferredStand, /IntersectionObserver/);
  assert.match(deferredStand, /rootMargin: '520px 0px'/);
  assert.match(css, /\.deferred-stand-shell[\s\S]*?min-height: 610px/);
});

test('shape progress animates with compositor transforms rather than width layout changes', () => {
  assert.match(modernHome, /transform: `scaleX\(\$\{\(shapeIndex \+ 1\) \/ shapes\.length\}\)`/);
  assert.match(css, /\.shape-progress span \{ width: 100% !important; transform-origin: right center; transition: transform \.28s ease;/);
});
