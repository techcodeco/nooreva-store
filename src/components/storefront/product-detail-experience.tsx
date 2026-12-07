'use client';

import { useMemo, useState } from 'react';
import type { Locale, Product } from '@/types';
import { ProductGallery } from './product-gallery';
import { ProductDetailActions } from './product-detail-actions';
import { Tag, Truck } from 'lucide-react';

export function ProductDetailExperience({ product, locale }: { product: Product; locale: Locale }) {
  const fa = locale === 'fa';
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? '');
  const activeVariant = useMemo(
    () => product.variants.find((variant) => variant.id === variantId) ?? product.variants[0],
    [product.variants, variantId],
  );
  // Keep the selected variant's lead image first, then append the product's
  // additional editorial/detail angles so a single variant photo never hides
  // the rest of the product gallery.
  const activeImages = Array.from(new Set([...(activeVariant?.images ?? []), ...product.images]));
  const discountPercent = product.compareAtPrice && product.compareAtPrice > product.price
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  return <div className="product-detail-layout">
    <ProductGallery
      images={activeImages}
      title={product.title[locale]}
      locale={locale}
      selectedVariantLabel={activeVariant?.colorName[locale]}
    />
    <div className="product-detail-info">
      <span className="section-kicker">{product.brandName.toUpperCase()} / {product.category.toUpperCase()}</span>
      <div className="product-detail-title-row">
        <h1>{product.title[locale]}</h1>
        {(discountPercent > 0 || product.fastShipping || product.featured) && <div className="product-detail-badges" aria-label={fa ? 'ویژگی‌های محصول' : 'Product highlights'}>
          {discountPercent > 0 && <span className="product-discount-badge"><Tag size={12}/>{locale === 'fa' ? `${discountPercent.toLocaleString('fa-IR')}٪ تخفیف` : `${discountPercent}% OFF`}</span>}
          {product.fastShipping && <span className="product-fast-shipping-badge"><Truck size={12}/>{fa ? 'ارسال سریع' : 'Fast shipping'}</span>}
          {product.featured && <span className="product-badge">{fa ? 'انتخاب نوروا' : 'NOORÉVA edit'}</span>}
        </div>}
      </div>
      <p className="product-subtitle">{product.subtitle[locale]}</p>
      <ProductDetailActions product={product} locale={locale} variantId={activeVariant?.id ?? ''} onVariantChange={setVariantId}/>
    </div>
  </div>;
}
