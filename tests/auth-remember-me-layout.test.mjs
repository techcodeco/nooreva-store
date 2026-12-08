import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (path) => readFileSync(resolve(process.cwd(), path), 'utf8');

test('login remember-me label stays on one line with a compact custom checkbox', () => {
  const auth = read('src/components/storefront/auth-panel.tsx');
  const css = read('src/app/globals.css');

  assert.match(auth, /className="checkbox-line" htmlFor="auth-remember"/);
  assert.match(auth, /id="auth-remember" type="checkbox"/);
  assert.match(auth, /<span>\{fa\?'مرا به خاطر بسپار':'Remember me'\}<\/span>/);

  assert.match(css, /\.auth-form \.auth-inline \.checkbox-line[^}]*white-space:nowrap/);
  assert.match(css, /\.auth-form \.auth-inline \.checkbox-line span[^}]*white-space:nowrap/);
  assert.match(css, /\.auth-form \.auth-inline \.checkbox-line input\[type="checkbox"\][^}]*appearance:none/);
  assert.match(css, /\.auth-form \.auth-inline \.checkbox-line input\[type="checkbox"\][^}]*width:16px/);
  assert.match(css, /\.auth-form \.auth-inline \.checkbox-line input\[type="checkbox"\][^}]*height:16px/);
  assert.match(css, /\.auth-form \.auth-inline \.checkbox-line input\[type="checkbox"\]:checked/);
  assert.match(css, /\.auth-form \.auth-inline \.checkbox-line input\[type="checkbox"\]:focus-visible/);
});
