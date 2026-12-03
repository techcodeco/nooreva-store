import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const audioDir = path.join(root, 'public/audio/face-finder/fa');
const component = await readFile(path.join(root, 'src/components/features/face-finder.tsx'), 'utf8');

const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex');

test('left scan step plays the semantically named left recording', () => {
  assert.match(component, /'turn-left':\s*'turn-left'/);
});

test('right scan step plays the semantically named right recording', () => {
  assert.match(component, /'turn-right':\s*'turn-right'/);
});

test('left and right audio payloads are in corrected semantic order', async () => {
  const left = await readFile(path.join(audioDir, 'turn-left.mp3'));
  const right = await readFile(path.join(audioDir, 'turn-right.mp3'));
  assert.equal(sha256(left), '81821bc5fe027211e653cc21618f2e0df71fcbd3ea2912a1fd735bbadb56d09a');
  assert.equal(sha256(right), '31c33af6589a73245b43bc8b06d2d2969d5f5d0603f961a36bd5580de0361f62');
  assert.notDeepEqual(left, right);
});
