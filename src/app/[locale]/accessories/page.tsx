import { localizedMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { mockProducts } from '@/data/mock/products';
import { ProductGrid } from '@/components/storefront/product-grid';
import { PageIntro } from '@/components/storefront/page-intro';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return localizedMetadata({
    locale,
    path: '/accessories',
    title: locale === 'fa' ? 'لوازم جانبی و مراقبت' : 'Accessories & care',
    description: locale === 'fa'
      ? 'جعبه عینک، بند، اسپری و محصولات مراقبت از لنز را در نوروا ببین.'
      : 'Discover eyewear accessories and lens-care essentials at NOORÉVA.',
  });
}

export default async function AccessoriesPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [localeValue, resolvedSearchParams] = await Promise.all([getLocale(), searchParams]);
  const locale = (localeValue === 'en' ? 'en' : 'fa') as 'fa' | 'en';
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
  const products = mockProducts.filter((product) =>
    product.status === 'published' && ((product.categoryType ?? product.category) === 'accessory' || (product.categoryType ?? product.category) === 'lens-care'),
  );

  return (
    <div className="page-wrap accessories-page">
      <PageIntro locale={locale} kind="accessories" />
      <ProductGrid
        products={products}
        locale={locale}
        filterable
        filterProfile="accessories"
        paginate
        showSinglePagePagination
        pageSize={pageSize}
        currentPage={currentPage}
        paginationBaseHref={`/${locale}/accessories`}
        paginationQuery={paginationParams.toString()}
      />
    </div>
  );
}
