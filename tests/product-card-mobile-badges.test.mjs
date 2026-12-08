import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const card = await read('../src/components/storefront/product-card.tsx');
const css = await read('../src/app/globals.css');
const pkg = JSON.parse(await read('../package.json'));
const notes = await read('../RELEASE-NOTES-4.6.49-FA.md');

const mediaEnd = card.indexOf('</div>', card.indexOf('className={`product-card-media'));
const badgeStart = card.indexOf('className="product-card-badges"');
const infoStart = card.indexOf('className="product-card-info"');

test('product badges are a sibling of media, not layered over product photography', () => {
  assert.ok(mediaEnd > -1 && badgeStart > mediaEnd && infoStart > badgeStart);
  assert.match(card, /\(discountPercent > 0 \|\| product\.fastShipping \|\| product\.featured\) && <div className="product-card-badges"/);
});

test('mobile badges render in normal flow between the image and product details', () => {
  const mobileRules = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.49'));
  assert.match(mobileRules, /@media \(max-width: 700px\)[\s\S]*?\.product-card-badges\s*\{[\s\S]*?position: relative !important/);
  assert.match(mobileRules, /\.product-card-badges\s*\{[\s\S]*?flex-direction: row[\s\S]*?flex-wrap: wrap/);
  assert.match(mobileRules, /\.product-card-info\s*\{\s*padding-top: 7px/);
});

test('desktop retains the badge overlay position near the image upper corner', () => {
  const latestRules = css.slice(css.lastIndexOf('/* NOORÉVA 4.6.49'));
  assert.match(latestRules, /\.product-card-badges\s*\{\s*top: 18px;\s*inset-inline-start: 18px/);
  assert.match(latestRules, /@media \(max-width: 700px\)[\s\S]*?top: auto !important[\s\S]*?inset-inline-start: auto !important/);
});

test('badge release version and documentation are synchronized', () => {
  assert.equal(pkg.version, '4.6.71');
  assert.match(notes, /Badgeهای تخفیف، ارسال سریع و انتخاب نوروا از روی عکس محصول خارج شدند/);
  assert.match(notes, /در دسکتاپ موقعیت قبلی Badgeها روی گوشهٔ تصویر حفظ شده است/);
});
