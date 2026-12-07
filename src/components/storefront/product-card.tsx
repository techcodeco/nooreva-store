'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ArrowUpLeft, GitCompareArrows, ScanFace, ShoppingBag, Minus, Plus, Tag, Truck } from 'lucide-react';
import { memo, useEffect, useState } from 'react';
import type { Product } from '@/types';
import { formatToman } from '@/lib/format';
import { localizeColor, localizeFrameShape } from '@/lib/product-localization';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addToCart, toggleComparison, toggleWishlist } from '@/store/features/shopping/shoppingSlice';


function ProductCardView({ product, locale }: { product: Product; locale: 'fa'|'en' }) {
  const dispatch = useAppDispatch();
  const wished = useAppSelector((state) => state.shopping.wishlist.includes(product.id));
  const compared = useAppSelector((state) => state.shopping.comparison.includes(product.id));
  const purchasableVariant = product.variants.find((variant) => variant.stock > 0);
  const quantityInCart = useAppSelector((state) => purchasableVariant
    ? state.shopping.cart.find((line) => line.productId === product.id && line.variantId === purchasableVariant.id)?.quantity ?? 0
    : 0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1500);
    return () => window.clearTimeout(timer);
  }, [added]);
  const title = product.title[locale];
  const subtitle = product.subtitle[locale];
  const fa = locale === 'fa';
  const discountPercent = product.compareAtPrice && product.compareAtPrice > product.price
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;
  const remainingStock = Math.max(0, (purchasableVariant?.stock ?? 0) - quantityInCart);
  const canAdd = Boolean(purchasableVariant && remainingStock > 0 && product.status === 'published');

  const handleAddToCart = () => {
    if (!purchasableVariant || !canAdd) return;
    dispatch(addToCart({ productId: product.id, variantId: purchasableVariant.id, quantity: Math.min(quantity, remainingStock) }));
    setAdded(true);
  };

  return <article className="product-card">
    <div className={`product-card-media${product.images[0]?.includes('/demo-tryon/') ? ' product-card-media--transparent-frame' : ''}`}>
      <Link href={`/${locale}/product/${product.slug}`} className="product-card-image" aria-label={title}>
        <Image src={product.images[0]} alt={title} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="product-main-image"/>
        {product.hoverImage && product.hoverImage !== product.images[0] && <Image src={product.hoverImage} alt={`${title} alternate view`} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="product-hover-image"/>}
      </Link>
      <button className={`product-favorite ${wished ? 'is-active' : ''}`} onClick={() => dispatch(toggleWishlist(product.id))} aria-label={wished ? (fa ? 'حذف از علاقه‌مندی‌ها' : 'Remove from wishlist') : (fa ? 'افزودن به علاقه‌مندی‌ها' : 'Add to wishlist')} aria-pressed={wished}><Heart size={23} strokeWidth={1.9} fill={wished ? 'currentColor' : 'none'}/></button>
      <div className="product-quick-actions">
        <button onClick={() => dispatch(toggleComparison(product.id))} className={compared ? 'is-active' : ''} aria-label={fa ? 'مقایسه محصول' : 'Compare product'}><GitCompareArrows size={15}/></button>
        {product.tryOnEnabled && product.variants.some((variant) => variant.tryOn.enabled && variant.tryOn.front && variant.tryOn.left && variant.tryOn.right) && <Link href={`/${locale}/product/${product.slug}#try-on`} aria-label={fa ? 'امتحان مجازی' : 'Virtual try on'}><ScanFace size={15}/></Link>}
      </div>
      <Link className="product-open" href={`/${locale}/product/${product.slug}`} aria-label={fa ? 'مشاهده محصول' : 'View product'}><ArrowUpLeft size={18}/></Link>
    </div>
    {(discountPercent > 0 || product.fastShipping || product.featured) && <div className="product-card-badges" aria-label={fa ? 'ویژگی‌های محصول' : 'Product highlights'}>
      {discountPercent > 0 && <span className="product-discount-badge"><Tag size={12}/>{fa ? `${discountPercent}٪ تخفیف` : `${discountPercent}% OFF`}</span>}
      {product.fastShipping && <span className="product-fast-shipping-badge"><Truck size={12}/>{fa ? 'ارسال سریع' : 'Fast shipping'}</span>}
      {product.featured && <span className="product-badge">{fa ? 'انتخاب نوروا' : 'NOORÉVA edit'}</span>}
    </div>}
    <div className="product-card-info">
      <div className="product-card-meta"><span>{product.brandName}</span><span>★ {product.rating.toFixed(1)}</span></div>
      <Link href={`/${locale}/product/${product.slug}`} className="product-title">{title}</Link>
      <p>{subtitle}</p>
      {(product.frameShape && product.frameShape !== '—' || (product.lensColors?.length ?? 0) > 0) && <div className="product-card-traits">{product.frameShape && product.frameShape !== '—' && <span>{localizeFrameShape(product.frameShape, locale)}</span>}{(product.lensColors ?? []).length > 0 && <span>{product.lensColors?.map((color) => localizeColor(color, locale)).join(fa ? '، ' : ' · ')}</span>}</div>}
      <div className="product-card-bottom">
        <div className="product-price-stack">
          <strong>{formatToman(product.price, locale)}</strong>
          {discountPercent > 0 && product.compareAtPrice && <del>{formatToman(product.compareAtPrice, locale)}</del>}
        </div>
        <div className="swatches" aria-label={locale === 'fa' ? 'رنگ‌های محصول' : 'Product colours'}>{product.variants.slice(0, 4).map((variant) => <span className="swatch-dot" key={variant.id} style={{ background: variant.colorHex }} title={variant.colorName[locale]} role="img" aria-label={variant.colorName[locale]}/>)}</div>
      </div>
      <div className="product-card-purchase">
        <div className="product-card-quantity" aria-label={fa ? 'تعداد خرید' : 'Purchase quantity'}>
          <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} disabled={!canAdd || quantity <= 1} aria-label={fa ? 'کم کردن تعداد' : 'Decrease quantity'}><Minus size={12}/></button>
          <output>{quantity}</output>
          <button type="button" onClick={() => setQuantity((value) => Math.min(Math.max(1, remainingStock), value + 1))} disabled={!canAdd || quantity >= remainingStock} aria-label={fa ? 'زیاد کردن تعداد' : 'Increase quantity'}><Plus size={12}/></button>
        </div>
        <button type="button" className={`product-card-add${added ? ' is-added' : ''}`} onClick={handleAddToCart} disabled={!canAdd}>
          <ShoppingBag size={14}/>
          <span>{!canAdd ? (fa ? 'ناموجود' : 'Out of stock') : added ? (fa ? 'اضافه شد' : 'Added') : (fa ? 'افزودن' : 'Add to bag')}</span>
        </button>
      </div>
      {quantityInCart > 0 && <div className="product-in-cart-note"><span><ShoppingBag size={12}/>{fa ? `در سبد خرید: ${quantityInCart.toLocaleString('fa-IR')} عدد` : `${quantityInCart} in your bag`}</span><Link href={`/${locale}/cart`}>{fa ? 'مشاهده' : 'View'} <ArrowUpLeft size={11}/></Link></div>}
    </div>
  </article>;
}

export const ProductCard = memo(ProductCardView);
