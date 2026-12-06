import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const component = readFileSync(new URL('../src/components/storefront/eyewear-boutique-entry.tsx', import.meta.url), 'utf8');
const page = readFileSync(new URL('../src/app/[locale]/eyewear/page.tsx', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/app/globals.css', import.meta.url), 'utf8');

test('eyewear page uses the animated boutique entrance component', () => {
  assert.match(page, /EyewearBoutiqueEntry/);
  assert.doesNotMatch(page, /next\/image|<Image\b/);
});

test('entry contains no redundant CTA buttons or destination links', () => {
  assert.doesNotMatch(component, /next\/link|<Link\b|<button\b/);
  assert.match(component, /برای دیدن محصولات، اسکرول کن/);
  assert.match(component, /SCROLL TO EXPLORE THE COLLECTION/);
  assert.match(component, /SCROLL TO DISCOVER SELECTED BRANDS/);
});

test('entry scroll progress is calculated from the pinned section travel and listeners are cleaned up', () => {
  assert.match(component, /querySelector<HTMLElement>\('\.eyewear-entry-stage'\)/);
  assert.match(component, /section\.offsetHeight - stage\.offsetHeight/);
  assert.match(component, /stickyTop - sectionTop/);
  assert.match(component, /--entry-progress/);
  assert.match(component, /--entry-content-reveal/);
  assert.match(component, /addEventListener\('scroll'/);
  assert.match(component, /removeEventListener\('scroll'/);
  assert.match(component, /requestAnimationFrame/);
});

test('the entry uses a sticky stage so the full door opening remains in the viewport', () => {
  assert.match(css, /\.eyewear-entry-stage\s*\{[^}]*position:\s*sticky/);
  assert.match(css, /--entry-open-distance:\s*clamp\(/);
  assert.match(css, /height:\s*calc\(var\(--entry-stage-height\) \+ var\(--entry-open-distance\)\)/);
});

test('reduced-motion preference opens the scene without a long scroll animation', () => {
  assert.match(component, /prefers-reduced-motion/);
  assert.match(component, /section\.dataset\.reducedMotion = 'true'/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.eyewear-entry-stage\s*\{\s*position:\s*relative/);
});

test('left door carries the localized brand identity and its sentence', () => {
  const leftDoor = component.match(/eyewear-entry-door-left[\s\S]*?<\/div>\s*<div className="eyewear-entry-door eyewear-entry-door-right"/);
  assert.ok(leftDoor, 'left door markup should exist');
  assert.match(leftDoor[0], /id=\{!isBrands && !isJournal && !isService \? titleId : undefined\}>NOORÉVA/);
  assert.match(leftDoor[0], /هر نگاه، روایت تازه‌ای از توست/);
  assert.match(leftDoor[0], /Every glance tells a story that is yours/);
});

test('right door carries the localized invitation copy', () => {
  const rightDoor = component.match(/eyewear-entry-door-right[\s\S]*?<\/div>\s*<div className="eyewear-entry-scroll-cue"/);
  assert.ok(rightDoor, 'right door markup should exist');
  assert.match(rightDoor[0], /از میان فرم‌ها، رنگ‌ها و جزئیاتی عبور کن که نگاه تو را تعریف می‌کنند/);
  assert.match(rightDoor[0], /Move through the shapes, colours and details that express your style/);
});

test('door copy is nested inside its door so it travels off-screen with that door', () => {
  assert.match(component, /eyewear-entry-door-left"[\s\S]*?eyewear-entry-door-copy eyewear-entry-door-copy-left/);
  assert.match(component, /eyewear-entry-door-right"[\s\S]*?eyewear-entry-door-copy eyewear-entry-door-copy-right/);
  assert.match(css, /\.eyewear-entry-door-left\s*\{[^}]*transform-origin:\s*left center/);
  assert.match(css, /\.eyewear-entry-door-right\s*\{[^}]*transform-origin:\s*right center/);
});

test('doors swing with strong perspective and move beyond the viewport', () => {
  assert.match(css, /width:\s*40%/);
  assert.match(css, /left:\s*10%/);
  assert.match(css, /right:\s*10%/);
  assert.match(css, /perspective\(1500px\) rotateY\(calc\(var\(--entry-progress\) \* -78deg\)\) translate3d\(calc\(var\(--entry-progress\) \* -128%\)/);
  assert.match(css, /perspective\(1500px\) rotateY\(calc\(var\(--entry-progress\) \* 78deg\)\) translate3d\(calc\(var\(--entry-progress\) \* 128%\)/);
  assert.match(css, /transform-style:\s*preserve-3d/);
  assert.match(css, /backface-visibility:\s*hidden/);
});

test('interior greeting is revealed only as the doors open', () => {
  assert.match(component, /eyewear-entry-interior-message/);
  assert.match(component, /اینجا، هر انتخاب پنجره‌ای‌ست به نگاهی تازه/);
  assert.match(component, /به فروشگاه NOORÉVA خوش آمدی/);
  assert.match(component, /WELCOME TO THE NOORÉVA STORE/);
  assert.match(component, /eyewear-entry-welcome/);
  assert.match(component, /Where every choice opens a new view/);
  assert.match(css, /\.eyewear-entry-interior-message\s*\{[^}]*opacity:\s*var\(--entry-content-reveal\)/);
  assert.match(component, /const reveal = clamp\(\(progress - 0\.16\) \/ 0\.48\)/);
});

test('architectural showroom details and scroll cue remain present', () => {
  assert.match(component, /eyewear-entry-vitrine-art/);
  assert.match(component, /entry-arch-outer/);
  assert.match(component, /entry-glasses/);
  assert.match(component, /eyewear-entry-grid/);
  assert.match(component, /eyewear-entry-scroll-icon/);
  assert.match(component, /eyewear-entry-progress/);
  assert.match(css, /eyewear-entry-vitrine-art/);
  assert.match(css, /eyewear-entry-door::before/);
});


test('door leaves are narrower and framed within a centered boutique entrance', () => {
  assert.match(css, /width:\s*min\(calc\(100% - clamp\(20px, 4vw, 64px\)\), 1320px\)/);
  assert.match(css, /\.eyewear-entry-door\s*\{[^}]*width:\s*40%/);
  assert.match(css, /\.eyewear-entry-door-left\s*\{[^}]*left:\s*10%/);
  assert.match(css, /\.eyewear-entry-door-right\s*\{[^}]*right:\s*10%/);
});

test('brand and both door messages use larger legible display typography', () => {
  assert.match(component, /هر نگاه، روایت تازه‌ای از توست/);
  assert.match(css, /eyewear-entry-door-copy h1[^}]*clamp\(38px, 4\.2vw, 66px\)/);
  assert.match(css, /eyewear-entry-door-copy > span[^}]*clamp\(17px, 1\.65vw, 24px\)/);
  assert.match(css, /eyewear-entry-door-copy p[^}]*clamp\(16px, 1\.48vw, 21px\)/);
});


test('English door messages remain readable on narrow mobile screens', () => {
  assert.match(css, /\.eyewear-entry\.is-en \.eyewear-entry-door-copy-left > span \{ font-size: clamp\(12px, 3\.3vw, 15px\)/);
  assert.match(css, /\.eyewear-entry\.is-en \.eyewear-entry-door-copy-right > span \{ font-size: clamp\(11px, 3\.2vw, 14px\)/);
});

test('brands entry shares the same domed vitrine geometry and has localized brand-specific copy', () => {
  assert.match(component, /function BrandSelectionArtwork/);
  assert.match(component, /eyewear-entry-vitrine-art--brands/);
  assert.match(component, /M72 500V276C72 120 190 35 360 35s288 85 288 241v224/);
  assert.match(component, /محبوب‌ترین برندها/);
  assert.match(component, /THE MOST LOVED BRANDS/);
  assert.match(component, /به مجموعه برندهای منتخب NOORÉVA خوش آمدی/);
  assert.match(css, /eyewear-entry--brands \.eyewear-entry-vitrine-art--brands/);
});
