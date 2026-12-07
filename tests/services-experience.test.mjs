import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { serviceDetails, getServiceDetailById, getServiceDetailBySlug } from '../src/data/mock/service-details.ts';
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const servicesPage = await read('../src/app/[locale]/services/page.tsx');
const detailPage = await read('../src/app/[locale]/services/[slug]/page.tsx');
const intro = await read('../src/components/storefront/page-intro.tsx');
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

test('service list and detail pages use localized simple intros with contextual quote copy', () => {
  assert.match(servicesPage, /PageIntro locale=\{locale\} kind="services"/);
  assert.match(detailPage, /PageIntro locale=\{locale\} kind="services"/);
  assert.match(intro, /Thoughtful guidance at every step/);
  assert.match(intro, /انتخاب بهتر، با پرسیدن سؤال درست آغاز می‌شود/);
  assert.doesNotMatch(servicesPage + detailPage, /EyewearBoutiqueEntry/);
});

test('service cards link to active detail routes and include benefits, steps and contextual actions', () => {
  assert.match(servicesPage, /getServiceDetailById\(service\.id\)/);
  assert.match(servicesPage, /href=\{`\/\$\{locale\}\/services\/\$\{detail\.slug\}`\}/);
  assert.match(detailPage, /generateStaticParams/);
  assert.match(detailPage, /service-detail-benefit-grid/);
  assert.match(detailPage, /detail\.benefits\.map/);
  assert.match(detailPage, /service-detail-step-list/);
  assert.match(detailPage, /detail\.steps\.map/);
  assert.match(sitemap, /getServiceDetailById/);
});
