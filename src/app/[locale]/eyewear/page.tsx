import type { Metadata } from 'next';
import { ProductGrid } from '@/components/storefront/product-grid';
import { EyewearBoutiqueEntry } from '@/components/storefront/eyewear-boutique-entry';
import { mockProducts } from '@/data/mock/products';

export const metadata: Metadata = {
  title: 'Eyewear | NOORÉVA',
  description: 'Explore considered optical frames and sunglasses from NOORÉVA.',
};

export default async function EyewearPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const safeLocale = locale === 'en' ? 'en' : 'fa';
  const products = mockProducts.filter((product) => product.status === 'published' && product.category === 'eyewear');

  return (
    <div className="page-wrap eyewear-page">
      <EyewearBoutiqueEntry locale={safeLocale} />
      <ProductGrid products={products} locale={safeLocale} filterable />
    </div>
  );
}
