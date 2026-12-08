import { existsSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

// The Stands page was retired. Remove stale route folders left behind when a
// new project ZIP is extracted over an older working directory on Windows.
const retiredRoutes = [
  'src/app/[locale]/stands',
  'src/app/stands',
  '.next/types/app/[locale]/stands',
  // Next.js dev writes a route validator containing imports for every route.
  // If the Stands page was deleted after a dev session, that validator can
  // survive in an existing Windows checkout and break the next production
  // TypeScript pass even after the route folder itself has been removed.
  '.next/dev/types',
  '.next/types/app/stands',
  '.next/server/app/[locale]/stands',
  '.next/server/app/stands',
];

const removed = [];
for (const relativePath of retiredRoutes) {
  const absolutePath = resolve(process.cwd(), relativePath);
  if (!existsSync(absolutePath)) continue;
  rmSync(absolutePath, { recursive: true, force: true });
  removed.push(relativePath);
}

if (removed.length > 0) {
  console.log(`Removed retired Stands route artifacts: ${removed.join(', ')}`);
} else {
  console.log('No retired Stands route artifacts found.');
}
