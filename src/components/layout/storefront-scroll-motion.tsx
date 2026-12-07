'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** One lightweight observer adds one-shot section reveals on non-home storefront routes. */
export function StorefrontScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const roots = Array.from(document.querySelectorAll<HTMLElement>('main .page-wrap'));
    const targets: HTMLElement[] = [];

    roots.forEach((root) => {
      Array.from(root.children).forEach((child) => {
        if (!(child instanceof HTMLElement)) return;
        if (child.matches('.eyewear-entry, [data-no-scroll-motion]')) return;
        if (child.classList.contains('site-footer')) return;
        if (child.dataset.scrollMotion === 'true') {
          child.classList.remove('is-scroll-visible');
        }
        child.dataset.scrollMotion = 'true';
        targets.push(child);
      });
    });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-scroll-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-scroll-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -7% 0px' });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
