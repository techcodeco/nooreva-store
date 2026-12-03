import test from 'node:test';
import assert from 'node:assert/strict';
import { FRAME_STYLE_COMPATIBILITY, isFrameStyleCompatible, getFrameStyleKey } from '../src/features/face-finder/frame-style-compatibility.ts';

const expected = {
  aviator: 9,
  wayfarer: 5,
  clubmaster: 5,
  round: 5,
  oval: 5,
  butterfly: 4,
  shield: 9,
  rectangle: 4,
  square: 3,
  oversized: 4
};

test('the compatibility matrix includes all ten frame families from the supplied image', () => {
  assert.deepEqual(Object.keys(FRAME_STYLE_COMPATIBILITY), Object.keys(expected));
  for (const [style, count] of Object.entries(expected)) assert.equal(FRAME_STYLE_COMPATIBILITY[style].length, count);
});

test('frame styles are mapped from product catalogue labels', () => {
  assert.equal(getFrameStyleKey('Aviator'), 'aviator');
  assert.equal(getFrameStyleKey('Round'), 'round');
  assert.equal(getFrameStyleKey('Square'), 'square');
  assert.equal(getFrameStyleKey('Cat-eye'), 'butterfly');
  assert.equal(getFrameStyleKey('Butterfly'), 'butterfly');
  assert.equal(getFrameStyleKey('Wayfarer'), 'wayfarer');
  assert.equal(getFrameStyleKey('Clubmaster'), 'clubmaster');
  assert.equal(getFrameStyleKey('Oval'), 'oval');
  assert.equal(getFrameStyleKey('Shield'), 'shield');
  assert.equal(getFrameStyleKey('Oversized'), 'oversized');
  assert.equal(getFrameStyleKey('Rectangle'), 'rectangle');
});

test("the supplied matrix marks aviator and shield as suitable across all nine face groups", () => {
  const shapes = ['rounded-rectangle','rectangle','round','square','inverted-triangle','heart','diamond','triangle','oval'];
  for (const shape of shapes) {
    assert.equal(isFrameStyleCompatible('aviator', shape), true);
    assert.equal(isFrameStyleCompatible('shield', shape), true);
  }
});

test('selected negative and positive matrix cells match the supplied chart', () => {
  assert.equal(isFrameStyleCompatible('wayfarer', 'round'), false);
  assert.equal(isFrameStyleCompatible('wayfarer', 'oval'), true);
  assert.equal(isFrameStyleCompatible('butterfly', 'heart'), true);
  assert.equal(isFrameStyleCompatible('square', 'inverted-triangle'), true);
  assert.equal(isFrameStyleCompatible('square', 'diamond'), false);
});

test('all 90 compatibility cells are transcribed from the supplied reference image', () => {
  const expectedMatrix = {
    aviator: ['rounded-rectangle','rectangle','round','square','inverted-triangle','heart','diamond','triangle','oval'],
    wayfarer: ['rounded-rectangle','rectangle','square','inverted-triangle','oval'],
    clubmaster: ['rounded-rectangle','rectangle','square','triangle','oval'],
    round: ['rounded-rectangle','rectangle','square','inverted-triangle','diamond'],
    oval: ['rounded-rectangle','rectangle','square','diamond','triangle'],
    butterfly: ['round','square','heart','oval'],
    shield: ['rounded-rectangle','rectangle','round','square','inverted-triangle','heart','diamond','triangle','oval'],
    rectangle: ['round','heart','triangle','oval'],
    square: ['round','inverted-triangle','oval'],
    oversized: ['rounded-rectangle','rectangle','square','oval']
  };
  assert.deepEqual(FRAME_STYLE_COMPATIBILITY, expectedMatrix);
});
