import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const component = await read('../src/components/storefront/eyewear-boutique-entry.tsx');
const accessoriesPage = await read('../src/app/[locale]/accessories/page.tsx');
const css = await read('../src/app/globals.css');

test('accessories page uses the shared scroll-driven boutique entrance', () => {
  assert.match(accessoriesPage, /EyewearBoutiqueEntry locale=\{locale\} category="accessories"/);
  assert.match(component, /type BoutiqueEntryCategory = 'eyewear' \| 'contact-lenses' \| 'accessories' \| 'brands'/);
});

test('accessories reveal showcases a recognizable premium eyewear case', () => {
  assert.match(component, /function AccessoryRevealArtwork/);
  assert.match(component, /eyewear-entry-vitrine-art--accessories/);
  assert.match(component, /accessory-case-lid/);
  assert.match(component, /accessory-case-base/);
  assert.match(component, /جعبه نگهداری لوکس عینک/);
  assert.match(component, /A premium eyewear case/);
});

test('category name appears above the NOOREVA open sign on the right door', () => {
  const rightDoor = component.match(/eyewear-entry-door-right[\s\S]*?<\/div>\s*<div className="eyewear-entry-scroll-cue"/);
  assert.ok(rightDoor, 'right door markup should exist');
  assert.match(rightDoor[0], /eyewear-entry-door-category/);
  assert.match(component, /fa \? 'لنزها'/);
  assert.match(component, /fa \? 'اکسسوری‌ها'/);
  assert.match(component, /fa \? 'عینک‌ها'/);
  assert.match(rightDoor[0], /eyewear-entry-door-status-sign/);
  assert.match(rightDoor[0], /باز/);
  assert.match(rightDoor[0], /OPEN/);
  assert.ok(rightDoor[0].indexOf('eyewear-entry-door-category') < rightDoor[0].indexOf('eyewear-entry-door-status-sign'));
});

test('scroll invitation no longer uses a circular frame', () => {
  assert.match(css, /\.eyewear-entry-scroll-icon\s*\{[^}]*border:\s*0/);
  assert.match(css, /\.eyewear-entry-scroll-cue::after/);
  assert.match(css, /\.eyewear-entry-scroll-icon\s*\{[^}]*box-shadow:\s*none/);
});

test('accessories reveal has responsive sizing and reduced-motion fallback', () => {
  assert.match(css, /\.eyewear-entry--accessories \.eyewear-entry-vitrine-art--accessories/);
  assert.match(css, /@media \(max-width: 700px\)[\s\S]*?eyewear-entry--accessories/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?accessory-cleaning-cloth/);
});
