import { access, readFile, readdir } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const root = process.cwd();
const required = [
  'public/images/boutique/nooreva-exterior.webp',
  'public/images/boutique/nooreva-interior.webp',
  'public/images/editorial/nooreva-model.webp',
  'public/images/editorial/nooreva-face-finder.webp',
  'public/images/editorial/nooreva-editorial-ivory.webp',
  'public/images/editorial/nooreva-editorial-charcoal.webp',
  'public/images/archive-assets/gold-aviator-angle-reference.webp',
  'public/images/archive-assets/black-sunglasses-cutout-reference.webp',
  'public/images/archive-assets/black-sunglasses-reference.jpg',
  'public/images/products/nooreva-studio.webp',
  'public/images/products/nooreva-black-cat-eye.webp',
  'public/images/products/nooreva-gold-round.webp',
  'public/images/products/aura-contact-hazel.svg',
  'public/images/products/nooreva-case.svg',
  'public/images/products/nooreva-lens-care.svg',
  'public/demo-tryon/sunglasses-front.webp',
  'public/demo-tryon/sunglasses-left.webp',
  'public/demo-tryon/sunglasses-right.webp'
];

const missing = [];
for (const file of required) {
  try { await access(resolve(root, file)); }
  catch { missing.push(file); }
}

const scan = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await scan(path));
    else if (/\.(tsx?|jsx?)$/i.test(entry.name)) files.push(path);
  }
  return files;
};

const sourceFiles = await scan(resolve(root, 'src'));
const remoteImageRefs = [];
for (const file of sourceFiles) {
  const content = await readFile(file, 'utf8');
  if (/https?:\/\/(?:images\.unsplash\.com|source\.unsplash\.com|images\.pexels\.com)/i.test(content)) {
    remoteImageRefs.push(file.replace(`${root}/`, ''));
  }
}

if (missing.length || remoteImageRefs.length) {
  if (missing.length) console.error('Missing local assets:', missing.join(', '));
  if (remoteImageRefs.length) console.error('Remote stock-image references found in:', remoteImageRefs.join(', '));
  process.exitCode = 1;
} else {
  console.log(`Local asset check passed: ${required.length} required assets exist; no remote stock-image URLs found in ${sourceFiles.length} source files.`);
}
