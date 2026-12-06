'use client';
import { useMemo, useState, type CSSProperties } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addToCart, toggleComparison, toggleWishlist } from '@/store/features/shopping/shoppingSlice';
import type { Product } from '@/types';
import { formatToman } from '@/lib/format';
import { Heart, GitCompareArrows, ScanFace, ShoppingBag, Check } from 'lucide-react';

const TryOnModal = dynamic(() => import('@/features/virtual-try-on/try-on-modal').then((module) => module.TryOnModal), { ssr: false });

export function ProductDetailActions({ product, locale }: { product: Product; locale: 'fa'|'en' }) {
  const fa = locale === 'fa';
  const dispatch = useAppDispatch();
  const wished = useAppSelector((state)=>state.shopping.wishlist.includes(product.id));
  const compared = useAppSelector((state)=>state.shopping.comparison.includes(product.id));
  const quantityInCart = useAppSelector((state) => state.shopping.cart.find((line) => line.productId === product.id && line.variantId === variantId)?.quantity ?? 0);
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? '');
  const [quantity, setQuantity] = useState(1);
  const [showTryOn,setShowTryOn] = useState(false);
  const activeVariant = useMemo(()=>product.variants.find((v)=>v.id===variantId),[product.variants,variantId]);
  const tryOnAvailable = Boolean(product.tryOnEnabled && activeVariant?.tryOn.enabled && activeVariant.tryOn.front && activeVariant.tryOn.left && activeVariant.tryOn.right);
  return <div className="product-detail-actions">
    <div className="detail-price-row"><strong>{formatToman(product.price,locale)}</strong>{product.compareAtPrice && <del>{formatToman(product.compareAtPrice,locale)}</del>}</div>
    <div className="variant-selector"><div className="field-heading"><strong>{fa?'رنگ انتخابی':'Selected color'}</strong><span>{activeVariant?.colorName[locale]}</span></div><div className="variant-swatches">{product.variants.map((variant)=><button key={variant.id} onClick={()=>setVariantId(variant.id)} className={variantId===variant.id?'selected':''} style={{'--swatch':variant.colorHex} as CSSProperties} aria-label={variant.colorName[locale]} title={variant.colorName[locale]}><i/></button>)}</div></div>
    <div className="quantity-row"><span>{fa?'تعداد برای افزودن':'Quantity to add'}</span><div className="quantity-control"><button type="button" onClick={()=>setQuantity(Math.max(1,quantity-1))} disabled={quantity<=1} aria-label={fa?'کم کردن تعداد':'Decrease quantity'}>−</button><output>{quantity}</output><button type="button" onClick={()=>setQuantity(quantity+1)} aria-label={fa?'زیاد کردن تعداد':'Increase quantity'}>+</button></div></div>
    {quantityInCart > 0 && <div className="product-detail-in-cart"><ShoppingBag size={14}/><span>{fa ? `${quantityInCart.toLocaleString('fa-IR')} عدد از این محصول در سبد خرید توست.` : `${quantityInCart} of this item already in your bag.`}</span><Link href={`/${locale}/cart`}>{fa ? 'مشاهده سبد' : 'View bag'}</Link></div>}
    <div className="purchase-actions"><button className="button button-dark" onClick={()=>activeVariant && dispatch(addToCart({productId:product.id,variantId:activeVariant.id,quantity}))}><ShoppingBag size={17}/>{fa?'افزودن به سبد خرید':'Add to bag'}</button><button className={`button button-outline icon-action ${wished?'is-active':''}`} onClick={()=>dispatch(toggleWishlist(product.id))} aria-label="Wishlist"><Heart size={18} fill={wished?'currentColor':'none'}/></button></div>
    <button className={`button button-tryon full ${tryOnAvailable?'':'is-disabled'}`} disabled={!tryOnAvailable} onClick={()=>setShowTryOn(true)}><ScanFace size={18}/>{fa?'امتحان این عینک به‌صورت مجازی':'Try these frames virtually'}{!tryOnAvailable && <small>{fa?'برای این رنگ آماده نیست':'Unavailable for this color'}</small>}</button>
    <button className={`compare-line ${compared?'active':''}`} onClick={()=>dispatch(toggleComparison(product.id))}><GitCompareArrows size={16}/>{compared?(fa?'حذف از مقایسه':'Remove from compare'):(fa?'افزودن به مقایسه':'Add to compare')}</button>
    {activeVariant && <div className="stock-note"><Check size={14}/>{activeVariant.stock > 0 ? (fa?`${activeVariant.stock} عدد موجود در نمونه فروشگاه`:`${activeVariant.stock} demo units available`) : (fa?'ناموجود':'Out of stock')}</div>}
    {showTryOn && <TryOnModal product={product} initialVariantId={variantId} locale={locale} onClose={()=>setShowTryOn(false)}/>}
  </div>;
}
