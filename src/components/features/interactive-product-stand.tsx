'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpLeft, ArrowUpRight, Check, ChevronLeft, ChevronRight, ScanEye } from 'lucide-react';
import type { Product } from '@/types';
import { localizeFrameShape } from '@/lib/product-localization';

type StandProduct = Pick<Product, 'id' | 'slug' | 'title' | 'subtitle' | 'brandName' | 'frameShape' | 'images'>;

export function InteractiveProductStand({ products, locale }: { products: Product[]; locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';
  const items = products.filter((item) => item.category === 'eyewear' && item.images?.[0]).slice(0, 6) as StandProduct[];
  const [selectedId, setSelectedId] = useState<string | null>(items[0]?.id ?? null);
  const sectionRef = useRef<HTMLElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      setIsRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsRevealed(Boolean(entry?.isIntersecting));
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (!items.length) return null;

  const selected = items.find((item) => item.id === selectedId) ?? items[0];
  if (!selected) return null;

  const selectedIndex = Math.max(0, items.findIndex((item) => item.id === selected.id));
  const moveSelection = (direction: -1 | 1) => {
    const next = (selectedIndex + direction + items.length) % items.length;
    setSelectedId(items[next].id);
  };
  const DetailArrow = fa ? ArrowUpLeft : ArrowUpRight;
  const PreviousIcon = fa ? ChevronRight : ChevronLeft;
  const NextIcon = fa ? ChevronLeft : ChevronRight;

  return (
    <section ref={sectionRef} className={`wall-display-section${isRevealed ? ' is-revealed' : ''}`} aria-labelledby="wall-display-title">
      <header className="wall-display-heading">
        <div>
          <span className="section-kicker">NOORÉVA / THE SIGNATURE WALL</span>
          <h2 id="wall-display-title">{fa ? 'ویترین امضای نوروا' : 'The NOORÉVA signature wall'}</h2>
          <p>{fa ? 'از میان فریم‌های منتخب، عینک موردعلاقه‌ات را پیدا کن و جزئیاتش را از نزدیک ببین.' : 'Find your favourite frame among the selected pieces and take a closer look at its details.'}</p>
        </div>
        <div className="wall-display-edition">
          <span>01—{String(items.length).padStart(2, '0')}</span>
          <small>{fa ? 'منتخب ویترین' : 'CURATED FRAMES'}</small>
        </div>
      </header>

      <div className="wall-display-room">
        <div className="wall-display-architecture" aria-label={fa ? 'ویترین دیواری عینک' : 'Architectural eyewear display'}>
          <div className="wall-display-topline">
            <span>NOORÉVA</span>
            <span>{fa ? 'مجموعه منتخب · ۲۰۲۶' : 'THE FRAME EDIT · 2026'}</span>
          </div>
          <div className="wall-display-bays" data-count={items.length}>
            {items.map((item, index) => {
              const active = item.id === selected.id;
              return (
                <button
                  className={`wall-display-bay${active ? ' is-active' : ''}`}
                  type="button"
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={active}
                  aria-label={`${fa ? 'انتخاب فریم' : 'Select frame'}: ${item.title[locale]}`}
                  style={{ '--bay-order': index } as CSSProperties & { '--bay-order': number }}
                >
                  <span className="wall-display-bay-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="wall-display-light" aria-hidden="true" />
                  <span className="wall-display-product-image">
                    <Image
                      src={item.images[0]}
                      alt={item.title[locale]}
                      fill
                      sizes="(max-width: 700px) 42vw, (max-width: 1100px) 25vw, 16vw"
                    />
                  </span>
                  <span className="wall-display-holder" aria-hidden="true"><i /><i /><b /></span>
                  <span className="wall-display-bay-caption">
                    <strong>{item.title[locale]}</strong>
                    <small>{item.brandName}</small>
                  </span>
                  <span className="wall-display-selected-mark" aria-hidden="true"><Check size={12} strokeWidth={2.2} /></span>
                </button>
              );
            })}
          </div>
          <div className="wall-display-bottomline">
            <span>{fa ? 'نور دقیق · متریال اصیل · فرم ماندگار' : 'PRECISE LIGHT · HONEST MATERIALS · TIMELESS FORM'}</span>
            <span>EST. NOORÉVA</span>
          </div>
          <div className="wall-display-plinth" aria-hidden="true" />
        </div>

        <aside className="wall-display-detail" aria-live="polite" aria-atomic="true">
          <div className="wall-display-detail-head">
            <div className="wall-display-detail-top">
              <span>{fa ? 'فریم انتخاب‌شده' : 'SELECTED FRAME'}</span>
              <span>{String(selectedIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
            </div>
            <div className="wall-display-controls">
              <button type="button" onClick={() => moveSelection(-1)} aria-label={fa ? 'فریم قبلی' : 'Previous frame'}><PreviousIcon size={18} /></button>
              <div className="wall-display-progress" aria-label={`${selectedIndex + 1} / ${items.length}`}>
                {items.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={index === selectedIndex ? 'is-active' : ''}
                    aria-label={`${fa ? 'فریم' : 'Frame'} ${index + 1}`}
                    aria-current={index === selectedIndex ? 'true' : undefined}
                  />
                ))}
              </div>
              <button type="button" onClick={() => moveSelection(1)} aria-label={fa ? 'فریم بعدی' : 'Next frame'}><NextIcon size={18} /></button>
            </div>
          </div>
          <div className="wall-display-detail-image" key={selected.id}>
            <Image src={selected.images[0]} alt={selected.title[locale]} fill sizes="(max-width: 700px) 80vw, 28vw" />
            <span><ScanEye size={14} /> {fa ? 'نمای نزدیک' : 'CLOSE-UP VIEW'}</span>
          </div>
          <div className="wall-display-detail-copy" key={`copy-${selected.id}`}>
            <small>{selected.brandName} / {selected.frameShape ? localizeFrameShape(selected.frameShape, locale) : (fa ? 'عینک' : 'EYEWEAR')}</small>
            <h3>{selected.title[locale]}</h3>
            <p>{selected.subtitle[locale]}</p>
            <Link href={`/${locale}/product/${selected.slug}`} className="wall-display-product-link">
              {fa ? 'مشاهده جزئیات فریم' : 'Discover this frame'} <DetailArrow size={16} />
            </Link>
          </div>
        </aside>
      </div>
      <p className="wall-display-footnote">{fa ? 'هر فریم، با دقت انتخاب شده تا جزئیاتش را از نزدیک کشف کنی.' : 'A considered selection, made to be explored up close.'}</p>
    </section>
  );
}
