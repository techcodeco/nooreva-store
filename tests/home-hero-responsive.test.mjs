import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const component = readFileSync(new URL('../src/components/storefront/modern-home.tsx', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/app/globals.css', import.meta.url), 'utf8');

function selectorBlock(selector, source = css) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = source.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`));
  assert.ok(match, `Expected CSS selector ${selector}`);
  return match[1];
}

test('home hero index remains a semantic section marker', () => {
  assert.match(component, /className="hero-side-index" role="img" aria-label=\{fa \? 'بخش ۱ از ۴' : 'Section 1 of 4'\}/);
  assert.ok(component.includes('<span>01</span><i/><span>04</span>'));
});

test('desktop index is compact, vertical and anchored inside the image', () => {
  const block = selectorBlock('.hero-side-index');
  assert.match(block, /inset-inline-end:\s*clamp\(/);
  assert.match(block, /inset-inline-start:\s*auto/);
  assert.match(block, /inline-size:\s*46px/);
  assert.match(block, /block-size:\s*92px/);
  assert.match(block, /flex-direction:\s*column/);
  assert.match(block, /backdrop-filter:\s*blur\(14px\)/);
  assert.doesNotMatch(block, /inset-inline-end:\s*-35px/);
});

test('mobile index uses logical positioning without conflicting physical offsets', () => {
  const rules = [...css.matchAll(/\.hero-side-index\s*\{([^}]*)\}/g)];
  assert.ok(rules.length >= 2, 'base and mobile hero index rules should exist');
  const mobileBlock = rules.at(-1)[1];
  assert.match(mobileBlock, /inset-inline-end:\s*10px/);
  assert.match(mobileBlock, /inset-inline-start:\s*auto/);
  assert.match(mobileBlock, /inline-size:\s*40px/);
  assert.match(mobileBlock, /block-size:\s*78px/);
  assert.doesNotMatch(mobileBlock, /\bright\s*:|\bleft\s*:/);
});
