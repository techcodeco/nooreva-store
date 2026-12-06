import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { serviceDetails, getServiceDetailById, getServiceDetailBySlug } from '../src/data/mock/service-details.ts';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const servicesPage = await read('../src/app/[locale]/services/page.tsx');
const detailPage = await read('../src/app/[locale]/services/[slug]/page.tsx');
const entrance = await read('../src/components/storefront/eyewear-boutique-entry.tsx');
const css = await read('../src/app/globals.css');
const sitemap = await read('../src/app/sitemap.ts');

test('all active service concepts have their own stable detail route', () => {
  assert.equal(serviceDetails.length, 3);
  assert.deepEqual(serviceDetails.map((service) => service.slug), ['frame-consultation', 'virtual-try-on', 'personal-shopping']);
  for (const service of serviceDetails) {
    assert.ok(getServiceDetailById(service.id));
    assert.equal(getServiceDetailBySlug(service.slug)?.id, service.id);
    assert.ok(service.benefits.length >= 3);
    assert.ok(service.steps.length >= 3);
    assert.ok(service.ctaHref.startsWith('/'));
  }
});

test('service cards link to their matching dedicated page and show a clear details action', () => {
  assert.match(servicesPage, /getServiceDetailById\(service\.id\)/);
  assert.match(servicesPage, /href=\{`\/\$\{locale\}\/services\/\$\{detail\.slug\}`\}/);
  assert.match(servicesPage, /مشاهدهٔ جزئیات خدمت/);
  assert.match(servicesPage, /EXPLORE THIS SERVICE/);
  assert.match(servicesPage, /className="service-card"/);
  assert.match(servicesPage, /EyewearBoutiqueEntry locale=\{locale\} category="service"/);
});

test('dedicated service pages are statically generated and have localized metadata', () => {
  assert.match(detailPage, /generateStaticParams/);
  assert.match(detailPage, /serviceDetails[\s\S]*?\.filter\(\(detail\) => mockServices\.some/);
  assert.match(detailPage, /localizedMetadata/);
  assert.match(detailPage, /detail\.lead\[locale\]/);
  assert.match(detailPage, /item\.active/);
});

test('service detail template includes benefits, a guided flow and a contextual action', () => {
  assert.match(detailPage, /service-detail-benefit-grid/);
  assert.match(detailPage, /detail\.benefits\.map/);
  assert.match(detailPage, /service-detail-step-list/);
  assert.match(detailPage, /detail\.steps\.map/);
  assert.match(detailPage, /detail\.ctaHref/);
  assert.match(detailPage, /EyewearBoutiqueEntry locale=\{locale\} category="service"/);
});

test('service intro alone uses a handshake emblem and does not replace category artwork', () => {
  assert.match(entrance, /import \{ Handshake, UserRound \} from 'lucide-react'/);
  assert.match(entrance, /isService \? \(/);
  assert.match(entrance, /eyewear-entry-vitrine--service/);
  assert.match(entrance, /<Handshake size=\{154\} strokeWidth=\{1\.05\}\/>/);
  assert.match(entrance, /service-gesture-arch/);
  assert.match(entrance, /service-arch-outer/);
  assert.match(entrance, /GUIDANCE FOR A CONSIDERED CHOICE/);
  assert.doesNotMatch(entrance, /service-gesture-orbit|service-gesture-spark/);
  const serviceDoorCopy = entrance.slice(entrance.indexOf('eyewear-entry-door-copy-right'));
  assert.doesNotMatch(serviceDoorCopy, /serviceContent\?\.title/);
  assert.match(entrance, /isContactLenses \?/);
  assert.match(entrance, /eyewear-entry-vitrine-art--brands/);
  assert.match(css, /\.eyewear-entry--service \.eyewear-entry-vitrine--service/);
  assert.match(css, /service-handshake-float/);
  assert.match(css, /\.service-gesture-arch \{ position: absolute; z-index: 0; left: 50%; top: 50%/);
  assert.match(css, /\.service-gesture-arch \.service-arch-outer/);
  assert.doesNotMatch(css, /service-gesture-orbit|service-orbit-turn/);
});

test('service card and handshake motion respect reduced-motion preferences', () => {
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.service-card-grid \.service-card/);
  assert.match(css, /\.service-gesture-icon \{ animation: none !important/);
});

test('service detail pages are included in the sitemap for both locales', () => {
  assert.match(sitemap, /getServiceDetailById/);
  assert.match(sitemap, /\/services\/\$\{detail\.slug\}/);
  assert.match(sitemap, /mockServices\.filter\(\(service\)=>service\.active\)/);
});
