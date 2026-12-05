'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export function ScrollReplayReveal({ className, children }: { className: string; children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      setIsRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsRevealed(Boolean(entry?.isIntersecting));
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={`${className}${isRevealed ? ' is-revealed' : ''}`}>
      {children}
    </div>
  );
}
