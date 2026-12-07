import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const page = await read('../src/app/[locale]/accessories/page.tsx');
const intro = await read('../src/components/storefront/page-intro.tsx');
const grid = await read('../src/components/storefront/product-grid.tsx');

test('accessories uses a simple contextual intro and keeps the accessory catalogue', () => {
  assert.match(page, /PageIntro locale=\{locale\} kind="accessories"/);
  assert.match(intro, /Small details, lasting difference/);
  assert.match(intro, /جزئیات کوچک، تفاوتی ماندگار/);
  assert.match(page, /filterProfile="accessories"/);
  assert.match(grid, /filterProfile === 'accessories'/);
  assert.doesNotMatch(page, /EyewearBoutiqueEntry/);
});
