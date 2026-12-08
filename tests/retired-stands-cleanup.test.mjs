import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, access, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = resolve(new URL('..', import.meta.url).pathname);
const cleanupScript = fileURLToPath(new URL('../scripts/cleanup-retired-stands.mjs', import.meta.url));
const packageJson = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));

async function pathExists(path) {
  try { await access(path); return true; } catch { return false; }
}

test('Stands is absent from the source routes and PageIntro kinds', async () => {
  const routeFolders = [
    join(root, 'src/app/[locale]/stands'),
    join(root, 'src/app/stands'),
  ];
  for (const route of routeFolders) assert.equal(await pathExists(route), false);

  const intro = await readFile(join(root, 'src/components/storefront/page-intro.tsx'), 'utf8');
  assert.doesNotMatch(intro, /stands|kind\s*[:=]\s*['"]stand/i);
});

test('predev and prebuild remove stale Stands source and generated-route artifacts before Next runs', async () => {
  const pkg = packageJson.scripts;
  assert.match(pkg.predev, /cleanup-retired-stands\.mjs\s*&&/);
  assert.match(pkg.prebuild, /cleanup-retired-stands\.mjs\s*&&/);

  const fixture = await mkdtemp(join(tmpdir(), 'noreva-retired-stands-'));
  try {
    const stalePaths = [
      'src/app/[locale]/stands/page.tsx',
      '.next/types/app/[locale]/stands/page.ts',
      '.next/dev/types/validator.ts',
      '.next/server/app/[locale]/stands/route.js',
    ];
    for (const stalePath of stalePaths) {
      const target = join(fixture, stalePath);
      await mkdir(join(target, '..'), { recursive: true });
      await import('node:fs/promises').then(({ writeFile }) => writeFile(target, '// stale route'));
    }

    const result = spawnSync(process.execPath, [cleanupScript], { cwd: fixture, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr || result.stdout);
    for (const stalePath of stalePaths) {
      const folder = stalePath.slice(0, stalePath.lastIndexOf('/'));
      assert.equal(await pathExists(join(fixture, folder)), false, `${folder} should be removed`);
    }
  } finally {
    await rm(fixture, { recursive: true, force: true });
  }
});

test('release version is synchronized', () => {
  assert.equal(packageJson.version, '4.6.71');
});
