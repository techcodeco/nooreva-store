import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { mockBrands } from '@/data/mock/content';
import { mockProducts } from '@/data/mock/products';
import { ProductGrid } from '@/components/storefront/product-grid';
import { localizedMetadata } from '@/lib/metadata';
import { PageIntro } from '@/components/storefront/page-intro';
import type { Locale } from '@/types';

export async function generateStaticParams() { return mockBrands.map((brand) => ({ slug: brand.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const brand = mockBrands.find((item) => item.slug === slug);
  if (!brand) return { title: 'Brand not found', robots: { index: false, follow: false } };
  const locale = (await getLocale()) as Locale;
  return localizedMetadata({ locale, path: `/brand/${brand.slug}`, title: `${brand.name} | NOORÉVA`, description: brand.description[locale] });
}
export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = mockBrands.find((item) => item.slug === slug);
  if (!brand) notFound();
  const locale = (await getLocale()) as Locale;
  const products = mockProducts.filter((product) => product.brandId === brand.id && product.status === 'published');
  return <div className="page-wrap"><PageIntro locale={locale} kind="brand-detail" eyebrow={`NOORÉVA / ${brand.name.toUpperCase()}`} title={brand.name} description={brand.description[locale]}/><ProductGrid products={products} locale={locale}/></div>;
}
