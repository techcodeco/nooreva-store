import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { mockProducts } from '@/data/mock/products';
import { ProductDetailActions } from '@/components/storefront/product-detail-actions';
import { ProductCard } from '@/components/storefront/product-card';
import { ProductGallery } from '@/components/storefront/product-gallery';
import { ProductReviews } from '@/components/storefront/product-reviews';
import type { Locale } from '@/types';
import { localizeAudience, localizeColor, localizeFaceShape, localizeFrameShape, localizeSpecValue } from '@/lib/product-localization';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://noreva.example';

export async function generateStaticParams() {
  return mockProducts.filter((product) => product.status === 'published').map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = mockProducts.find((item) => item.slug === slug && item.status === 'published');
  if (!product) return { title: 'Product not found', robots: { index: false, follow: false } };
  const locale = (await getLocale()) as Locale;
  const otherLocale = locale === 'fa' ? 'en' : 'fa';
  return {
    title: product.seo?.title[locale] || product.title[locale],
    description: product.seo?.description[locale] || product.description[locale],
    alternates: {
      canonical: `${siteUrl}/${locale}/product/${product.slug}`,
      languages: {
        fa: `${siteUrl}/fa/product/${product.slug}`,
        en: `${siteUrl}/en/product/${product.slug}`
      }
    },
    openGraph: {
      type: 'website',
      title: product.seo?.title[locale] || product.title[locale],
      description: product.seo?.description[locale] || product.description[locale],
      images: [{ url: product.images[0], alt: product.title[locale] }]
    },
    other: { 'x-default-locale': otherLocale }
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = mockProducts.find((item) => item.slug === slug && item.status === 'published');
  if (!product) notFound();
  const locale = (await getLocale()) as Locale;
  const fa = locale === 'fa';
  const title = product.title[locale];
  const related = mockProducts.filter((item) => item.id !== product.id && item.category === product.category && item.status === 'published').slice(0, 3);
  const collectionHref = product.category === 'contact-lens' ? `/${locale}/contact-lenses` : product.category === 'accessory' || product.category === 'lens-care' ? `/${locale}/accessories` : `/${locale}/eyewear`;
  const collectionLabel = product.category === 'contact-lens' ? (fa ? 'لنزهای تماسی' : 'Contact lenses') : product.category === 'accessory' || product.category === 'lens-care' ? (fa ? 'اکسسوری و مراقبت' : 'Accessories & care') : (fa ? 'عینک‌ها' : 'Eyewear');
  const stock = product.variants.reduce((sum, variant) => sum + variant.stock, 0);
  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: title,
    description: product.description[locale],
    image: product.images,
    sku: product.variants[0]?.sku,
    brand: { '@type': 'Brand', name: product.brandName },
    aggregateRating: product.reviewCount > 0 ? {
      '@type': 'AggregateRating', ratingValue: product.rating, reviewCount: product.reviewCount
    } : undefined,
    offers: {
      '@type': 'Offer',
      url: `${siteUrl}/${locale}/product/${product.slug}`,
      priceCurrency: 'IRR',
      price: Math.round(product.price * 10),
      availability: stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock'
    }
  };

  const specEntries: Array<[string, string | number | string[]]> = Object.entries(product.specs)
    .filter((entry): entry is [string, string | number | string[]] => entry[1] !== undefined);
  if (product.frameShape && product.frameShape !== '—') specEntries.push(['frameShape', product.frameShape]);
  if (product.lensColors?.length) specEntries.push(['lensColors', product.lensColors]);

  return (
    <div className="page-wrap product-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd).replace(/</g, '\\u003c') }}/>
      <div className="breadcrumbs"><Link href={`/${locale}`}>{fa ? 'خانه' : 'Home'}</Link><span>/</span><Link href={collectionHref}>{collectionLabel}</Link><span>/</span><span>{title}</span></div>
      <div className="product-detail-layout">
        <ProductGallery images={product.images} title={title} locale={locale}/>
        <div className="product-detail-info">
          <span className="section-kicker">{product.brandName.toUpperCase()} / {product.category.toUpperCase()}</span>
          <h1>{title}</h1>
          <p className="product-subtitle">{product.subtitle[locale]}</p>
          <ProductDetailActions product={product} locale={locale}/>
          <div className="product-description">
            <h3>{fa ? 'درباره محصول' : 'About the product'}</h3><p>{product.description[locale]}</p>
            <h3>{fa ? 'ویژگی‌ها' : 'Features'}</h3><ul>{product.features[locale].map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </div>
          <div className="product-fit-notes">
            <span>{fa ? 'مناسب برای' : 'Designed for'}</span>
            <strong>{localizeAudience(product.audience, locale)}</strong>
            <small>{fa ? 'فرم‌های پیشنهادی صورت: ' : 'Suggested face shapes: '}{product.suitableFaceShapes.length ? product.suitableFaceShapes.map((shape) => localizeFaceShape(shape, locale)).join(' · ') : (fa ? 'بدون محدودیت تعریف‌شده' : 'Not specified')}</small>
          </div>
          <div className="product-specs">
            <h3>{fa ? 'مشخصات فنی' : 'Specifications'}</h3>
            {specEntries.map(([key, value]) => {

              const labels: Record<string, { fa: string; en: string }> = {
                lensWidth: { fa: 'عرض عدسی', en: 'Lens width' }, lensHeight: { fa: 'ارتفاع عدسی', en: 'Lens height' }, bridgeWidth: { fa: 'عرض پل بینی', en: 'Bridge width' }, templeLength: { fa: 'طول دسته', en: 'Temple length' }, frameWidth: { fa: 'عرض کلی فریم', en: 'Frame width' }, weight: { fa: 'وزن', en: 'Weight' }, frameMaterial: { fa: 'جنس فریم', en: 'Frame material' }, lensMaterial: { fa: 'جنس لنز', en: 'Lens material' }, hingeType: { fa: 'نوع لولا', en: 'Hinge type' }, lensFeatures: { fa: 'ویژگی‌های لنز', en: 'Lens features' }, uvProtection: { fa: 'محافظت UV', en: 'UV protection' }, frameShape: { fa: 'نوع فریم', en: 'Frame shape' }, lensColors: { fa: 'رنگ لنز', en: 'Lens colours' }
              };
              const unit = ['lensWidth','lensHeight','bridgeWidth','templeLength','frameWidth'].includes(key) ? ' mm' : key === 'weight' ? ' g' : '';
              return <div key={key}><span>{labels[key]?.[locale] ?? key}</span><strong>{key === 'frameShape' ? localizeFrameShape(String(value), locale) : key === 'lensColors' ? (value as string[]).map((color) => localizeColor(color, locale)).join(fa ? '، ' : ', ') : `${localizeSpecValue(key, value, locale)}${unit}`}</strong></div>;
            })}
          </div>
        </div>
      </div>
      <ProductReviews locale={locale} rating={product.rating} reviewCount={product.reviewCount}/>
      {related.length > 0 && <section className="featured-section"><div className="section-heading"><div><span className="section-kicker">YOU MAY ALSO LIKE</span><h2>{fa ? 'شاید این‌ها را هم بپسندی' : 'You may also like'}</h2></div></div><div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} locale={locale}/>)}</div></section>}
    </div>
  );
}
