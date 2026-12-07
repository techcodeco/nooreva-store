'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import type { Product } from '@/types';

const InteractiveProductStand = dynamic(
  () => import('@/components/features/interactive-product-stand').then((module) => module.InteractiveProductStand),
  { ssr: false },
);

export function DeferredInteractiveProductStand({ locale, products }: { locale: 'fa' | 'en'; products: Product[] }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (!('IntersectionObserver' in window)) {
      setIsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setIsNearViewport(true);
      observer.disconnect();
    }, { rootMargin: '520px 0px' });
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef} className="deferred-stand-shell">
      {isNearViewport ? <InteractiveProductStand locale={locale} products={products}/> : <div className="deferred-stand-placeholder" aria-hidden="true"/>}
    </div>
  );
}
