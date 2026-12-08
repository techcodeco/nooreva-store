import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { mockProducts } from '@/data/mock/products';
import { ProductGrid } from '@/components/storefront/product-grid';
import { localizedMetadata } from '@/lib/metadata';
import { PageIntro } from '@/components/storefront/page-intro';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return localizedMetadata({ locale, path: '/lens-care', title: locale === 'fa' ? 'مراقبت از لنز' : 'Lens care essentials', description: locale === 'fa' ? 'محصولات مراقبت و نگهداری لنز را در مجموعه نوروا ببین.' : 'Discover lens-care and maintenance essentials in the NOORÉVA collection.' });
}

export default async function LensCarePage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  return <div className="page-wrap"><PageIntro locale={locale} kind="lens-care"/><ProductGrid products={mockProducts.filter((product) => product.status === 'published' && (product.categoryType ?? product.category) === 'lens-care')} locale={locale} filterable/></div>;
}
