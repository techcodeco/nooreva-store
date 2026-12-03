import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { mockProducts } from '@/data/mock/products';
import { ProductGrid } from '@/components/storefront/product-grid';
import { localizedMetadata } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return localizedMetadata({ locale, path: '/eyewear', title: locale === 'fa' ? 'عینک‌های نوروا' : 'NOORÉVA Eyewear', description: locale === 'fa' ? 'عینک‌های طبی و آفتابی منتخب نوروا را بر اساس فرم، برند، رنگ و مشخصات فنی کشف کن.' : 'Explore considered optical and sun frames by shape, brand, color and technical specifications.' });
}

export default async function EyewearPage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  const fa = locale === 'fa';
  return <div className="page-wrap"><div className="page-hero compact"><span className="section-kicker">NOORÉVA / EYEWEAR</span><h1>{fa ? 'عینک، با نگاهی دقیق‌تر' : 'Eyewear, considered in detail'}</h1><p>{fa ? 'فریم‌های طبی و آفتابی را با توجه به فرم، متریال و جزئیات انتخاب کن.' : 'Discover optical and sun frames through their shape, materials and considered details.'}</p></div><ProductGrid products={mockProducts.filter((product) => product.status === 'published' && product.category === 'eyewear')} locale={locale} filterable/></div>;
}
