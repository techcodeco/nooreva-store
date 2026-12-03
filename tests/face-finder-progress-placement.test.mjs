import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const component = await readFile(new URL('../src/components/features/face-finder.tsx', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/app/globals.css', import.meta.url), 'utf8');

test('six-stage progress is rendered after the ready/status copy and camera footer', () => {
  const introIndex = component.indexOf('className="finder-intro-block"');
  const cameraStateIndex = component.indexOf("status === 'idle' && <div className=\"finder-camera-state\"");
  const cameraFooterIndex = component.indexOf('className="finder-camera-footer"');
  const progressIndex = component.indexOf('className="finder-progress"');

  assert.ok(introIndex >= 0, 'intro block exists');
  assert.ok(cameraStateIndex >= 0, 'ready state exists');
  assert.ok(cameraFooterIndex >= 0, 'camera footer and start guidance exist');
  assert.ok(progressIndex > cameraFooterIndex, 'progress must follow the ready state and camera footer');
  assert.ok(progressIndex > cameraStateIndex, 'progress must not appear above the ready state');
  assert.equal(component.indexOf('className="finder-progress"'), component.lastIndexOf('className="finder-progress"'), 'only one six-stage progress bar is rendered');
});

test('progress keeps all six scan stages and highlights the active stage', () => {
  assert.match(component, /FACE_SCAN_STEPS\.map\(\(step, index\)/);
  assert.match(component, /const active = status === 'scanning' && index === stepIndex/);
  assert.match(component, /aria-current=\{active \? 'step' : undefined\}/);
  assert.match(styles, /\.finder-camera-panel > \.finder-progress span\.active/);
  assert.match(styles, /\.finder-camera-panel > \.finder-progress span\.done/);
});
