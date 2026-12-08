import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const contactPage = fs.readFileSync('src/app/[locale]/contact-lenses/page.tsx', 'utf8');
const accessoriesPage = fs.readFileSync('src/app/[locale]/accessories/page.tsx', 'utf8');
const css = fs.readFileSync('src/app/globals.css', 'utf8');
const grid = fs.readFileSync('src/components/storefront/product-grid.tsx', 'utf8');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));

for (const [name, page, route] of [
  ['contact lenses', contactPage, '/${locale}/contact-lenses'],
  ['accessories', accessoriesPage, '/${locale}/accessories'],
]) {
  test(`${name} page reads page from App Router searchParams`, () => {
    assert.match(page, /searchParams:\s*Promise<Record<string, string \| string\[\] \| undefined>>/);
    assert.match(page, /resolvedSearchParams\.page/);
    assert.match(page, /currentPage=\{currentPage\}/);
  });

  test(`${name} page uses URL pagination with a configurable page size`, () => {
    assert.match(page, /paginate/);
    assert.match(page, /showSinglePagePagination/);
    assert.match(page, /rawLimit/);
    assert.match(page, /\[20, 50, 100, 150, 200\]/);
    assert.match(page, /pageSize=\{pageSize\}/);
    assert.ok(page.includes(`paginationBaseHref={\`${route}\`}`));
    assert.match(page, /paginationQuery=\{paginationParams\.toString\(\)\}/);
  });

  test(`${name} page preserves other query parameters and lists published products`, () => {
    assert.match(page, /if \(key === 'page' \|\| value === undefined\) continue/);
    assert.match(page, /paginationParams\.append\(key, entry\)/);
    assert.match(page, /product\.status === 'published'/);
  });
}

test('category pagination remains visible for the current one-page demo catalogue', () => {
  assert.match(grid, /showSinglePagePagination = false/);
  assert.match(grid, /totalPages > 1 \|\| showSinglePagePagination/);
});

test('category pages use a simple intro and do not render old door markup', () => {
  assert.match(contactPage, /PageIntro locale=\{locale\} kind="contact-lenses"/);
  assert.match(accessoriesPage, /PageIntro locale=\{locale\} kind="accessories"/);
  assert.doesNotMatch(contactPage + accessoriesPage, /EyewearBoutiqueEntry|eyewear-entry/);
  assert.doesNotMatch(css, /\.eyewear-entry/);
  const home = fs.readFileSync('src/components/storefront/cinematic-entrance.tsx', 'utf8');
  assert.match(home, /entrance-door-sign/);
});

test('category pagination regression test is part of the project check command', () => {
  assert.match(pkg.version, /^4\.6\.65$/);
  assert.match(pkg.scripts.check, /tests\/\*\.test\.mjs/);
});
