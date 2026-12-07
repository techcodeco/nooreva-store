import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const home = await read('../src/components/storefront/modern-home.tsx');
const entrance = await read('../src/components/storefront/cinematic-entrance.tsx');
const homePage = await read('../src/app/[locale]/page.tsx');
const availability = await read('../src/data/mock/storefront-availability.ts');
const css = await read('../src/app/globals.css');

test('homepage scroll reveals are CSS-native rather than imperative mutation', () => {
  assert.match(home, /data-reveal/);
  assert.doesNotMatch(home, /new IntersectionObserver|classList\.add\('is-revealed'\)/);
  assert.match(css, /\.modern-storefront \[data-reveal\][\s\S]*?animation-timeline: view\(block\)/);
});

test('the homepage retains scroll-driven doors with a static closed state', () => {
  assert.match(entrance, /entrance-door-sign-brand/);
  assert.match(entrance, /availability\.status === 'closed'/);
  assert.match(entrance, /className=\{`cinematic-entrance\$\{isClosed \? ' is-closed' : ''\}`\}/);
  assert.match(entrance, /requestAnimationFrame/);
  assert.match(entrance, /ResizeObserver/);
  assert.match(entrance, /geometry\.scrollDistance/);
  assert.doesNotMatch(entrance, /window\.addEventListener\('scroll',[\s\S]*?getBoundingClientRect/);
});

test('storefront status is passed from the server page and remains localized', () => {
  assert.match(availability, /status: 'open'/);
  assert.doesNotMatch(home, /CinematicEntrance/);
  assert.match(homePage, /<CinematicEntrance locale=\{locale\} availability=\{storefrontAvailability\} \/>/);
  assert.match(entrance, /closureReason/);
});
