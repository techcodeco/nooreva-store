import test from 'node:test';
import assert from 'node:assert/strict';
import { estimateHeadYawDegrees } from '../src/features/virtual-try-on/engine/head-pose.js';
import { selectGlassesView } from '../src/features/virtual-try-on/engine/glasses-views.js';

const WIDTH = 1280;
const HEIGHT = 720;
const CAMERA_DISTANCE = (HEIGHT * 0.5) / Math.tan(25 * Math.PI / 180);

function makeSyntheticFace(physicalYawDegrees) {
  const landmarks = new Float32Array(478 * 3);
  // Camera-space rotation has the inverse sign of the user's turn in the
  // mirrored selfie preview.
  const rotation = -physicalYawDegrees * Math.PI / 180;

  function setPoint(index, x, y, z = 0) {
    const rotatedX = Math.cos(rotation) * x + Math.sin(rotation) * z;
    const rotatedZ = -Math.sin(rotation) * x + Math.cos(rotation) * z;
    const perspective = (CAMERA_DISTANCE - rotatedZ) / CAMERA_DISTANCE;
    landmarks[index * 3] = 0.5 + rotatedX / (WIDTH * perspective);
    landmarks[index * 3 + 1] = 0.5 - y / (HEIGHT * perspective);
    landmarks[index * 3 + 2] = -rotatedZ / WIDTH;
  }

  for (const index of [33, 133, 160, 144]) setPoint(index, -170, 80);
  for (const index of [263, 362, 387, 373]) setPoint(index, 170, 80);
  setPoint(10, 0, 220);
  setPoint(152, 0, -260);
  return landmarks;
}

test('front view includes both exact three-degree boundaries', () => {
  for (const angle of [-3, 0, 3]) {
    const points = makeSyntheticFace(angle);
    const yaw = estimateHeadYawDegrees(points, WIDTH, HEIGHT);
    assert.equal(selectGlassesView(yaw), 'front', `${angle} degrees should use front view`);
  }
});

test('angles beyond three degrees select the matching side view', () => {
  for (const [angle, expected] of [[-3.1, 'left'], [-10, 'left'], [3.1, 'right'], [10, 'right']]) {
    const points = makeSyntheticFace(angle);
    const yaw = estimateHeadYawDegrees(points, WIDTH, HEIGHT);
    assert.equal(selectGlassesView(yaw), expected, `${angle} degrees should use ${expected} view`);
  }
});

test('missing or invalid yaw safely falls back to front view', () => {
  assert.equal(selectGlassesView(null), 'front');
  assert.equal(selectGlassesView(Number.NaN), 'front');
});
