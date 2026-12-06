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

test('category door title is unframed and more prominent', () => {
  const category = css.match(/\.eyewear-entry-door-category\s*\{([^}]*)\}/)?.[1] ?? '';
  assert.match(category, /border:\s*0/);
  assert.match(category, /background:\s*transparent/);
  assert.match(category, /box-shadow:\s*none/);
  assert.match(category, /font:\s*800/);
  assert.match(category, /top:\s*42%/);
});

test('category title occupies the former OPEN-sign position without a status plaque', () => {
  const category = css.match(/\.eyewear-entry-door-category\s*\{([^}]*)\}/)?.[1] ?? '';
  assert.match(category, /top:\s*42%/);
  assert.doesNotMatch(css, /\.eyewear-entry-door-status-sign/);
  const component = fs.readFileSync('src/components/storefront/eyewear-boutique-entry.tsx', 'utf8');
  assert.doesNotMatch(component, /eyewear-entry-door-status-sign|The boutique is open/);
  const home = fs.readFileSync('src/components/storefront/cinematic-entrance.tsx', 'utf8');
  assert.match(home, /entrance-door-sign/);
  assert.match(home, /fa \? 'باز' : 'OPEN'/);
});

test('category pagination regression test is part of the project check command', () => {
  assert.match(pkg.version, /^4\.6\.28$/);
  assert.match(pkg.scripts.check, /tests\/\*\.test\.mjs/);
});
