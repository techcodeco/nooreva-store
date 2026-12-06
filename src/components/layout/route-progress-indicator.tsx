'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

export function RouteProgressIndicator({ locale }: { locale: 'fa' | 'en' }) {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resetTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'complete'>('idle');

  const finish = useCallback(() => {
    if (timeout.current) clearTimeout(timeout.current);
    setStatus('complete');
    if (resetTimeout.current) clearTimeout(resetTimeout.current);
    resetTimeout.current = setTimeout(() => setStatus('idle'), 480);
  }, []);

  const start = useCallback(() => {
    if (resetTimeout.current) clearTimeout(resetTimeout.current);
    setStatus('loading');
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(finish, 4500);
  }, [finish]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(target instanceof HTMLAnchorElement) || target.target === '_blank' || target.hasAttribute('download')) return;
      const next = new URL(target.href, window.location.href);
      if (next.origin !== window.location.origin) return;
      const current = new URL(window.location.href);
      if (next.pathname === current.pathname && next.search === current.search) return;
      start();
    };
    const handlePopState = () => start();
    const handleCustomStart = () => start();
    const handleCustomFinish = () => finish();
    document.addEventListener('click', handleClick, true);
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('noreva:route-start', handleCustomStart);
    window.addEventListener('noreva:route-finish', handleCustomFinish);
    return () => {
      document.removeEventListener('click', handleClick, true);
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('noreva:route-start', handleCustomStart);
      window.removeEventListener('noreva:route-finish', handleCustomFinish);
      if (timeout.current) clearTimeout(timeout.current);
      if (resetTimeout.current) clearTimeout(resetTimeout.current);
    };
  }, [finish, start]);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      finish();
    }
  }, [pathname, finish]);

  return (
    <div className={`noreva-route-progress ${status !== 'idle' ? `is-${status}` : ''}`} role="status" aria-live="polite" aria-label={locale === 'fa' ? 'در حال بارگذاری صفحه' : 'Loading page'} aria-hidden={status === 'idle'}>
      <span />
      <b>{locale === 'fa' ? 'نوروا' : 'NOORÉVA'}</b>
    </div>
  );
}
