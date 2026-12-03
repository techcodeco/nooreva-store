import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { mockProducts } from '@/data/mock/products';
import { ProductGrid } from '@/components/storefront/product-grid';
import { localizedMetadata } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return localizedMetadata({ locale, path: '/lens-care', title: locale === 'fa' ? 'مراقبت از لنز' : 'Lens care essentials', description: locale === 'fa' ? 'محصولات مراقبت و نگهداری لنز را در مجموعه نوروا ببین.' : 'Discover lens-care and maintenance essentials in the NOORÉVA collection.' });
}

export default async function LensCarePage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  const fa = locale === 'fa';
  return <div className="page-wrap"><div className="page-hero compact"><span className="section-kicker">NOORÉVA / LENS CARE</span><h1>{fa ? 'مراقبت، بخشی از انتخاب است' : 'Care is part of the choice'}</h1><p>{fa ? 'محصولات نگهداری و مراقبت از لنز را در یک مجموعه مستقل ببین.' : 'Explore care and maintenance products in a dedicated collection.'}</p></div><ProductGrid products={mockProducts.filter((product) => product.status === 'published' && product.category === 'lens-care')} locale={locale} filterable/></div>;
}
