import { localizedMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { mockProducts } from '@/data/mock/products';
import { ProductGrid } from '@/components/storefront/product-grid';
import { EyewearBoutiqueEntry } from '@/components/storefront/eyewear-boutique-entry';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return localizedMetadata({
    locale,
    path: '/contact-lenses',
    title: locale === 'fa' ? 'لنزهای تماسی' : 'Contact lenses',
    description: locale === 'fa'
      ? 'لنزهای تماسی و رنگی را در فضای بوتیک NOORÉVA کشف کن.'
      : 'Discover contact and coloured lenses in the NOORÉVA boutique.',
  });
}

export default async function ContactLensesPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [localeValue, resolvedSearchParams] = await Promise.all([getLocale(), searchParams]);
  const locale = (localeValue === 'en' ? 'en' : 'fa') as 'fa' | 'en';
  const fa = locale === 'fa';
  const rawPage = Array.isArray(resolvedSearchParams.page) ? resolvedSearchParams.page[0] : resolvedSearchParams.page;
  const requestedPage = Number.parseInt(rawPage ?? '1', 10);
  const currentPage = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const rawLimit = Array.isArray(resolvedSearchParams.limit) ? resolvedSearchParams.limit[0] : resolvedSearchParams.limit;
  const requestedLimit = Number.parseInt(rawLimit ?? '20', 10);
  const pageSize = [20, 50, 100, 150, 200].includes(requestedLimit) ? requestedLimit : 20;
  const paginationParams = new URLSearchParams();
  for (const [key, value] of Object.entries(resolvedSearchParams)) {
    if (key === 'page' || value === undefined) continue;
    if (Array.isArray(value)) value.forEach((entry) => paginationParams.append(key, entry));
    else paginationParams.set(key, value);
  }
  const products = mockProducts.filter((product) => product.status === 'published' && product.category === 'contact-lens');

  return (
    <div className="page-wrap contact-lenses-page">
      <EyewearBoutiqueEntry locale={locale} category="contact-lenses" />
      <div className="notice-box contact-lenses-clinical-note">
        {fa
          ? 'اطلاعات تخصصی، دستور مصرف و مشخصات پزشکی محصولات در این نسخه نمونه است و پیش از عرضه واقعی باید توسط متخصص تأیید شود.'
          : 'Clinical specifications and usage instructions in this demo are placeholders and require professional verification before sale.'}
      </div>
      <ProductGrid
        products={products}
        locale={locale}
        filterable
        filterProfile="contact-lenses"
        animateOnScroll
        paginate
        showSinglePagePagination
        pageSize={pageSize}
        currentPage={currentPage}
        paginationBaseHref={`/${locale}/contact-lenses`}
        paginationQuery={paginationParams.toString()}
      />
    </div>
  );
}
