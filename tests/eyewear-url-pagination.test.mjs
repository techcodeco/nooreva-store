import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const grid = fs.readFileSync('src/components/storefront/product-grid.tsx', 'utf8');
const page = fs.readFileSync('src/app/[locale]/eyewear/page.tsx', 'utf8');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));

test('eyewear page reads the current page from the App Router searchParams', () => {
  assert.match(page, /searchParams:\s*Promise<Record<string, string \| string\[\] \| undefined>>/);
  assert.match(page, /resolvedSearchParams\.page/);
  assert.match(page, /currentPage=\{currentPage\}/);
});

test('pagination does not keep a local JavaScript current-page state', () => {
  assert.doesNotMatch(grid, /useState\(1\).*currentPage|setCurrentPage/);
  assert.doesNotMatch(grid, /const changePage\s*=/);
  assert.match(grid, /currentPage\?: number/);
});

test('pagination navigation uses URL links and the page query parameter', () => {
  assert.match(grid, /import Link from 'next\/link'/);
  assert.match(grid, /params\.set\('page', String\(/);
  assert.match(grid, /<Link key=\{page\} href=\{pageHref\(page\)\}/);
  assert.match(grid, /<Link href=\{pageHref\(safePage \+ 1\)\}/);
  assert.match(grid, /<Link href=\{pageHref\(safePage - 1\)\}/);
});

test('pagination retains existing query parameters for future filter and API integration', () => {
  assert.match(page, /if \(key === 'page' \|\| value === undefined\) continue/);
  assert.match(page, /paginationParams\.append\(key, entry\)/);
  assert.match(grid, /new URLSearchParams\(paginationQuery\)/);
});

test('pagination still slices the requested result page and marks it accessibly', () => {
  assert.match(grid, /visible\.slice\(\(safePage - 1\) \* pageSize, safePage \* pageSize\)/);
  assert.match(grid, /aria-current=\{safePage === page \? 'page' : undefined\}/);
});

test('URL pagination test is included in the project check command', () => {
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
  assert.match(pkg.scripts.check, /test:eyewear-url-pagination/);
});
