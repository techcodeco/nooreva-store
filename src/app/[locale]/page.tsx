import { getLocale } from 'next-intl/server';
import { mockProducts } from '@/data/mock/products';
import { localizedMetadata } from '@/lib/metadata';
import { ModernHome } from '@/components/storefront/modern-home';
import { CinematicEntrance } from '@/components/storefront/cinematic-entrance';
import type { Metadata } from 'next';
import { storefrontAvailability } from '@/data/mock/storefront-availability';

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return localizedMetadata({
    locale,
    title: locale === 'fa' ? 'نوروا؛ بوتیک آنلاین عینک' : 'NOORÉVA — Eyewear, styled differently',
    description: locale === 'fa'
      ? 'عینک آفتابی، فریم طبی، لنز تماسی و اکسسوری را در بوتیک آنلاین نوروا کشف کن؛ انتخابی دقیق برای هر نگاه.'
      : 'Discover sunglasses, optical frames, contact lenses and accessories in the NOORÉVA online eyewear boutique.'
  });
}

export default async function HomePage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  return <>
    <CinematicEntrance locale={locale} availability={storefrontAvailability} />
    <ModernHome locale={locale} products={mockProducts.filter((product) => product.status === 'published')} />
  </>;
}
