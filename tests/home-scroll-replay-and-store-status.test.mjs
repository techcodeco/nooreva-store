import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const home = await read('../src/components/storefront/modern-home.tsx');
const entrance = await read('../src/components/storefront/cinematic-entrance.tsx');
const homePage = await read('../src/app/[locale]/page.tsx');
const availability = await read('../src/data/mock/storefront-availability.ts');
const css = await read('../src/app/globals.css');

test('scroll reveal observes sections continuously and resets when they leave the viewport', () => {
  assert.match(home, /new IntersectionObserver\(\(entries\) =>/);
  assert.match(home, /if \(entry\.isIntersecting\)[\s\S]*?classList\.add\('is-revealed'\)[\s\S]*?else[\s\S]*?classList\.remove\('is-revealed'\)/);
  assert.doesNotMatch(home, /observer\.unobserve\(entry\.target\)/);
});

test('featured product section remains observed so 3D card entrance replays on every re-entry', () => {
  assert.match(home, /className="products-edit section-wrap" data-reveal/);
  assert.match(css, /\.products-edit\.is-revealed \.modern-product-entry\s*\{[\s\S]*?animation:\s*nooreva-product-arrive-3d/);
  assert.match(css, /@keyframes nooreva-product-arrive-3d/);
});

test('entrance door carries a localized OPEN or باز plaque with the brand above it', () => {
  const rightDoor = entrance.match(/<div className="entrance-door entrance-door-right">([\s\S]*?)<\/div>\s*<div className="entry-threshold"/);
  assert.ok(rightDoor, 'right entrance door should exist');
  assert.match(rightDoor[1], /entrance-door-sign-brand">NOORÉVA/);
  assert.match(rightDoor[1], /fa \? 'بسته' : 'CLOSED'/);
  assert.match(rightDoor[1], /fa \? 'باز' : 'OPEN'/);
  assert.ok(rightDoor[1].indexOf('entrance-door-sign-brand') < rightDoor[1].indexOf("fa ? 'باز' : 'OPEN'"), 'brand must be above the status label in the plaque');
});

test('the entrance can be switched to a closed maintenance state without opening on scroll', () => {
  assert.match(entrance, /availability\.status === 'closed'/);
  assert.match(entrance, /if \(shouldBeClosed\) \{[\s\S]*?--door-left-shift', '0%'[\s\S]*?--door-right-shift', '0%'/);
  assert.match(entrance, /closureReason\?\.\[locale\]/);
  assert.match(entrance, /className=\{`cinematic-entrance\$\{isClosed \? ' is-closed' : ''\}`\}/);
  assert.match(css, /\.cinematic-entrance\.is-closed \.entrance-door-left,[\s\S]*?transform: translate3d\(0,0,0\) !important/);
});

test('open storefront status is currently active and passed from the server page', () => {
  assert.match(availability, /status: 'open'/);
  assert.match(homePage, /storefrontAvailability=\{storefrontAvailability\}/);
  assert.match(home, /<CinematicEntrance locale=\{locale\} availability=\{storefrontAvailability\} \/>/);
});

test('closed-state reason is presented in localized customer-facing copy and does not show scroll prompts', () => {
  assert.match(entrance, /closureReason \|\| \(fa \? 'برای آماده‌سازی تجربه‌ای بهتر، به‌زودی بازمی‌گردیم\.'/);
  assert.match(entrance, /!isClosed \? <Link className="entrance-skip"/);
  assert.match(entrance, /{isClosed \? \(fa \? 'وضعیت بوتیک' : 'BOUTIQUE STATUS'\)/);
});
