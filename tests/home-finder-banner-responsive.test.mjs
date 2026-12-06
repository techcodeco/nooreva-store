import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const sections = await read('../src/components/storefront/sections.tsx');
const css = await read('../src/app/globals.css');
const modernHome = await read('../src/components/storefront/modern-home.tsx');

test('finder banner uses a responsive editorial portrait with a localized accessible description', () => {
  assert.match(sections, /finder-image-frame/);
  assert.match(sections, /finder-image-index/);
  assert.match(sections, /finder-image-caption/);
  assert.match(sections, /alt=\{fa \? 'مدلی با عینک آفتابی مشکی در عکاسی ادیتوریال نوروا'/);
  assert.match(sections, /sizes="\(max-width: 700px\) 100vw, \(max-width: 1024px\) 100vw, 50vw"/);
  assert.match(sections, /id="finder-banner-title"/);
  assert.match(sections, /aria-labelledby="finder-banner-title"/);
  assert.match(modernHome, /<FinderBanner locale=\{locale\}\/>/);
});

test('face finder banner is stacked below desktop and keeps a square uncropped portrait on mobile', () => {
  const mobileRules = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.15'));
  assert.match(mobileRules, /@media \(max-width: 1024px\)[\s\S]*?\.finder-banner\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)/);
  assert.match(mobileRules, /@media \(max-width: 700px\)[\s\S]*?\.finder-image\s*\{[^}]*aspect-ratio:\s*1 \/ 1/);
  assert.match(mobileRules, /\.finder-image img\s*\{[^}]*object-position:\s*50% 35%/);
  assert.match(mobileRules, /\.finder-cta\s*\{[^}]*width:\s*100%/);
});

test('inner-page intro doors are narrower on tablet and mobile without touching homepage entrance', () => {
  const mobileRules = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.15'));
  assert.match(mobileRules, /@media \(max-width: 900px\)[\s\S]*?\.eyewear-entry \.eyewear-entry-door\s*\{[^}]*width:\s*37%/);
  assert.match(mobileRules, /@media \(max-width: 700px\)[\s\S]*?\.eyewear-entry \.eyewear-entry-door\s*\{[^}]*width:\s*35%/);
  assert.match(mobileRules, /@media \(max-width: 390px\)[\s\S]*?\.eyewear-entry \.eyewear-entry-door\s*\{[^}]*width:\s*33%/);
  assert.doesNotMatch(mobileRules, /\.cinematic-entrance/);
});
