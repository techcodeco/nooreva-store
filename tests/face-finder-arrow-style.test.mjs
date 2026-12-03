import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const component = await readFile(new URL('../src/components/features/face-finder.tsx', import.meta.url), 'utf8');
const css = await readFile(new URL('../src/app/globals.css', import.meta.url), 'utf8');

test('direction arrow uses a larger independent curved head placed ahead of the shaft', () => {
  assert.match(component, /const headLength = Math\.min\(42, Math\.max\(30, minDimension \* 0\.085\)\)/);
  assert.match(component, /const headHalfWidth = Math\.min\(29, Math\.max\(21, minDimension \* 0\.058\)\)/);
  assert.match(component, /const gap = Math\.min\(10, Math\.max\(7, minDimension \* 0\.018\)\)/);
  assert.match(component, /const shaftRetreat = headLength \+ gap/);
  assert.match(component, /className="finder-direction-arrow" d=\{directionArrow\.shaft\}/);
  assert.match(component, /className="finder-direction-arrow-head" d=\{directionArrow\.head\}/);
  assert.doesNotMatch(component, /markerEnd=|markerWidth=|M0 0 L22 11 L0 22 Z/);
});

test('horizontal guide arrows have a capped shorter tail', () => {
  assert.match(component, /Math\.min\(width \* 0\.16, 84, available\)/);
  assert.doesNotMatch(component, /width \* 0\.34/);
});

test('mobile arrows use balanced stroke weight and restrained glow', () => {
  assert.match(css, /\.finder-direction-arrow \{ stroke-width: 6\.2px; stroke-dasharray: 10 8;/);
  assert.match(css, /\.finder-direction-arrow-head \{ stroke-width: 7\.4px;/);
  assert.doesNotMatch(css, /\.finder-direction-arrow \{ stroke-width: 8px; stroke-dasharray: 14 9;/);
});
