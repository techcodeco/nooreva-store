'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ArrowUpLeft, GitCompareArrows, ScanFace } from 'lucide-react';
import { memo } from 'react';
import type { Product } from '@/types';
import { formatToman } from '@/lib/format';
import { localizeColor, localizeFrameShape } from '@/lib/product-localization';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleComparison, toggleWishlist } from '@/store/features/shopping/shoppingSlice';

function ProductCardView({ product, locale }: { product: Product; locale: 'fa'|'en' }) {
  const dispatch = useAppDispatch();
  const wished = useAppSelector((state) => state.shopping.wishlist.includes(product.id));
  const compared = useAppSelector((state) => state.shopping.comparison.includes(product.id));
  const title = product.title[locale];
  const subtitle = product.subtitle[locale];
  return <article className="product-card">
    <div className={`product-card-media${product.images[0]?.includes('/demo-tryon/') ? ' product-card-media--transparent-frame' : ''}`}>
      <Link href={`/${locale}/product/${product.slug}`} className="product-card-image" aria-label={title}>
        <Image src={product.images[0]} alt={title} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="product-main-image"/>
        {product.hoverImage && product.hoverImage !== product.images[0] && <Image src={product.hoverImage} alt={`${title} alternate view`} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="product-hover-image"/>}
      </Link>
      {product.featured && <span className="product-badge">{locale === 'fa' ? 'انتخاب نوروا' : 'NOORÉVA edit'}</span>}
      <button className={`product-favorite ${wished ? 'is-active' : ''}`} onClick={() => dispatch(toggleWishlist(product.id))} aria-label="Toggle wishlist"><Heart size={17} fill={wished ? 'currentColor' : 'none'}/></button>
      <div className="product-quick-actions">
        <button onClick={() => dispatch(toggleComparison(product.id))} className={compared ? 'is-active' : ''} aria-label="Compare"><GitCompareArrows size={15}/></button>
        {product.tryOnEnabled && product.variants.some((variant) => variant.tryOn.enabled && variant.tryOn.front && variant.tryOn.left && variant.tryOn.right) && <Link href={`/${locale}/product/${product.slug}#try-on`} aria-label="Virtual try on"><ScanFace size={15}/></Link>}
      </div>
      <Link className="product-open" href={`/${locale}/product/${product.slug}`} aria-label={locale === 'fa' ? 'مشاهده محصول' : 'View product'}><ArrowUpLeft size={18}/></Link>
    </div>
    <div className="product-card-info">
      <div className="product-card-meta"><span>{product.brandName}</span><span>★ {product.rating.toFixed(1)}</span></div>
      <Link href={`/${locale}/product/${product.slug}`} className="product-title">{title}</Link>
      <p>{subtitle}</p>
      {(product.frameShape && product.frameShape !== '—' || (product.lensColors?.length ?? 0) > 0) && <div className="product-card-traits">{product.frameShape && product.frameShape !== '—' && <span>{localizeFrameShape(product.frameShape, locale)}</span>}{(product.lensColors ?? []).length > 0 && <span>{product.lensColors?.map((color) => localizeColor(color, locale)).join(locale === 'fa' ? '، ' : ' · ')}</span>}</div>}
      <div className="product-card-bottom"><strong>{formatToman(product.price, locale)}</strong><div className="swatches">{product.variants.slice(0, 4).map((variant) => <i key={variant.id} style={{ background: variant.colorHex }} title={variant.colorName[locale]} aria-label={variant.colorName[locale]}/>)}</div></div>
    </div>
  </article>;
}

export const ProductCard = memo(ProductCardView);
