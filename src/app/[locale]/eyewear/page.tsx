import type { Metadata } from 'next';
import { ProductGrid } from '@/components/storefront/product-grid';
import { PageIntro } from '@/components/storefront/page-intro';
import { mockProducts } from '@/data/mock/products';

export const metadata: Metadata = {
  title: 'Eyewear | NOORÉVA',
  description: 'Explore considered optical frames and sunglasses from NOORÉVA.',
};

export default async function EyewearPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { locale } = await params;
  const resolvedSearchParams = await searchParams;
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
  const safeLocale = locale === 'en' ? 'en' : 'fa';
  const products = mockProducts.filter((product) => product.status === 'published' && (product.categoryType ?? product.category) === 'eyewear');

  return (
    <div className="page-wrap eyewear-page">
      <PageIntro locale={safeLocale} kind="eyewear" />
      <ProductGrid products={products} locale={safeLocale} filterable filterProfile="eyewear" animateOnScroll paginate showSinglePagePagination pageSize={pageSize} currentPage={currentPage} paginationBaseHref={`/${safeLocale}/eyewear`} paginationQuery={paginationParams.toString()} />
    </div>
  );
}
