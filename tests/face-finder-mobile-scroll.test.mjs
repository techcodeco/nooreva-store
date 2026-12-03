import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const component = await readFile(new URL('../src/components/features/face-finder.tsx', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/app/globals.css', import.meta.url), 'utf8');

test('scan start scrolls the camera preview into view on desktop and mobile', () => {
  assert.match(component, /cameraVisualRef = useRef<HTMLDivElement>\(null\)/);
  assert.match(component, /ref=\{cameraVisualRef\}/);
  assert.match(component, /scrollToElement\(cameraVisualRef\.current, 'center'\)/);
  assert.match(component, /function scrollToElement\(element: HTMLElement \| null/);
  const helper = component.slice(component.indexOf('function scrollToElement'), component.indexOf('const scanCopy'));
  assert.doesNotMatch(helper, /max-width: 800px/);
});

test('completed scan scrolls to the result summary on desktop and mobile', () => {
  assert.match(component, /resultSummaryRef = useRef<HTMLDivElement>\(null\)/);
  assert.match(component, /ref=\{resultSummaryRef\}/);
  assert.match(component, /scrollToElement\(resultSummaryRef\.current, 'start'\)/);
  assert.match(component, /status !== 'complete' \|\| !shape/);
  const effectStart = component.indexOf("useEffect(() => {\n    if (status !== 'complete'");
  const effectEnd = component.indexOf('const resetScanProgress', effectStart);
  assert.ok(effectStart >= 0 && effectEnd > effectStart, 'completion scroll effect exists');
  assert.doesNotMatch(component.slice(effectStart, effectEnd), /max-width: 800px/);
});

test('compatibility table centers the detected face-shape column after scan on desktop and mobile', () => {
  assert.match(component, /matrixScrollRef = useRef<HTMLDivElement>\(null\)/);
  assert.match(component, /data-face-shape=\{faceShape\}/);
  assert.match(component, /viewport\.scrollBy\(\{ left: delta, behavior \}\)/);
  assert.match(component, /dir=\{fa \? 'rtl' : 'ltr'\}/);
  assert.match(styles, /\.finder-matrix-scroll \{ direction: ltr/);
  assert.match(styles, /\.finder-compatibility-table\[dir=\"rtl\"\] \{ direction: rtl/);
  assert.doesNotMatch(styles, /\.finder-compatibility-table \{ direction: inherit/);
});

test('mobile horizontal arrows use a shorter adaptive tail and a refined compact head', () => {
  assert.match(component, /const tailLength = Math\.min\(width \* 0\.16, 84, available\)/);
  assert.match(component, /const headLength = Math\.min\(42, Math\.max\(30, minDimension \* 0\.085\)\)/);
  assert.match(component, /const shaftRetreat = headLength \+ gap/);
  assert.match(component, /className="finder-direction-arrow-head" d=\{directionArrow\.head\}/);
  assert.match(styles, /\.finder-direction-arrow \{ stroke-width: 6\.2px; stroke-dasharray: 10 8/);
});
