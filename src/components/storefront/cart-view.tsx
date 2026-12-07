'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo } from 'react';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { removeFromCart, setQuantity } from '@/store/features/shopping/shoppingSlice';
import { formatToman } from '@/lib/format';
import { mockProducts } from '@/data/mock/products';

export function CartView({ locale }: { locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.shopping.cart);
  const lines = useMemo(() => cart.map((line) => ({ line, product: mockProducts.find((product) => product.id === line.productId) })).filter((entry) => entry.product), [cart]);
  const total = lines.reduce((sum, entry) => sum + (entry.product?.price ?? 0) * entry.line.quantity, 0);
  const totalUnits = lines.reduce((sum, entry) => sum + entry.line.quantity, 0);

  return <div className="page-wrap cart-page" dir={fa ? 'rtl' : 'ltr'}>
    <header className="dashboard-page-heading cart-page-heading">
      <div><span className="section-kicker">NOORÉVA / YOUR SELECTION</span><h1>{fa ? 'سبد خرید' : 'Your bag'}</h1><p>{fa ? 'انتخاب‌هایت را با آرامش مرور کن و برای ادامه آماده شو.' : 'Review your selected pieces before moving on.'}</p><p className="page-intro-quote">{fa ? 'هر انتخاب ارزشمند، شایستهٔ لحظه‌ای برای دوباره دیدن است.' : 'Every meaningful choice deserves a moment to be seen again.'}</p></div>
      <div className="cart-heading-meta"><span className="cart-heading-icon"><ShoppingBag size={19}/></span><div><strong>{totalUnits.toLocaleString(fa ? 'fa-IR' : 'en-US')}</strong><small>{fa ? 'تعداد کالا' : 'ITEMS'}</small></div></div>
    </header>

    {lines.length === 0 ? <div className="cart-empty-panel"><span className="cart-empty-icon"><ShoppingBag size={25}/></span><span className="section-kicker">A LITTLE SPACE FOR SOMETHING SPECIAL</span><h2>{fa ? 'سبد خریدت هنوز خالی است' : 'Your bag is waiting'}</h2><p>{fa ? 'از مجموعهٔ نوروا دیدن کن و انتخابی متناسب با خودت پیدا کن.' : 'Explore the collection and find a piece that feels like you.'}</p><Link href={`/${locale}/eyewear`} className="button button-dark">{fa ? 'مشاهدهٔ مجموعه' : 'Explore the collection'}<ArrowLeft size={15}/></Link></div> : <div className="cart-layout">
      <section className="cart-items-column" aria-label={fa ? 'محصولات سبد خرید' : 'Cart items'}>
        <div className="cart-list-heading"><span>{fa ? 'انتخاب‌های تو' : 'YOUR PIECES'}</span><span>{lines.length.toLocaleString(fa ? 'fa-IR' : 'en-US')} {fa ? 'ردیف محصول' : 'PRODUCT LINES'}</span></div>
        <div className="cart-lines">{lines.map(({ line, product }) => {
          if (!product) return null;
          const variant = product.variants.find((entry) => entry.id === line.variantId);
          const lineTotal = product.price * line.quantity;
          return <article className="cart-line" key={`${line.productId}-${line.variantId}`}>
            <Link className="cart-line-image" href={`/${locale}/product/${product.slug}`} aria-label={product.title[locale]}><Image src={product.images[0]} alt={product.title[locale]} fill sizes="(max-width: 700px) 28vw, 132px"/></Link>
            <div className="cart-line-info">
              <div className="cart-line-product-copy"><span className="muted small">{product.brandName}</span><Link href={`/${locale}/product/${product.slug}`}><h3>{product.title[locale]}</h3></Link><span className="cart-line-variant">{variant?.colorName[locale] ?? (fa ? 'رنگ انتخابی' : 'Selected variant')}</span></div>
              <div className="cart-line-controls-row"><div className="cart-quantity-block"><span>{fa ? 'تعداد' : 'QUANTITY'}</span><div className="cart-quantity-control" aria-label={fa ? 'تغییر تعداد محصول' : 'Change item quantity'}><button type="button" onClick={() => dispatch(setQuantity({ ...line, quantity: line.quantity - 1 }))} disabled={line.quantity <= 1} aria-label={fa ? 'کم کردن تعداد' : 'Decrease quantity'}><Minus size={13}/></button><output>{line.quantity.toLocaleString(fa ? 'fa-IR' : 'en-US')}</output><button type="button" onClick={() => dispatch(setQuantity({ ...line, quantity: line.quantity + 1 }))} aria-label={fa ? 'زیاد کردن تعداد' : 'Increase quantity'}><Plus size={13}/></button></div></div><div className="cart-line-price"><span>{fa ? 'قیمت این ردیف' : 'LINE TOTAL'}</span><strong>{formatToman(lineTotal, locale)}</strong></div></div>
            </div>
            <button type="button" className="cart-line-remove" onClick={() => dispatch(removeFromCart(line))} aria-label={fa ? `حذف ${product.title[locale]}` : `Remove ${product.title[locale]}`} title={fa ? 'حذف محصول' : 'Remove item'}><Trash2 size={16}/></button>
          </article>;
        })}</div>
        <Link href={`/${locale}/eyewear`} className="cart-continue-shopping"><ArrowLeft size={14}/>{fa ? 'ادامهٔ خرید و بازگشت به مجموعه' : 'Continue exploring the collection'}</Link>
      </section>
      <aside className="cart-summary cart-summary-refined">
        <span className="section-kicker">ORDER OVERVIEW</span><h2>{fa ? 'خلاصهٔ سفارش' : 'Order summary'}</h2>
        <div className="cart-summary-count"><span>{fa ? 'تعداد کل کالاها' : 'Total items'}</span><strong>{totalUnits.toLocaleString(fa ? 'fa-IR' : 'en-US')}</strong></div>
        <div className="cart-summary-subtotal"><span>{fa ? 'جمع محصولات' : 'Subtotal'}</span><strong>{formatToman(total, locale)}</strong></div>
        <div className="cart-summary-delivery"><span><Truck size={15}/>{fa ? 'هزینهٔ ارسال' : 'Delivery'}</span><span>{fa ? 'در مرحلهٔ بعد' : 'Calculated next'}</span></div>
        <div className="summary-total"><span>{fa ? 'مجموع' : 'Total'}</span><strong>{formatToman(total, locale)}</strong></div>
        <Link href={`/${locale}/checkout`} className="button button-dark full cart-checkout-button">{fa ? 'ادامه و تسویه‌حساب' : 'Continue to checkout'}<ArrowLeft size={15}/></Link>
        <p className="muted small">{fa ? 'مبالغ این نسخه نمایشی هستند و تا پیش از اتصال درگاه، پرداخت واقعی انجام نمی‌شود.' : 'Demo prices only. No payment is processed in this frontend preview.'}</p>
      </aside>
    </div>}
  </div>;
}
