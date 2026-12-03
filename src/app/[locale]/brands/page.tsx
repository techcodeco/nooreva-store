import { localizedMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';
import { mockBrands } from '@/data/mock/content';
import { ArrowUpLeft } from 'lucide-react';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return localizedMetadata({
    locale,
    path: '/brands',
    title: locale === 'fa' ? 'برندهای منتخب نوروا' : 'Selected eyewear brands',
    description: locale === 'fa' ? 'برندهای عینک و اپتیک را در بوتیک نوروا کشف کن.' : 'Discover considered eyewear and optical brands at NOORÉVA.'
  });
}

export default async function BrandsPage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  const fa = locale === 'fa';
  return <div className="page-wrap"><div className="page-hero"><span className="section-kicker">THE MAKERS</span><h1>{fa ? 'برندهایی با نگاه متفاوت' : 'Makers with a point of view'}</h1><p>{fa ? 'گزیده‌ای از برندهای شناخته‌شده و انتخاب‌های نوروا.' : 'A considered selection of established names and NOORÉVA exclusives.'}</p></div><div className="brand-grid">{mockBrands.map((brand, index) => <Link className="brand-card" href={`/${locale}/brand/${brand.slug}`} key={brand.id}><span className="brand-index">0{index + 1}</span><h2>{brand.name}</h2><p>{brand.description[locale]}</p><span className="brand-count">{brand.productCount} {fa ? 'محصول' : 'products'}</span><ArrowUpLeft size={18}/></Link>)}</div></div>;
}
