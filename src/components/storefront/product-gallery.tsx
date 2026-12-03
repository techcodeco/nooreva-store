'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

export function ProductGallery({ images, title, locale }: { images: string[]; title: string; locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';
  const safeImages = images.length ? images : ['/icons/brand-mark.svg'];
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    if (!zoom) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setZoom(false);
      if (event.key === 'ArrowRight') setActive((current) => (current + 1) % safeImages.length);
      if (event.key === 'ArrowLeft') setActive((current) => (current - 1 + safeImages.length) % safeImages.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom, safeImages.length]);
  const previous = () => setActive((current) => (current - 1 + safeImages.length) % safeImages.length);
  const next = () => setActive((current) => (current + 1) % safeImages.length);
  return <>
    <div className="product-gallery">
      <div className="product-gallery-main">
        <button type="button" className="gallery-zoom-trigger" onClick={() => setZoom(true)} aria-label={fa ? 'بزرگ‌نمایی تصویر محصول' : 'Zoom product image'}>
          <Image src={safeImages[active]} alt={title} fill priority sizes="(max-width: 850px) 100vw, 60vw"/>
          <span><Maximize2 size={15}/>{fa ? 'مشاهده جزئیات' : 'View details'}</span>
        </button>
        {safeImages.length > 1 && <><button className="gallery-arrow gallery-prev" onClick={previous} aria-label={fa ? 'تصویر قبلی' : 'Previous image'}><ChevronRight size={19}/></button><button className="gallery-arrow gallery-next" onClick={next} aria-label={fa ? 'تصویر بعدی' : 'Next image'}><ChevronLeft size={19}/></button></>}
      </div>
      <div className="product-gallery-thumbs">
        {safeImages.map((src, index) => <button type="button" className={active === index ? 'active' : ''} key={`${src}-${index}`} onClick={() => setActive(index)} aria-label={`${fa ? 'تصویر' : 'Image'} ${index + 1}`}><Image src={src} alt={`${title} ${index + 1}`} fill sizes="(max-width: 700px) 22vw, 12vw"/></button>)}
        <div className="gallery-detail-card"><span>NOORÉVA / OBJECT STUDY</span><strong>{title}</strong></div>
      </div>
    </div>
    {zoom && <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={fa ? 'گالری تصویر محصول' : 'Product image gallery'} onMouseDown={(event) => { if (event.target === event.currentTarget) setZoom(false); }}>
      <button className="gallery-lightbox-close" onClick={() => setZoom(false)} aria-label={fa ? 'بستن' : 'Close'}><X size={22}/></button>
      <button className="gallery-lightbox-arrow gallery-lightbox-prev" onClick={previous} aria-label="Previous"><ChevronRight size={25}/></button>
      <div className="gallery-lightbox-image"><Image src={safeImages[active]} alt={title} fill sizes="100vw" priority/></div>
      <button className="gallery-lightbox-arrow gallery-lightbox-next" onClick={next} aria-label="Next"><ChevronLeft size={25}/></button>
      <span className="gallery-lightbox-count">{active + 1} / {safeImages.length}</span>
    </div>}
  </>;
}
