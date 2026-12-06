import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const entry = await read('../src/components/storefront/eyewear-boutique-entry.tsx');
const standsPage = await read('../src/app/[locale]/stands/page.tsx');
const stand = await read('../src/components/features/interactive-product-stand.tsx');
const replay = await read('../src/components/storefront/scroll-replay-reveal.tsx');
const home = await read('../src/components/storefront/modern-home.tsx');
const css = await read('../src/app/globals.css');

test('stands page reuses the shared NOORÉVA boutique entrance', () => {
  assert.match(entry, /type BoutiqueEntryCategory =[^;]*'stands'/);
  assert.match(standsPage, /EyewearBoutiqueEntry locale=\{locale\} category="stands"/);
  assert.doesNotMatch(standsPage, /className="page-hero/);
  assert.match(entry, /برای دیدن استندهای منتخب، اسکرول کن/);
  assert.match(entry, /SCROLL TO DISCOVER THE CURATED STANDS/);
});

test('opened stands entrance presents one premium fixed cylindrical display with no rotating motion', () => {
  assert.match(entry, /function StaticCylindricalEyewearStandArtwork/);
  assert.match(entry, /eyewear-entry-vitrine-art--stands/);
  assert.match(entry, /stand-fixed-display/);
  assert.match(entry, /stand-fixed-tier-top/);
  assert.match(entry, /stand-fixed-tier-middle/);
  assert.match(entry, /stand-fixed-tier-bottom/);
  assert.match(entry, /stand-fixed-plinth/);
  assert.match(entry, /فریم‌هایی با امضای ماندگار/);
  assert.match(entry, /Frames with a lasting signature/);
  assert.doesNotMatch(entry, /ویترینی برای فریم‌های ماندگار|از میان فریم‌های منتخب، عینک موردعلاقه‌ات را پیدا کن|A CURATED DISPLAY OF TIMELESS FRAMES|Explore the selected frames/);
  assert.match(entry, /\{\(isBrands \|\| isJournal\) && \(/);
  assert.doesNotMatch(entry, /فریم دلخواهت را روی استند بچرخان|Turn the display/);
  assert.doesNotMatch(entry, /RotatingEyewearStandArtwork|stand-rotating-rack|stand-rack-tier|stand-picked-frame-float|استند را بچرخان|Turn the stand/);
  assert.doesNotMatch(css, /@keyframes nooreva-stand-tier-turn|nooreva-stand-frame-lift|nooreva-stand-trail/);
  assert.match(css, /eyewear-entry--stands \.stand-fixed-display,[\s\S]*?animation: none !important/);
  assert.match(css, /eyewear-entry--stands \.eyewear-entry-vitrine-label-bottom[\s\S]*?text-wrap: balance/);
});

test('every signature-wall frame card has a full-width clickable hit area in both layout directions', () => {
  assert.match(stand, /<button[\s\S]*?className=\{`wall-display-bay/);
  assert.match(stand, /onClick=\{\(\) => setSelectedId\(item.id\)\}/);
  assert.match(css, /\.wall-display-architecture \{ position: relative; z-index: 4; \}/);
  assert.match(css, /\.wall-display-detail \{ z-index: 1; \}/);
  assert.match(css, /\.wall-display-bays \{ position: relative; z-index: 5; pointer-events: auto; \}/);
  assert.match(css, /\.wall-display-bay[\s\S]*?cursor: pointer !important;[\s\S]*?pointer-events: auto !important/);
  assert.match(css, /\.wall-display-bay \* \{ pointer-events: none !important; cursor: inherit; \}/);
  assert.match(css, /\.wall-display-bay::before,[\s\S]*?pointer-events: none !important/);
  const hitAreaFix = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.8 —'));
  assert.match(hitAreaFix, /\.wall-display-room[\s\S]*?perspective: none !important/);
  assert.match(hitAreaFix, /\.wall-display-bays[\s\S]*?transform-style: flat !important[\s\S]*?pointer-events: auto !important/);
  assert.match(hitAreaFix, /\.wall-display-bay,[\s\S]*?width: 100%[\s\S]*?cursor: pointer !important[\s\S]*?pointer-events: auto !important/);
  assert.match(hitAreaFix, /\.wall-display-detail[\s\S]*?position: relative !important[\s\S]*?top: auto !important[\s\S]*?z-index: 1 !important/);
  assert.match(css, /NOORÉVA 4\.6\.14 — compact bottom glass halo and clear footer safe area/);
  assert.match(css, /\.wall-display-detail \{[\s\S]*?position:sticky !important;[\s\S]*?top:var\(--noreva-sticky-header-height, 76px\) !important/);
  assert.match(css, /@media \(max-width:700px\)[\s\S]*?\.wall-display-detail,[\s\S]*?top:var\(--noreva-sticky-header-height, 63px\) !important[\s\S]*?grid-row:1/);
  assert.match(css, /\.wall-display-architecture \{ grid-row:2; \}/);
  assert.match(hitAreaFix, /\.wall-display-bay:hover,[\s\S]*?transform: translateY\(-3px\) scale\(1\.008\) !important/);
});

test('signature wall observes its own visibility and resets for a fresh entrance on re-entry', () => {
  assert.match(stand, /new IntersectionObserver\(\(\[entry\]\) =>/);
  assert.match(stand, /setIsRevealed\(Boolean\(entry\?\.isIntersecting\)\)/);
  assert.match(stand, /className=\{`wall-display-section\$\{isRevealed \? ' is-revealed' : ''\}`\}/);
  assert.match(stand, /--bay-order/);
  assert.match(css, /\.wall-display-section\.is-revealed \.wall-display-bay/);
  assert.match(css, /animation-delay: calc\(var\(--bay-order, 0\) \* 105ms \+ 230ms\)/);
});

test('stand collection heading and three curated cards replay when their section re-enters view', () => {
  assert.match(standsPage, /<ScrollReplayReveal className="stands-collection-reveal">/);
  assert.match(replay, /new IntersectionObserver\(\(\[entry\]\) =>/);
  assert.match(replay, /setIsRevealed\(Boolean\(entry\?\.isIntersecting\)\)/);
  assert.match(css, /\.stands-collection-reveal\.is-revealed \.stands-collection-section \.section-heading/);
  assert.match(css, /\.stands-collection-reveal\.is-revealed \.stand-card:nth-child\(3\)/);
  assert.match(css, /@keyframes nooreva-stand-card-arrive/);
});

test('homepage stand, frame-shape tiles and lens feature cards receive replayable reveal animations', () => {
  assert.match(home, /entry\.target\.classList\.add\('is-revealed'\)/);
  assert.match(home, /entry\.target\.classList\.remove\('is-revealed'\)/);
  assert.match(home, /<div data-reveal><InteractiveProductStand/);
  assert.match(home, /className=\{`shape-tile/);
  assert.match(home, /className="lens-feature-card lens-polarized"/);
  assert.match(css, /\.shape-discovery\.is-revealed \.shape-tile/);
  assert.match(css, /\.lens-feature-section\.is-revealed \.lens-feature-card/);
  assert.match(css, /@keyframes nooreva-home-detail-arrive/);
});

test('stand animations respect reduced-motion preferences and retain visible content', () => {
  assert.match(stand, /prefers-reduced-motion: reduce/);
  assert.match(replay, /prefers-reduced-motion: reduce/);
  assert.match(home, /prefers-reduced-motion: reduce/);
  const reducedBlock = css.match(/@media \(prefers-reduced-motion: reduce\) \{[\s\S]*?\.wall-display-section \.wall-display-heading[\s\S]*?\n\}/g)?.at(-1);
  assert.ok(reducedBlock, 'stand and homepage reveal fallbacks should exist');
  assert.match(reducedBlock, /opacity: 1 !important/);
  assert.match(reducedBlock, /animation: none !important/);
});
