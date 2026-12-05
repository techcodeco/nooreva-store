'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, type CSSProperties } from 'react';
import { ArrowDown, ArrowUpLeft, Glasses } from 'lucide-react';
import type { StorefrontAvailability } from '@/types/storefront';

type EntranceStyle = CSSProperties & {
  '--entrance-progress'?: number;
  '--door-left-shift'?: string;
  '--door-right-shift'?: string;
  '--interior-opacity'?: number;
  '--interior-scale'?: number;
  '--detail-opacity'?: number;
  '--caption-opacity'?: number;
  '--progress-width'?: string;
};

/** Scroll-progress driven entrance. It only updates CSS custom properties; React owns the DOM tree. */
export function CinematicEntrance({ locale, availability = { status: 'open' } }: { locale: 'fa' | 'en'; availability?: StorefrontAvailability }) {
  const root = useRef<HTMLElement>(null);
  const fa = locale === 'fa';
  const isClosed = availability.status === 'closed';
  const closureReason = availability.closureReason?.[locale];

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shouldBeClosed = availability.status === 'closed';
    const update = () => {
      if (shouldBeClosed) {
        element.style.setProperty('--entrance-progress', '0');
        element.style.setProperty('--door-left-shift', '0%');
        element.style.setProperty('--door-right-shift', '0%');
        element.style.setProperty('--interior-opacity', '0');
        element.style.setProperty('--interior-scale', '1.08');
        element.style.setProperty('--detail-opacity', '0');
        element.style.setProperty('--caption-opacity', '1');
        element.style.setProperty('--progress-width', '0%');
        return;
      }

      if (reducedMotion) {
        element.style.setProperty('--entrance-progress', '1');
        element.style.setProperty('--door-left-shift', '-104%');
        element.style.setProperty('--door-right-shift', '104%');
        element.style.setProperty('--interior-opacity', '1');
        element.style.setProperty('--interior-scale', '1');
        element.style.setProperty('--detail-opacity', '1');
        element.style.setProperty('--caption-opacity', '0');
        element.style.setProperty('--progress-width', '100%');
        return;
      }

      const header = document.querySelector<HTMLElement>('.site-header');
      const stickyTop = header?.getBoundingClientRect().height || 80;
      const rect = element.getBoundingClientRect();
      const stageHeight = Math.max(320, window.innerHeight - stickyTop);
      const scrollDistance = Math.max(1, element.offsetHeight - stageHeight);
      const progress = Math.min(1, Math.max(0, (stickyTop - rect.top) / scrollDistance));
      const details = Math.min(1, Math.max(0, (progress - 0.28) / 0.44));
      element.style.setProperty('--entrance-progress', progress.toFixed(4));
      element.style.setProperty('--door-left-shift', `${-104 * progress}%`);
      element.style.setProperty('--door-right-shift', `${104 * progress}%`);
      element.style.setProperty('--interior-opacity', Math.min(1, progress * 1.65).toFixed(4));
      element.style.setProperty('--interior-scale', (1.08 - progress * 0.08).toFixed(4));
      element.style.setProperty('--detail-opacity', details.toFixed(4));
      element.style.setProperty('--caption-opacity', Math.max(0, 1 - progress * 2.4).toFixed(4));
      element.style.setProperty('--progress-width', `${(progress * 100).toFixed(3)}%`);
    };

    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [availability.status]);

  return (
    <section
      className={`cinematic-entrance${isClosed ? ' is-closed' : ''}`}
      data-store-status={availability.status}
      ref={root}
      aria-label={fa ? 'ورود سینمایی به بوتیک نوروا' : 'Cinematic entrance to the NOORÉVA boutique'}
      style={{ '--entrance-progress': 0, '--door-left-shift': '0%', '--door-right-shift': '0%', '--interior-opacity': 0, '--interior-scale': 1.08, '--detail-opacity': 0, '--caption-opacity': 1, '--progress-width': '0%' } as EntranceStyle}
    >
      <div className="entrance-sticky-stage">
        <div className="street-backdrop" aria-hidden="true" />
        <div className="boutique-facade">
          <div className="boutique-sign">
            <span className="boutique-sign-mark"><Glasses size={18} strokeWidth={1.2}/></span>
            <span>NOORÉVA</span>
            <small>OPTICAL BOUTIQUE</small>
          </div>
          <div className="boutique-entry">
            <div className="entry-interior">
              <Image src="/images/boutique/nooreva-interior.webp" alt="" fill sizes="(max-width: 700px) 100vw, 55vw" priority={false}/>
              <div className="entry-interior-shade" />
              <div className="entry-interior-title">
                <span>NOORÉVA / INSIDE</span>
                <strong>{fa ? 'به دنیای انتخاب خوش آمدی' : 'A world of considered choice'}</strong>
              </div>
              <div className="entry-floating-detail entry-detail-left"><span>01</span><b>{fa ? 'فریم‌های منتخب' : 'CURATED FRAMES'}</b></div>
              <div className="entry-floating-detail entry-detail-right"><span>02</span><b>{fa ? 'جزئیات اپتیک' : 'OPTICAL DETAILS'}</b></div>
            </div>
            <div className="entrance-door entrance-door-left"><span className="door-metal-handle"/><small>NOORÉVA</small></div>
            <div className="entrance-door entrance-door-right">
              <div className={`entrance-door-sign${isClosed ? ' is-closed' : ''}`} aria-label={isClosed ? (fa ? 'فروشگاه بسته است' : 'The boutique is closed') : (fa ? 'فروشگاه باز است' : 'The boutique is open')}>
                <span className="entrance-door-sign-brand">NOORÉVA</span>
                <strong><i aria-hidden="true"/>{isClosed ? (fa ? 'بسته' : 'CLOSED') : (fa ? 'باز' : 'OPEN')}</strong>
                {isClosed && closureReason ? <small>{closureReason}</small> : null}
              </div>
              <span className="door-metal-handle"/>
              <small>FORM · LIGHT · DETAIL</small>
            </div>
            <div className="entry-threshold" />
          </div>
        </div>
        <div className="street-reflection" aria-hidden="true" />
        <div className={`entrance-caption${isClosed ? ' is-closed' : ''}`}>
          <span className="section-kicker">{isClosed ? (fa ? 'وضعیت بوتیک' : 'BOUTIQUE STATUS') : 'THE NOORÉVA BOUTIQUE'}</span>
          {isClosed ? (
            <>
              <h1>{fa ? <>بوتیک موقتاً<br/><em>بسته است.</em></> : <>The boutique is<br/><em>temporarily closed.</em></>}</h1>
              <p>{closureReason || (fa ? 'برای آماده‌سازی تجربه‌ای بهتر، به‌زودی بازمی‌گردیم.' : 'We are preparing an even better experience. Please visit again soon.')}</p>
            </>
          ) : (
            <>
              <h1>{fa ? <>یک قدم از خیابان،<br/><em>به دنیای نوروا.</em></> : <>From the street,<br/><em>into NOORÉVA.</em></>}</h1>
              <p>{fa ? 'در را باز کن و بوتیک را از نزدیک کشف کن.' : 'Open the doors and discover the boutique from within.'}</p>
              <span className="entrance-scroll"><ArrowDown size={15}/>{fa ? 'برای ورود اسکرول کن' : 'SCROLL TO ENTER'}</span>
            </>
          )}
        </div>
        {!isClosed ? <Link className="entrance-skip" href={`/${locale}/eyewear`}>
          {fa ? 'رفتن مستقیم به مجموعه' : 'Skip to collection'} <ArrowUpLeft size={15}/>
        </Link> : null}
        <div className="entrance-progress-line" aria-hidden="true"><i/></div>
      </div>
    </section>
  );
}
