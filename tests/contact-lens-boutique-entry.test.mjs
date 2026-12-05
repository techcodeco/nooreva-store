import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const component = await read('../src/components/storefront/eyewear-boutique-entry.tsx');
const contactPage = await read('../src/app/[locale]/contact-lenses/page.tsx');
const eyewearPage = await read('../src/app/[locale]/eyewear/page.tsx');
const css = await read('../src/app/globals.css');

test('contact lens page reuses the same scroll-driven boutique doors as eyewear', () => {
  assert.match(contactPage, /EyewearBoutiqueEntry locale=\{locale\} category="contact-lenses"/);
  assert.match(eyewearPage, /EyewearBoutiqueEntry locale=\{safeLocale\}/);
  assert.match(component, /category\?: BoutiqueEntryCategory/);
  assert.match(component, /category = 'eyewear'/);
  assert.match(component, /const isContactLenses = category === 'contact-lenses'/);
  assert.match(css, /\.eyewear-entry-stage\s*\{[^}]*position:\s*sticky/);
});

test('contact lens reveal displays three separate translucent lenses instead of eyewear frames', () => {
  assert.match(component, /function ContactLensRevealArtwork/);
  assert.match(component, /contact-lens-disc-hazel/);
  assert.match(component, /contact-lens-disc-blue/);
  assert.match(component, /contact-lens-disc-gray/);
  assert.match(component, /CONTACT LENS STUDIO/);
  assert.match(component, /دنیای لنزهای تماسی/);
  assert.match(component, /eyewear-entry-vitrine-art--contact-lenses/);
});

test('contact lens intro has localized door copy and a localized boutique welcome', () => {
  assert.match(component, /به دنیای لنزهای تماسی خوش آمدی/);
  assert.match(component, /WELCOME TO CONTACT LENSES/);
  assert.match(component, /رنگ نگاهت را کشف کن/);
  assert.match(component, /DISCOVER A NEW SHADE OF YOU/);
  assert.match(component, /با لنزهایی آشنا شو که جلوه‌ای تازه به نگاهت می‌بخشند/);
  assert.match(component, /Explore contact lenses that bring a fresh expression to your eyes/);
});

test('both boutique intros ask visitors to scroll using the same cue without replacing the door motion', () => {
  assert.match(component, /برای دیدن محصولات، اسکرول کن/);
  assert.match(component, /SCROLL TO EXPLORE THE COLLECTION/);
  assert.match(component, /const reveal = clamp\(\(progress - 0\.16\) \/ 0\.48\)/);
  assert.match(component, /eyewear-entry-door-left/);
  assert.match(component, /eyewear-entry-door-right/);
  assert.match(css, /eyewear-entry-scroll-cue\s*\{[^}]*border:\s*0/);
  assert.match(css, /eyewear-entry-scroll-icon\s*\{[^}]*border:\s*0/);
  assert.match(css, /eyewear-entry-scroll-cue::after/);
});

test('contact lens intro keeps responsive and reduced-motion fallbacks', () => {
  assert.match(css, /\.eyewear-entry--contact-lenses \.eyewear-entry-vitrine-art--contact-lenses/);
  assert.match(css, /@media \(max-width: 700px\)[\s\S]*?eyewear-entry--contact-lenses/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?contact-lens-disc-gray/);
  assert.match(contactPage, /<ProductGrid[\s\S]*?filterable[\s\S]*?animateOnScroll[\s\S]*?paginate/);
  assert.match(contactPage, /paginationBaseHref=\{`\/\$\{locale\}\/contact-lenses`\}/);
});
