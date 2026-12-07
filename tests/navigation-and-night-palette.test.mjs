import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const css = await read('../src/app/globals.css');
const pkg = JSON.parse(await read('../package.json'));
const journal = await read('../src/app/[locale]/journal/page.tsx');
const pageIntro = await read('../src/components/storefront/page-intro.tsx');

test('dark theme uses the final graphite, olive and champagne palette', () => {
  const theme = css.slice(css.lastIndexOf('/* Dark mode: midnight graphite'));
  const tokens = css.slice(css.lastIndexOf('.dark {'));
  assert.match(tokens, /--bg:\s*#121713/);
  assert.match(tokens, /--surface:\s*#202922/);
  assert.match(tokens, /--surface-2:\s*#2a342c/);
  assert.match(tokens, /--text:\s*#f3f0e7/);
  assert.match(tokens, /--gold:\s*#c8a56e/);
  assert.match(theme, /\.dark \.modern-header\s*\{/);
  assert.match(theme, /\.dark \.face-guide\s*\{/);
  assert.doesNotMatch(theme, /wall-display|interactive-stand/);
});

test('desktop and mobile navigation labels use readable type sizes', () => {
  const theme = css.slice(css.lastIndexOf('/* Readable navigation typography'));
  assert.match(theme, /font-size:\s*clamp\(12px, 1vw, 13\.5px\) !important/);
  assert.match(theme, /@media \(max-width: 900px\)[\s\S]*?font-size: 14px !important/);
  assert.match(theme, /\.dark \.modern-nav > a:not\(\.nav-finder\), \.dark \.nav-shop-trigger\s*\{[^}]*color:\s*#e9e9df !important/s);
});

test('Journal route has no redundant masthead and the unused journal PageIntro copy is removed', () => {
  assert.doesNotMatch(journal, /PageIntro|NOORÉVA \/ JOURNAL|روایت‌هایی از دنیای نگاه/);
  assert.doesNotMatch(pageIntro, /NOORÉVA \/ JOURNAL|روایت‌هایی از دنیای نگاه/);
  assert.doesNotMatch(pageIntro.slice(0, pageIntro.indexOf('type Copy')), /journal/);
});

test('release version is synchronized', () => {
  assert.equal(pkg.version, '4.6.56');
});
