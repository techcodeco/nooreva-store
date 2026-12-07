import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const page = fs.readFileSync('src/app/[locale]/contact-lenses/page.tsx','utf8');
const intro = fs.readFileSync('src/components/storefront/page-intro.tsx','utf8');
const css = fs.readFileSync('src/app/globals.css','utf8');

test('contact lenses page uses a localized text-only intro with a reflective quote', () => {
  assert.match(page, /PageIntro locale=\{locale\} kind="contact-lenses"/);
  assert.match(intro, /وضوحی نزدیک به نگاه تو/);
  assert.match(intro, /Clarity, close to you/);
  assert.match(intro, /natural change is the one/);
  assert.doesNotMatch(page, /EyewearBoutiqueEntry/);
});

test('inner page door CSS and its unused reveal class have been removed', () => {
  assert.doesNotMatch(css, /\.eyewear-entry/);
  assert.doesNotMatch(css, /eyewear-entry-door|eyewear-entry-vitrine/);
});
