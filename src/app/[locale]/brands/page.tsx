import { localizedMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';
import { mockBrands } from '@/data/mock/content';
import { EyewearBoutiqueEntry } from '@/components/storefront/eyewear-boutique-entry';
import { BrandCollectionGrid } from '@/components/storefront/brand-collection-grid';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return localizedMetadata({
    locale,
    path: '/brands',
    title: locale === 'fa' ? 'برندهای منتخب نوروا' : 'Selected eyewear brands',
    description: locale === 'fa' ? 'برندهای عینک و اپتیک را در بوتیک نوروا کشف کن.' : 'Discover considered eyewear and optical brands at NOORÉVA.'
  });
}

export default async function BrandsPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [localeValue, resolvedSearchParams] = await Promise.all([getLocale(), searchParams]);
  const locale = (localeValue === 'en' ? 'en' : 'fa') as 'fa' | 'en';
  const fa = locale === 'fa';
  const rawPage = Array.isArray(resolvedSearchParams.page) ? resolvedSearchParams.page[0] : resolvedSearchParams.page;
  const requestedPage = Number.parseInt(rawPage ?? '1', 10);
  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(mockBrands.length / pageSize));
  const currentPage = Math.min(totalPages, Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1);
  const pageBrands = mockBrands.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const paginationParams = new URLSearchParams();
  for (const [key, value] of Object.entries(resolvedSearchParams)) {
    if (key === 'page' || value === undefined) continue;
    if (Array.isArray(value)) value.forEach((entry) => paginationParams.append(key, entry));
    else paginationParams.set(key, value);
  }
  const pageHref = (page: number) => {
    const params = new URLSearchParams(paginationParams);
    params.set('page', String(Math.min(totalPages, Math.max(1, page))));
    return `/${locale}/brands?${params.toString()}`;
  };
  const numberFormat = new Intl.NumberFormat(fa ? 'fa-IR' : 'en-US');

  return (
    <div className="page-wrap brands-page">
      <EyewearBoutiqueEntry locale={locale} category="brands" />
      <section className="brands-collection" aria-label={fa ? 'مجموعه برندهای منتخب' : 'Selected brand collection'}>
        <div className="brands-collection-heading">
          <span>{fa ? 'CURATED NAMES / گزیده‌ای از برندها' : 'CURATED NAMES / THE BRAND EDIT'}</span>
          <p>{fa ? 'هر برند، زبان و شخصیت منحصربه‌فرد خود را دارد.' : 'Every name carries its own language, character and point of view.'}</p>
        </div>
        <BrandCollectionGrid brands={pageBrands} locale={locale} page={currentPage} pageSize={pageSize}/>
        {totalPages > 1 && (
          <nav className="catalog-pagination brands-pagination" aria-label={fa ? 'صفحه‌بندی برندها' : 'Brand pagination'}>
            {currentPage === 1
              ? <span className="catalog-page-arrow is-disabled" aria-disabled="true"><span aria-hidden="true">{fa ? '→' : '←'}</span><span>{fa ? 'قبلی' : 'Previous'}</span></span>
              : <Link href={pageHref(currentPage - 1)} scroll={false} className="catalog-page-arrow"><span aria-hidden="true">{fa ? '→' : '←'}</span><span>{fa ? 'قبلی' : 'Previous'}</span></Link>}
            <div className="catalog-page-numbers">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <Link key={page} href={pageHref(page)} scroll={false} className={`catalog-page-number${currentPage === page ? ' is-active' : ''}`} aria-current={currentPage === page ? 'page' : undefined}>
                  {numberFormat.format(page)}
                </Link>
              ))}
            </div>
            {currentPage === totalPages
              ? <span className="catalog-page-arrow is-disabled" aria-disabled="true"><span>{fa ? 'بعدی' : 'Next'}</span><span aria-hidden="true">{fa ? '←' : '→'}</span></span>
              : <Link href={pageHref(currentPage + 1)} scroll={false} className="catalog-page-arrow"><span>{fa ? 'بعدی' : 'Next'}</span><span aria-hidden="true">{fa ? '←' : '→'}</span></Link>}
          </nav>
        )}
      </section>
    </div>
  );
}
