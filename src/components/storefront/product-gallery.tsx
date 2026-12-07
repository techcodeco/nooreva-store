'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

type Point = { x: number; y: number };
type Gesture =
  | { mode: 'none' }
  | { mode: 'swipe'; start: Point }
  | { mode: 'pan'; start: Point; pan: Point }
  | { mode: 'pinch'; distance: number; scale: number; pan: Point; midpoint: Point };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function ProductGallery({ images, title, locale, selectedVariantLabel }: { images: string[]; title: string; locale: 'fa' | 'en'; selectedVariantLabel?: string }) {
  const fa = locale === 'fa';
  const safeImages = images.length ? images : ['/icons/brand-mark.svg'];
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [zoomScale, setZoomScale] = useState(1);
  const [pan, setPan] = useState<Point>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const lightboxImageRef = useRef<HTMLDivElement>(null);
  const pointersRef = useRef<Map<number, Point>>(new Map());
  const gestureRef = useRef<Gesture>({ mode: 'none' });
  const movedRef = useRef(false);
  const touchStartX = useRef<number | null>(null);
  const activeIndex = Math.min(active, safeImages.length - 1);

  const resetZoom = () => {
    setZoomScale(1);
    setPan({ x: 0, y: 0 });
    setIsDragging(false);
    gestureRef.current = { mode: 'none' };
    pointersRef.current.clear();
  };

  const clampPan = (nextPan: Point, scale: number) => {
    const rect = lightboxImageRef.current?.getBoundingClientRect();
    if (!rect || scale <= 1) return { x: 0, y: 0 };
    return {
      x: clamp(nextPan.x, -rect.width * (scale - 1) / 2, rect.width * (scale - 1) / 2),
      y: clamp(nextPan.y, -rect.height * (scale - 1) / 2, rect.height * (scale - 1) / 2),
    };
  };

  // Keep the exact pixel under the pointer stationary while zooming.
  const zoomAt = (clientX: number, clientY: number, nextScale: number) => {
    const rect = lightboxImageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const safeScale = clamp(nextScale, 1, 4);
    const offsetX = clientX - (rect.left + rect.width / 2);
    const offsetY = clientY - (rect.top + rect.height / 2);
    const ratio = safeScale / zoomScale;
    const nextPan = safeScale <= 1
      ? { x: 0, y: 0 }
      : clampPan({ x: offsetX - (offsetX - pan.x) * ratio, y: offsetY - (offsetY - pan.y) * ratio }, safeScale);
    setPan(nextPan);
    setZoomScale(safeScale);
  };

  const zoomAtCenter = (nextScale: number) => {
    const rect = lightboxImageRef.current?.getBoundingClientRect();
    if (!rect) return;
    zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, nextScale);
  };

  useEffect(() => {
    setActive(0);
    setZoomScale(1);
    setPan({ x: 0, y: 0 });
    setIsDragging(false);
    gestureRef.current = { mode: 'none' };
    pointersRef.current.clear();
  }, [images]);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setZoom(false);
      if (event.key === 'ArrowRight') { setActive((current) => (current + 1) % safeImages.length); setZoomScale(1); setPan({ x: 0, y: 0 }); }
      if (event.key === 'ArrowLeft') { setActive((current) => (current - 1 + safeImages.length) % safeImages.length); setZoomScale(1); setPan({ x: 0, y: 0 }); }
      if (event.key === '+' || event.key === '=') setZoomScale((current) => Math.min(4, current + 0.25));
      if (event.key === '-') { setZoomScale((current) => Math.max(1, current - 0.25)); if (zoomScale <= 1.25) setPan({ x: 0, y: 0 }); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom, safeImages.length, zoomScale]);

  const previous = () => { setActive((current) => (current - 1 + safeImages.length) % safeImages.length); resetZoom(); };
  const next = () => { setActive((current) => (current + 1) % safeImages.length); resetZoom(); };
  const openZoom = () => { resetZoom(); setZoom(true); };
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

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    const pointers = pointersRef.current;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    movedRef.current = false;
    if (pointers.size >= 2) {
      const [a, b] = Array.from(pointers.values());
      const midpoint = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      gestureRef.current = {
        mode: 'pinch',
        distance: Math.hypot(a.x - b.x, a.y - b.y),
        scale: zoomScale,
        pan,
        midpoint,
      };
      setIsDragging(true);
    } else if (zoomScale > 1) {
      gestureRef.current = { mode: 'pan', start: { x: event.clientX, y: event.clientY }, pan };
      setIsDragging(true);
    } else {
      gestureRef.current = { mode: 'swipe', start: { x: event.clientX, y: event.clientY } };
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const pointers = pointersRef.current;
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const gesture = gestureRef.current;
    if (gesture.mode === 'pan' && pointers.size === 1) {
      const dx = event.clientX - gesture.start.x;
      const dy = event.clientY - gesture.start.y;
      if (Math.abs(dx) + Math.abs(dy) > 5) movedRef.current = true;
      setPan(clampPan({ x: gesture.pan.x + dx, y: gesture.pan.y + dy }, zoomScale));
    } else if (gesture.mode === 'swipe' && pointers.size === 1) {
      const dx = event.clientX - gesture.start.x;
      const dy = event.clientY - gesture.start.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) movedRef.current = true;
    } else if (gesture.mode === 'pinch' && pointers.size >= 2) {
      const [a, b] = Array.from(pointers.values());
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      const midpoint = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const rect = lightboxImageRef.current?.getBoundingClientRect();
      if (!rect || !gesture.distance) return;
      const scale = clamp(gesture.scale * distance / gesture.distance, 1, 4);
      const startOffset = {
        x: gesture.midpoint.x - (rect.left + rect.width / 2),
        y: gesture.midpoint.y - (rect.top + rect.height / 2),
      };
      const currentOffset = {
        x: midpoint.x - (rect.left + rect.width / 2),
        y: midpoint.y - (rect.top + rect.height / 2),
      };
      const nextPan = scale <= 1 ? { x: 0, y: 0 } : clampPan({
        x: currentOffset.x - ((startOffset.x - gesture.pan.x) / gesture.scale) * scale,
        y: currentOffset.y - ((startOffset.y - gesture.pan.y) / gesture.scale) * scale,
      }, scale);
      setZoomScale(scale);
      setPan(nextPan);
      if (Math.abs(distance - gesture.distance) > 4) movedRef.current = true;
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const pointers = pointersRef.current;
    const gesture = gestureRef.current;
    const released = pointers.get(event.pointerId);
    pointers.delete(event.pointerId);
    if (gesture.mode === 'swipe' && released && pointers.size === 0) {
      const dx = released.x - gesture.start.x;
      const dy = released.y - gesture.start.y;
      if (Math.abs(dx) > 42 && Math.abs(dy) < 60 && safeImages.length > 1) {
        if (dx < 0) next(); else previous();
      }
    }
    if (pointers.size === 1) {
      const remaining = Array.from(pointers.values())[0];
      gestureRef.current = zoomScale > 1
        ? { mode: 'pan', start: remaining, pan }
        : { mode: 'swipe', start: remaining };
    } else {
      gestureRef.current = { mode: 'none' };
      setIsDragging(false);
    }
  };

  const handleLightboxClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (movedRef.current) { movedRef.current = false; return; }
    const nextScale = zoomScale > 1 ? 1 : 2.25;
    zoomAt(event.clientX, event.clientY, nextScale);
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    const nextScale = clamp(zoomScale + (event.deltaY < 0 ? 0.2 : -0.2), 1, 4);
    zoomAt(event.clientX, event.clientY, nextScale);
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
      <div
        ref={lightboxImageRef}
        className={`gallery-lightbox-image${isDragging ? ' is-dragging' : ''}${zoomScale > 1 ? ' is-zoomed' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onClick={handleLightboxClick}
        onWheel={handleWheel}
      >
        <Image
          src={safeImages[activeIndex]}
          alt={title}
          fill
          sizes="100vw"
          priority
          draggable={false}
          style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoomScale})`, transformOrigin: 'center center', transition: isDragging ? 'none' : 'transform 150ms ease', cursor: zoomScale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in' }}
        />
      </div>
      <div className="gallery-lightbox-zoom-controls">
        <button type="button" onClick={() => zoomAtCenter(zoomScale + 0.25)} aria-label={fa ? 'بزرگ‌نمایی بیشتر' : 'Zoom in'} disabled={zoomScale >= 4}><ZoomIn size={17}/></button>
        <span>{Math.round(zoomScale * 100)}%</span>
        <button type="button" onClick={() => zoomAtCenter(zoomScale - 0.25)} aria-label={fa ? 'کوچک‌نمایی' : 'Zoom out'} disabled={zoomScale <= 1}><ZoomOut size={17}/></button>
        <button type="button" onClick={resetZoom} aria-label={fa ? 'بازنشانی بزرگ‌نمایی' : 'Reset zoom'}><RotateCcw size={15}/></button>
      </div>
      {safeImages.length > 1 && <button className="gallery-lightbox-arrow gallery-lightbox-next" onClick={next} aria-label={fa ? 'تصویر بعدی' : 'Next image'}><ChevronLeft size={25}/></button>}
      <span className="gallery-lightbox-count">{activeIndex + 1} / {safeImages.length}</span>
    </div>}
  </>;
}
