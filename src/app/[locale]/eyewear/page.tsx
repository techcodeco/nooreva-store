import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpLeft, ScanFace, Sun } from 'lucide-react';
import { ProductGrid } from '@/components/storefront/product-grid';
import { mockProducts } from '@/data/mock/products';

export const metadata: Metadata = {
  title: 'Eyewear | NOORÉVA',
  description: 'Explore considered optical frames and sunglasses from NOORÉVA.',
};

export default async function EyewearPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const safeLocale = locale === 'en' ? 'en' : 'fa';
  const fa = safeLocale === 'fa';
  const products = mockProducts.filter((product) => product.status === 'published' && product.category === 'eyewear');

  return (
    <div className="page-wrap eyewear-page">
      <section className="eyewear-hero" aria-labelledby="eyewear-title">
        <div className="eyewear-hero-copy">
          <span className="eyewear-hero-kicker">NOORÉVA / EYEWEAR</span>
          <h1 id="eyewear-title">{fa ? <>عینک،<br/><em>با نگاهی دقیق‌تر</em></> : <>Eyewear,<br/><em>considered in detail</em></>}</h1>
          <p>{fa ? 'از فریم‌های روزمره تا انتخاب‌های شاخص؛ فرم، متریال و رنگ را با دقتی انتخاب کن که با نگاه تو هماهنگ باشد.' : 'From everyday optical frames to defining sunglasses, explore shape, material and colour through a more considered point of view.'}</p>
          <div className="eyewear-hero-actions">
            <Link href={`/${safeLocale}/find-your-frame`} className="eyewear-primary-action"><ScanFace size={17}/>{fa ? 'پیدا کردن فریم مناسب' : 'Find your perfect frame'}<ArrowUpLeft size={15}/></Link>
            <Link href={`/${safeLocale}/explore?category=eyewear`} className="eyewear-secondary-action">{fa ? 'مشاهده مجموعه' : 'Explore the collection'}</Link>
          </div>
          <div className="eyewear-hero-signature"><span><Sun size={15}/>{fa ? 'عینک آفتابی' : 'Sun frames'}</span><i/><span>{fa ? 'فریم طبی' : 'Optical frames'}</span></div>
        </div>
        <div className="eyewear-hero-visual">
          <Image src="/images/editorial/nooreva-model.webp" alt={fa ? 'استایل عینک آفتابی در مجموعه نوروا' : 'NOORÉVA sunglasses editorial'} fill priority sizes="(max-width: 760px) 100vw, 48vw" className="eyewear-hero-photo" />
          <div className="eyewear-hero-image-shade"/>
          <div className="eyewear-image-index"><span>THE EYEWEAR EDIT</span><strong>01 — 09</strong></div>
          <div className="eyewear-hero-stamp"><span>NOORÉVA</span><small>{fa ? 'انتخابی برای نگاه تو' : 'A considered point of view'}</small></div>
        </div>
        <div className="eyewear-hero-foot"><span>{fa ? 'تناسب · متریال · شخصیت' : 'PROPORTION · MATERIAL · CHARACTER'}</span><span>NOORÉVA — OPTICAL CULTURE</span></div>
      </section>
      <ProductGrid products={products} locale={safeLocale} filterable/>
    </div>
  );
}
