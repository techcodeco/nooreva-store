import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const css = await read('../src/app/globals.css');
const header = await read('../src/components/layout/site-header.tsx');
const pkg = JSON.parse(await read('../package.json'));
const notes = await read('../RELEASE-NOTES-4.6.49-FA.md');

test('homepage boutique caption stays left, narrow and internally padded on desktop', () => {
  const finalRules = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.48'));
  assert.match(finalRules, /left:\s*clamp\(18px, 3vw, 46px\) !important/);
  assert.match(finalRules, /width:\s*clamp\(300px, 32vw, 410px\) !important/);
  assert.match(finalRules, /max-width:\s*calc\(50% - 64px\) !important/);
  assert.match(finalRules, /padding:\s*clamp\(18px, 2\.1vw, 28px\) clamp\(20px, 2\.4vw, 32px\) !important/);
  assert.match(finalRules, /overflow-wrap:\s*break-word/);
});

test('shop dropdown contains the frame guide card and preserves its semantic link', () => {
  assert.match(header, /className="mega-menu-feature"/);
  assert.match(header, /فریم مناسب خودت را پیدا کن/);
  assert.match(header, /href=\{`\/\$\{locale\}\/find-your-frame`\}/);
});

test('frame guide card keeps readable colors in normal, hover, focus and active states', () => {
  const dropdownRules = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.47'), css.lastIndexOf('/* NOORÉVA 4.6.48'));
  assert.match(dropdownRules, /\.modern-nav \.mega-menu-feature strong \{ color: #23372e !important; \}/);
  assert.match(dropdownRules, /\.modern-nav \.mega-menu-feature a:hover,[\s\S]*?color: #211b14 !important/);
  assert.match(dropdownRules, /\.dark \.modern-nav \.mega-menu-feature strong \{ color: #fbf4e9 !important; \}/);
  assert.match(dropdownRules, /\.dark \.modern-nav \.mega-menu-feature a:hover,[\s\S]*?color: #17130f !important/);
});

test('package version and release notes are synchronized', () => {
  assert.equal(pkg.version, '4.6.65');
  assert.match(notes, /Intro بوتیک در موبایل/);
  assert.match(notes, /حاشیهٔ امن دستگاه/);
});
