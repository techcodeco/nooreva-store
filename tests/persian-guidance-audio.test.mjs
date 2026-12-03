import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const audioDirectory = path.join(projectRoot, 'public/audio/face-finder/fa');
const componentPath = path.join(projectRoot, 'src/components/features/face-finder.tsx');
const requiredClips = [
  'front.mp3', 'turn-left.mp3', 'turn-right.mp3', 'look-up.mp3',
  'look-down.mp3', 'position-face.mp3', 'move-closer.mp3', 'move-back.mp3'
];

test('all eight bundled Persian guidance recordings exist and contain MP3 data', async () => {
  const files = (await readdir(audioDirectory)).filter((file) => file.endsWith('.mp3')).sort();
  assert.deepEqual(files, [...requiredClips].sort());
  for (const file of requiredClips) {
    const filePath = path.join(audioDirectory, file);
    const details = await stat(filePath);
    const bytes = await readFile(filePath);
    assert.ok(details.size > 8_000, `${file} should not be empty or a placeholder`);
    assert.equal(bytes.toString('ascii', 0, 3), 'ID3', `${file} should have an MP3 ID3 header`);
  }
});

test('every scan stage is connected to its local Persian clip', async () => {
  const source = await readFile(componentPath, 'utf8');
  for (const mapping of [
    "front: 'front'", "'turn-left': 'turn-left'", "'turn-right': 'turn-right'",
    "'look-up': 'look-up'", "'look-down': 'look-down'", "recenter: 'front'"
  ]) assert.ok(source.includes(mapping), `missing step audio mapping: ${mapping}`);
});

test('position and distance warnings are connected to local Persian clips', async () => {
  const source = await readFile(componentPath, 'utf8');
  for (const mapping of [
    "'find-face': 'position-face'", "'center-face': 'position-face'",
    "'face-camera': 'position-face'", "'level-head': 'position-face'",
    "'move-closer': 'move-closer'", "'move-back': 'move-back'"
  ]) assert.ok(source.includes(mapping), `missing quality audio mapping: ${mapping}`);
});

test('Persian voice availability does not depend on SpeechSynthesis', async () => {
  const source = await readFile(componentPath, 'utf8');
  assert.match(source, /const canGuide = fa \|\| canSpeak/);
  assert.match(source, /if \(fa\) playPersianClip\(clip\)/);
  assert.match(source, /new Audio\(`\/audio\/face-finder\/fa\/\$\{clip\}\.mp3`\)/);
});

test('English browser speech remains enabled as the non-Persian path', async () => {
  const source = await readFile(componentPath, 'utf8');
  assert.match(source, /else speakInstruction\(text, force\)/);
  assert.match(source, /utterance\.lang = 'en-US'/);
});

test('voice guidance can stop the active clip during cancel and resource release', async () => {
  const source = await readFile(componentPath, 'utf8');
  assert.match(source, /const stopGuidancePlayback = useCallback/);
  assert.match(source, /active\.pause\(\)/);
  assert.match(source, /const releaseResources = useCallback\(\(\) => \{\s*stopGuidancePlayback\(\)/);
  assert.match(source, /if \(!next\) \{\s*stopGuidancePlayback\(\)/);
});
