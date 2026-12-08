import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const css = await read('../src/app/globals.css');
const packageJson = JSON.parse(await read('../package.json'));
const changelog = await read('../CHANGELOG.md');
const releaseNotes = await read('../RELEASE-NOTES-4.6.53-FA.md');
const editorialNotes = await read('../RELEASE-NOTES-4.6.48-FA.md');

test('old inner-page door selectors are removed while simple intro styles remain', () => {
  assert.doesNotMatch(css, /\.eyewear-entry/);
  assert.match(css, /\.page-intro\s*\{/);
  assert.match(css, /\.page-intro-quote\s*\{/);
});

test('homepage doors remain isolated and Journal skips its redundant intro', async () => {
  const journal = await read('../src/app/[locale]/journal/page.tsx');
  const home = await read('../src/components/storefront/modern-home.tsx');
  const entrance = await read('../src/components/storefront/cinematic-entrance.tsx');
  assert.doesNotMatch(journal, /PageIntro|NOORÉVA \/ JOURNAL|روایت‌هایی از دنیای نگاه/);
  assert.match(journal, /journal-library-wrap/);
  assert.match(home, /modern-storefront/);
  assert.match(entrance, /cinematic-entrance/);
  assert.doesNotMatch(journal, /eyewear-entry|CinematicEntrance/);
});

test('version and release notes are synchronized', () => {
  assert.equal(packageJson.version, '4.6.65');
  assert.match(changelog, /## 4\.6\.49 — Mobile product badge placement/);
  assert.match(editorialNotes, /سکشن «THE JOURNAL \/ 01» با همان ساختار بصری سکشن «راهنمای انتخاب فریم»/);
  assert.match(editorialNotes, /برچسب «فصل تازه، نگاه تازه»/);
  assert.match(editorialNotes, /Intro بوتیک در موبایل با فاصلهٔ فیزیکی امن از دو لبهٔ viewport قرار می‌گیرد/);
  assert.match(releaseNotes, /منوی افقی کامل در تمام عرض‌های بزرگ‌تر از ۹۰۰ پیکسل/);
  assert.match(releaseNotes, /پایه‌های سه‌بعدی از صحنهٔ Virtual Store نیز برداشته شدند/);
});


test('all public inner routes use the simple PageIntro and only the homepage mounts cinematic doors', async () => {
  const routes = [
    '../src/app/[locale]/eyewear/page.tsx', '../src/app/[locale]/accessories/page.tsx',
    '../src/app/[locale]/contact-lenses/page.tsx', '../src/app/[locale]/brands/page.tsx',
    '../src/app/[locale]/services/page.tsx',
    '../src/app/[locale]/faq/page.tsx',
    '../src/app/[locale]/lens-care/page.tsx', '../src/app/[locale]/contact/page.tsx',
    '../src/app/[locale]/compare/page.tsx', '../src/app/[locale]/privacy/page.tsx',
    '../src/app/[locale]/terms/page.tsx', '../src/app/[locale]/virtual-store/page.tsx'
  ];
  for (const route of routes) {
    const source = await read(route);
    assert.match(source, /PageIntro|CompareView|VirtualStore/, `${route} should use the simple intro directly or through its view`);
    assert.doesNotMatch(source, /CinematicEntrance|eyewear-entry|page-hero/);
  }
  const journal = await read('../src/app/[locale]/journal/page.tsx');
  assert.doesNotMatch(journal, /PageIntro|kind="journal"/);
  const homePage = await read('../src/app/[locale]/page.tsx');
  assert.match(homePage, /CinematicEntrance/);
});
