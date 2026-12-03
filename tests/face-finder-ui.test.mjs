import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/components/features/face-finder.tsx', import.meta.url), 'utf8');

test('face finder does not expose backend or scan-stage implementation details in the result UI', () => {
  assert.doesNotMatch(source, /پردازش:\\s*\\$\\{backend\\}/);
  assert.doesNotMatch(source, /Processing:\\s*\\$\\{backend\\}/);
  assert.doesNotMatch(source, /۶ مرحله بررسی شد|6 scan stages checked/);
});

test('face finder keeps the user-facing result and retry actions', () => {
  assert.match(source, /نزدیک‌ترین فرم هندسی/);
  assert.match(source, /سه فرم نزدیک به چهره تو/);
  assert.match(source, /تحلیل دوباره/);
});
