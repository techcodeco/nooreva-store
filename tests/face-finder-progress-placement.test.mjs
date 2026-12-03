import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const component = await readFile(new URL('../src/components/features/face-finder.tsx', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/app/globals.css', import.meta.url), 'utf8');

test('six-stage progress stays above the camera canvas while status guidance and cancel stay below it', () => {
  const introIndex = component.indexOf('className="finder-intro-block"');
  const benefitsIndex = component.indexOf('className="finder-benefits"');
  const cameraPanelIndex = component.indexOf('className={`finder-camera-panel');
  const progressIndex = component.indexOf('className="finder-progress"');
  const cameraVisualIndex = component.indexOf('className="finder-camera-visual"');
  const cameraFooterIndex = component.indexOf('className="finder-camera-footer"');

  assert.ok(introIndex >= 0, 'intro block exists');
  assert.ok(benefitsIndex > introIndex, 'analysis feature labels are present first');
  assert.ok(cameraPanelIndex > benefitsIndex, 'camera section follows the analysis labels');
  assert.ok(progressIndex > cameraPanelIndex, 'six-stage progress is inside the camera panel');
  assert.ok(cameraVisualIndex > progressIndex, 'the six-stage progress is above the canvas/video');
  assert.ok(cameraFooterIndex > cameraVisualIndex, 'status guidance and cancel controls are below the canvas/video');
  assert.match(component, /تحلیل چندمرحله‌ای کامل شد؛ سه فرم نزدیک به چهره‌ات آماده‌اند/);
  assert.ok(component.includes("className=\"finder-camera-footer\"><span className={status === 'complete' ? 'is-success' : ''}>"), 'completion/quality guidance is rendered in the footer below the camera');
  assert.match(component, /لغو اسکن/);
  assert.equal(component.indexOf('className="finder-progress"'), component.lastIndexOf('className="finder-progress"'), 'only one six-stage progress bar is rendered');
});

test('progress keeps all six scan stages and highlights the active stage', () => {
  assert.match(component, /FACE_SCAN_STEPS\.map\(\(step, index\)/);
  assert.match(component, /const active = status === 'scanning' && index === stepIndex/);
  assert.match(component, /aria-current=\{active \? 'step' : undefined\}/);
  assert.match(styles, /\.finder-camera-panel > \.finder-progress span\.active/);
  assert.match(styles, /\.finder-camera-panel > \.finder-progress span\.done/);
});
