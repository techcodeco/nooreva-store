import { localizedMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';
import { mockProducts } from '@/data/mock/products';
import { InteractiveProductStand } from '@/components/features/interactive-product-stand';
import { ArrowUpLeft } from 'lucide-react';
import { EyewearBoutiqueEntry } from '@/components/storefront/eyewear-boutique-entry';
import { ScrollReplayReveal } from '@/components/storefront/scroll-replay-reveal';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return localizedMetadata({ locale, path: '/stands', title: locale === 'fa' ? 'استندهای نوروا' : 'The NOORÉVA stands', description: locale === 'fa' ? 'استندهای منتخب نوروا و فریم‌های شاخص را در تجربه‌ای بوتیکی کشف کن.' : 'Discover curated NOORÉVA stands and signature frames in a boutique experience.' });
}

export default async function StandsPage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  const fa = locale === 'fa';
  const items = [
    { label: fa ? 'استند کلاسیک' : 'The classic stand', title: fa ? 'فرم‌های ماندگار' : 'Timeless forms', image: '/demo-tryon/sunglasses-front.webp', product: mockProducts[0] },
    { label: fa ? 'استند معاصر' : 'The contemporary stand', title: fa ? 'نگاه تازه' : 'A new perspective', image: '/images/products/nooreva-gold-round.webp', product: mockProducts[1] },
    { label: fa ? 'استند آفتاب' : 'The sun edit', title: fa ? 'برای روزهای روشن' : 'For brighter days', image: '/images/products/nooreva-black-cat-eye.webp', product: mockProducts[2] }
  ];
  const eyewear = mockProducts.filter((product) => product.status === 'published' && product.category === 'eyewear');
  return (
    <div className="page-wrap stands-page">
      <EyewearBoutiqueEntry locale={locale} category="stands" />
      <InteractiveProductStand locale={locale} products={eyewear}/>
      <ScrollReplayReveal className="stands-collection-reveal">
        <section className="stands-collection-section">
          <div className="section-heading"><div><span className="section-kicker">THE CURATED EDITS</span><h2>{fa ? 'سه انتخاب، سه شخصیت' : 'Three edits, three characters'}</h2></div></div>
          <div className="stands-grid">
            {items.map((item, index) => <article className="stand-card" key={item.label}>
              <div className="stand-image"><Image src={item.image} alt={item.title} fill sizes="(max-width:700px) 100vw, 33vw"/><span>0{index + 1} / DISPLAY</span></div>
              <div className="stand-copy"><small>{item.label}</small><h2>{item.title}</h2><p>{item.product.subtitle[locale]}</p><Link href={`/${locale}/product/${item.product.slug}`} className="text-link">{fa ? 'مشاهده انتخاب' : 'View selection'} <ArrowUpLeft size={16}/></Link></div>
            </article>)}
          </div>
        </section>
      </ScrollReplayReveal>
    </div>
  );
}
