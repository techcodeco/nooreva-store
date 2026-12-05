'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpLeft } from 'lucide-react';
import type { Brand } from '@/types';

export function BrandCollectionGrid({ brands, locale, page, pageSize }: {
  brands: Brand[];
  locale: 'fa' | 'en';
  page: number;
  pageSize: number;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const fa = locale === 'fa';
  const numberFormat = new Intl.NumberFormat(fa ? 'fa-IR' : 'en-US');
  const initials = (name: string) => name.replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setIsRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setIsRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={`brand-grid${isRevealed ? ' is-revealed' : ''}`}>
      {brands.map((brand, index) => (
        <Link
          className="brand-card"
          href={`/${locale}/brand/${brand.slug}`}
          key={brand.id}
          data-brand={brand.slug}
          style={{ '--brand-order': index } as CSSProperties & { '--brand-order': number }}
        >
          <span className="brand-card-index">{numberFormat.format((page - 1) * pageSize + index + 1).padStart(2, '0')}</span>
          {brand.logo ? (
            <span className="brand-card-official-logo"><Image src={brand.logo} alt={`${brand.name} logo`} width={180} height={64} sizes="180px"/></span>
          ) : (
            <span className="brand-card-orbit" aria-hidden="true"><i>{initials(brand.name)}</i></span>
          )}
          <span className="brand-card-wordmark" lang="en">{brand.name}</span>
          <span className="brand-card-divider" aria-hidden="true" />
          <span className="brand-card-description">{brand.description[locale]}</span>
          <span className="brand-card-footer">
            <span>{numberFormat.format(brand.productCount)} {fa ? 'محصول' : 'products'}</span>
            <span className="brand-card-open" aria-hidden="true"><ArrowUpLeft size={17}/></span>
          </span>
          <span className="brand-card-sheen" aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}
