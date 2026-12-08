import test from 'node:test';
import assert from 'node:assert/strict';
import { inferProductCategoryType } from '../src/lib/admin-categories.ts';

test('category type is inferred from the English category code without a type selector', () => {
  assert.equal(inferProductCategoryType('contact-lens'), 'contact-lens');
  assert.equal(inferProductCategoryType('contact-lenses'), 'contact-lens');
  assert.equal(inferProductCategoryType('lens-care'), 'lens-care');
  assert.equal(inferProductCategoryType('lens-cleaning'), 'lens-care');
  assert.equal(inferProductCategoryType('accessory'), 'accessory');
  assert.equal(inferProductCategoryType('glasses-case'), 'accessory');
  assert.equal(inferProductCategoryType('sunglasses'), 'eyewear');
});
