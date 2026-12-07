'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

export function ProductGallery({ images, title, locale, selectedVariantLabel }: { images: string[]; title: string; locale: 'fa' | 'en'; selectedVariantLabel?: string }) {
  const fa = locale === 'fa';
  const safeImages = images.length ? images : ['/icons/brand-mark.svg'];
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [zoomScale, setZoomScale] = useState(1);
  const touchStartX = useRef<number | null>(null);
  const activeIndex = Math.min(active, safeImages.length - 1);
  useEffect(() => { setActive(0); setZoomScale(1); }, [images]);
  useEffect(() => {
    if (!zoom) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setZoom(false);
      if (event.key === 'ArrowRight') { setActive((current) => (current + 1) % safeImages.length); setZoomScale(1); }
      if (event.key === 'ArrowLeft') { setActive((current) => (current - 1 + safeImages.length) % safeImages.length); setZoomScale(1); }
      if (event.key === '+' || event.key === '=') setZoomScale((current) => Math.min(3, current + 0.25));
      if (event.key === '-') setZoomScale((current) => Math.max(1, current - 0.25));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom, safeImages.length]);
  const previous = () => { setActive((current) => (current - 1 + safeImages.length) % safeImages.length); setZoomScale(1); };
  const next = () => { setActive((current) => (current + 1) % safeImages.length); setZoomScale(1); };
  const openZoom = () => { setZoomScale(1); setZoom(true); };
  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => { touchStartX.current = event.changedTouches[0]?.clientX ?? null; };
  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartX.current;
    const end = event.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (start === null || end === undefined || safeImages.length < 2) return;
    const delta = end - start;
    if (Math.abs(delta) < 42) return;
    if (delta < 0) next(); else previous();
  };
  return <>
    <div className="product-gallery">
      <div className="product-gallery-main" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <button type="button" className="gallery-zoom-trigger" onClick={openZoom} aria-label={fa ? 'بزرگ‌نمایی تصویر محصول' : 'Zoom product image'}>
          <Image src={safeImages[activeIndex]} alt={title} fill priority sizes="(max-width: 850px) 100vw, 60vw"/>
          <span><Maximize2 size={15}/>{fa ? 'مشاهده جزئیات' : 'View details'}</span>
        </button>
        {safeImages.length > 1 && <><button type="button" className="gallery-arrow gallery-prev" onClick={previous} aria-label={fa ? 'تصویر قبلی' : 'Previous image'}><ChevronRight size={19}/></button><button type="button" className="gallery-arrow gallery-next" onClick={next} aria-label={fa ? 'تصویر بعدی' : 'Next image'}><ChevronLeft size={19}/></button></>}
      </div>
      <div className="product-gallery-thumbs">
        {safeImages.map((src, index) => <button type="button" className={active === index ? 'active' : ''} key={`${src}-${index}`} onClick={() => setActive(index)} aria-label={`${fa ? 'تصویر' : 'Image'} ${index + 1}`}><Image src={src} alt={`${title} ${index + 1}`} fill sizes="(max-width: 700px) 22vw, 12vw"/></button>)}
        <div className="gallery-detail-card"><span>NOORÉVA / OBJECT STUDY</span><strong>{title}</strong>{selectedVariantLabel && <small>{selectedVariantLabel}</small>}</div>
      </div>
    </div>
    {zoom && <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={fa ? 'گالری تصویر محصول' : 'Product image gallery'} onMouseDown={(event) => { if (event.target === event.currentTarget) setZoom(false); }}>
      <button className="gallery-lightbox-close" onClick={() => setZoom(false)} aria-label={fa ? 'بستن' : 'Close'}><X size={22}/></button>
      {safeImages.length > 1 && <button className="gallery-lightbox-arrow gallery-lightbox-prev" onClick={previous} aria-label={fa ? 'تصویر قبلی' : 'Previous image'}><ChevronRight size={25}/></button>}
      <div className="gallery-lightbox-image" onTouchStart={handleTouchStart} onTouchEnd={(event) => { if (zoomScale <= 1) handleTouchEnd(event); else touchStartX.current = null; }} onWheel={(event) => { event.preventDefault(); setZoomScale((current) => Math.min(3, Math.max(1, current + (event.deltaY < 0 ? 0.15 : -0.15)))); }}><Image src={safeImages[activeIndex]} alt={title} fill sizes="100vw" priority style={{ transform: `scale(${zoomScale})`, transition: 'transform 180ms ease', cursor: zoomScale > 1 ? 'zoom-out' : 'zoom-in' }} onClick={() => setZoomScale((current) => current > 1 ? 1 : 2)}/></div>
      <div className="gallery-lightbox-zoom-controls"><button type="button" onClick={() => setZoomScale((current) => Math.min(3, current + 0.25))} aria-label={fa ? 'بزرگ‌نمایی بیشتر' : 'Zoom in'} disabled={zoomScale >= 3}><ZoomIn size={17}/></button><span>{Math.round(zoomScale * 100)}%</span><button type="button" onClick={() => setZoomScale((current) => Math.max(1, current - 0.25))} aria-label={fa ? 'کوچک‌نمایی' : 'Zoom out'} disabled={zoomScale <= 1}><ZoomOut size={17}/></button><button type="button" onClick={() => setZoomScale(1)} aria-label={fa ? 'بازنشانی بزرگ‌نمایی' : 'Reset zoom'}><RotateCcw size={15}/></button></div>
      {safeImages.length > 1 && <button className="gallery-lightbox-arrow gallery-lightbox-next" onClick={next} aria-label={fa ? 'تصویر بعدی' : 'Next image'}><ChevronLeft size={25}/></button>}
      <span className="gallery-lightbox-count">{activeIndex + 1} / {safeImages.length}</span>
    </div>}
  </>;
}
