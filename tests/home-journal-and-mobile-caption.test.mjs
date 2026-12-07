import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const sections = await read('../src/components/storefront/sections.tsx');
const css = await read('../src/app/globals.css');
const home = await read('../src/components/storefront/modern-home.tsx');
const pkg = JSON.parse(await read('../package.json'));
const notes = await read('../RELEASE-NOTES-4.6.49-FA.md');

test('Journal feature reuses the same editorial split-panel structure as the face finder', () => {
  const finderStart = sections.indexOf('export function FinderBanner');
  const journalStart = sections.indexOf('export function JournalTeaser');
  const finder = sections.slice(finderStart, journalStart);
  const journal = sections.slice(journalStart);
  for (const className of ['face-guide section-wrap', 'face-guide-visual', 'face-guide-visual-shade', 'face-guide-frame', 'face-guide-edition', 'face-guide-index', 'face-guide-content', 'face-guide-kicker', 'face-guide-details', 'face-guide-action', 'face-guide-cta', 'face-guide-foot']) {
    assert.ok(finder.includes(className), `face finder should include ${className}`);
    assert.ok(journal.includes(className), `Journal should share ${className}`);
  }
  assert.match(journal, /نگاهی نزدیک‌تر/);
  assert.match(journal, /به دنیای عینک\./);
  assert.match(journal, /روایت‌هایی درباره فرم، متریال، برندها/);
  assert.match(journal, /href=\{`\/\$\{locale\}\/journal`\}/);
  assert.match(journal, /فرم و تناسب/);
  assert.match(journal, /متریال و کیفیت/);
  assert.match(journal, /نگاهی به برندها/);
  assert.match(journal, /nooreva-editorial-charcoal\.webp/);
  assert.doesNotMatch(journal, /journal-teaser/);
});

test('obsolete one-off Journal teaser CSS was removed after adopting the shared editorial panel', () => {
  assert.doesNotMatch(css, /\.journal-teaser(?:-image|-copy)?\s*\{/);
  assert.match(css, /\.face-guide\s*\{/);
  assert.match(css, /\.journal-guide\s*\{/);
});

test('seasonal hero note is inset into the image on desktop and mobile', () => {
  const finalRules = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.48'));
  assert.match(finalRules, /\.modern-hero-visual \.hero-floating-note\s*\{[\s\S]*?right:\s*clamp\(14px, 2\.4vw, 34px\) !important/);
  assert.match(finalRules, /@media \(max-width: 760px\)[\s\S]*?\.modern-hero-visual \.hero-floating-note\s*\{[\s\S]*?right:\s*16px !important[\s\S]*?left:\s*auto !important/);
});

test('mobile boutique caption uses viewport gutters and no horizontal centering transform', () => {
  const finalRules = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.48'));
  assert.match(finalRules, /@media \(max-width: 760px\)[\s\S]*?\.cinematic-entrance \.entrance-caption\s*\{[\s\S]*?left:\s*max\(14px, env\(safe-area-inset-left, 0px\)\) !important/);
  assert.match(finalRules, /right:\s*max\(14px, env\(safe-area-inset-right, 0px\)\) !important/);
  assert.match(finalRules, /width:\s*auto !important/);
  assert.match(finalRules, /transform:\s*translate3d\(0, var\(--caption-progress-y, 0px\), 0\) !important/);
  assert.doesNotMatch(finalRules, /transform:\s*translate3d\(-50%/);
});

test('homepage retains both feature panels and all links remain locale-aware', () => {
  assert.ok(home.includes('<FinderBanner locale={locale}/>'));
  assert.ok(home.includes('<JournalTeaser locale={locale}/>'));
  assert.equal(pkg.version, '4.6.50');
  assert.match(notes, /سکشن «THE JOURNAL \/ 01» با همان ساختار بصری سکشن «راهنمای انتخاب فریم»/);
  assert.match(notes, /Intro بوتیک در موبایل با فاصلهٔ فیزیکی امن از دو لبهٔ viewport قرار می‌گیرد/);
});
