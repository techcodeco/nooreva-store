import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (file) => readFileSync(file, 'utf8');

test('all scrollable elements use the shared NOORÉVA scrollbar palette', () => {
  const css = read('src/app/globals.css');
  assert.match(css, /--scrollbar-track:\s*#e9e3d7/);
  assert.match(css, /--scrollbar-thumb:\s*#b7a17b/);
  assert.match(css, /\.dark\s*\{[\s\S]*?--scrollbar-track:\s*#2a2924/);
  assert.match(css, /--scrollbar-thumb-hover:\s*#d7c59d/);
  assert.match(css, /\*,\s*\*::before,\s*\*::after\s*\{[\s\S]*?scrollbar-width:\s*thin/);
  assert.match(css, /scrollbar-color:\s*var\(--scrollbar-thumb\) var\(--scrollbar-track\)/);
  assert.match(css, /\*::-webkit-scrollbar-thumb:hover/);
  assert.match(css, /\*::-webkit-scrollbar-thumb:active/);
  assert.match(css, /@media \(max-width: 640px\)[\s\S]*?\*::-webkit-scrollbar/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?transition:\s*none/);
  assert.doesNotMatch(css, /scrollbar-color:\s*#[0-9a-f]{3,8}/i);
});

test('release version and notes match 4.6.33', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.version, '4.6.33');
  assert.match(read('CHANGELOG.md'), /## 4\.6\.33 — Premium global scrollbars/);
  assert.match(read('RELEASE-NOTES-4.6.33-FA.md'), /تمام نوارهای اسکرول/);
});
