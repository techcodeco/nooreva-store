'use client';

import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Glasses, Info } from 'lucide-react';
import type { Product, ProductVariant } from '@/types';
import { VirtualTryOnRuntime } from './try-on-runtime';

function isVariantReady(product: Product, variant?: ProductVariant) {
  return Boolean(product.tryOnEnabled && variant?.tryOn.enabled && variant.tryOn.front && variant.tryOn.left && variant.tryOn.right);
}

export function TryOnModal({ product, initialVariantId, locale, onClose }: { product: Product; initialVariantId: string; locale: 'fa' | 'en'; onClose: () => void }) {
  const fa = locale === 'fa';
  const [variantId, setVariantId] = useState(initialVariantId);
  const variant = useMemo(() => product.variants.find((item) => item.id === variantId), [product.variants, variantId]);
  const ready = isVariantReady(product, variant);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('noreva-tryon-open');
    return () => root.classList.remove('noreva-tryon-open');
  }, []);
  return createPortal((
    <div className="dialog-backdrop tryon-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="tryon-modal-card" role="dialog" aria-modal="true" aria-label={fa ? 'امتحان مجازی عینک' : 'Virtual try-on'}>
        <header className="tryon-modal-header">
          <button className="icon-button" onClick={onClose} aria-label={fa ? 'بستن' : 'Close'}><span className="tryon-close-glyph" aria-hidden="true">×</span></button>
        </header>
        {product.variants.length > 1 && <div className="tryon-variant-strip">
          <span>{fa ? 'رنگ عینک' : 'Frame color'}</span>
          <div>{product.variants.map((item) => {
            const enabled = isVariantReady(product, item);
            return <button key={item.id} type="button" className={`tryon-swatch ${item.id === variantId ? 'selected' : ''} ${enabled ? '' : 'unavailable'}`} style={{ '--swatch': item.colorHex } as CSSProperties} onClick={() => setVariantId(item.id)} title={`${item.colorName[locale]}${enabled ? '' : (fa ? ' — آماده نیست' : ' — unavailable')}`} aria-pressed={item.id === variantId}>
              <i/><span>{item.colorName[locale]}</span>{!enabled && <small>—</small>}
            </button>;
          })}</div>
        </div>}
        {ready && variant ? <VirtualTryOnRuntime key={variant.id} variant={variant} locale={locale} onExit={onClose}/> : <div className="tryon-unavailable-panel">
          <div className="tryon-unavailable-icon"><Glasses size={30}/></div>
          <h3>{fa ? 'این رنگ هنوز برای پرو مجازی آماده نیست' : 'This color is not ready for virtual try-on'}</h3>
          <p>{fa ? 'برای این رنگ باید هر سه تصویر روبه‌رو، چپ و راست از همان محصول بارگذاری و کالیبره شوند. می‌توانی رنگ دیگری را انتخاب کنی.' : 'This color needs its own front, left and right product images. Choose another color or close this panel.'}</p>
          <div className="tryon-unavailable-note"><Info size={15}/>{fa ? 'ناقص بودن تصاویر یک رنگ، امکان استفاده از رنگ‌های آماده دیگر را محدود نمی‌کند.' : 'An incomplete color does not disable try-on for other ready colors.'}</div>
          <button className="button button-outline" onClick={onClose}>{fa ? 'بازگشت به محصول' : 'Back to product'}</button>
        </div>}
      </section>
    </div>
  ), document.body);
}
