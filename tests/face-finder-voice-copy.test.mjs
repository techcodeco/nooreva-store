import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/components/features/face-finder.tsx', import.meta.url), 'utf8');

test('voice guidance uses clear customer-facing Persian and English copy', () => {
  assert.ok(source.includes('راهنمای صوتی انجام اسکن'));
  assert.ok(source.includes('Voice guidance for the scan'));
  assert.ok(source.includes('راهنمای صوتی در این مرورگر در دسترس نیست'));
  assert.ok(source.includes('Voice guidance is unavailable here.'));
  assert.ok(!source.includes('صدای فارسی همراه پروژه · بدون نیاز به صدای دستگاه'));
  assert.ok(!source.includes('On · browser voice'));
});
