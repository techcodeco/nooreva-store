'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpLeft, Glasses } from 'lucide-react';
import type { StorefrontAvailability } from '@/types/storefront';

/**
 * Homepage-only boutique entrance.
 * Scroll geometry is measured only on mount/resize; scroll frames read scrollY
 * and write compositor-friendly transforms/opacities without layout reads.
 */
export function CinematicEntrance({ locale, availability = { status: 'open' } }: { locale: 'fa' | 'en'; availability?: StorefrontAvailability }) {
  const root = useRef<HTMLElement>(null);
  const fa = locale === 'fa';
  const isClosed = availability.status === 'closed';
  const closureReason = availability.closureReason?.[locale];

  useEffect(() => {
    const section = root.current;
    if (!section) return;

    const stage = section.querySelector<HTMLElement>('.entrance-sticky-stage');
    const leftDoor = section.querySelector<HTMLElement>('.entrance-door-left');
    const rightDoor = section.querySelector<HTMLElement>('.entrance-door-right');
    const interior = section.querySelector<HTMLElement>('.entry-interior');
    const details = Array.from(section.querySelectorAll<HTMLElement>('.entry-interior-title, .entry-floating-detail'));
    const caption = section.querySelector<HTMLElement>('.entrance-caption');
    const progressBar = section.querySelector<HTMLElement>('.entrance-progress-line i');
    if (!stage || !leftDoor || !rightDoor || !interior || !caption || !progressBar) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderProgress = (rawProgress: number) => {
      const progress = Math.min(1, Math.max(0, rawProgress));
      leftDoor.style.transform = `translate3d(${-104 * progress}%, 0, 0)`;
      rightDoor.style.transform = `translate3d(${104 * progress}%, 0, 0)`;
      interior.style.opacity = String(Math.min(1, progress * 1.65));
      interior.style.transform = `scale(${1.08 - progress * 0.08})`;
      const detailOpacity = Math.min(1, Math.max(0, (progress - 0.28) / 0.44));
      for (const detail of details) detail.style.opacity = String(detailOpacity);
      caption.style.opacity = String(Math.max(0, 1 - progress * 2.4));
      // Keep horizontal placement in CSS: desktop is pinned to the left gutter,
      // while mobile stays centered. JS only supplies the small vertical drift.
      caption.style.setProperty('--caption-progress-y', `${-progress * 16}px`);
      progressBar.style.transform = `scaleX(${progress})`;
    };

    if (isClosed) {
      renderProgress(0);
      return;
    }
    if (reducedMotion) {
      renderProgress(1);
      return;
    }

    const header = document.querySelector<HTMLElement>('.site-header');
    const geometry = { sectionTop: 0, scrollDistance: 1, stickyTop: 76 };
    const measureGeometry = () => {
      // All geometric reads are grouped here, outside the scroll-frame updater.
      const sectionRect = section.getBoundingClientRect();
      const stageRect = stage.getBoundingClientRect();
      const headerRect = header?.getBoundingClientRect();
      const stickyOffset = Number.parseFloat(window.getComputedStyle(stage).top);
      geometry.sectionTop = sectionRect.top + window.scrollY;
      geometry.scrollDistance = Math.max(1, sectionRect.height - stageRect.height);
      geometry.stickyTop = Number.isFinite(stickyOffset) ? stickyOffset : (headerRect?.height ?? 76);
    };

    let scrollFrame = 0;
    let measureFrame = 0;
    const updateFromCachedGeometry = () => {
      scrollFrame = 0;
      const progress = (window.scrollY + geometry.stickyTop - geometry.sectionTop) / geometry.scrollDistance;
      renderProgress(progress);
    };
    const scheduleScrollUpdate = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(updateFromCachedGeometry);
    };
    const scheduleMeasure = () => {
      if (measureFrame) return;
      measureFrame = window.requestAnimationFrame(() => {
        measureFrame = 0;
        measureGeometry();
        scheduleScrollUpdate();
      });
    };

    measureGeometry();
    scheduleScrollUpdate();
    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleMeasure) : null;
    resizeObserver?.observe(section);
    resizeObserver?.observe(stage);
    if (header) resizeObserver?.observe(header);

    return () => {
      window.removeEventListener('scroll', scheduleScrollUpdate);
      window.removeEventListener('resize', scheduleMeasure);
      resizeObserver?.disconnect();
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
      if (measureFrame) window.cancelAnimationFrame(measureFrame);
    };
  }, [availability.status, isClosed]);

  return (
    <section
      className={`cinematic-entrance${isClosed ? ' is-closed' : ''}`}
      data-store-status={availability.status}
      ref={root}
      aria-label={fa ? 'ورود به بوتیک نوروا' : 'The NOORÉVA boutique entrance'}
    >
      <div className="entrance-sticky-stage">
        <div className="street-backdrop" aria-hidden="true">
          <Image
            src="/images/boutique/nooreva-exterior.webp"
            alt=""
            fill
            sizes="100vw"
            preload
            fetchPriority="high"
            quality={78}
          />
          <span className="street-backdrop-shade" />
        </div>
        <div className="boutique-facade">
          <div className="boutique-sign">
            <span className="boutique-sign-mark"><Glasses size={18} strokeWidth={1.2}/></span>
            <span>NOORÉVA</span>
            <small>OPTICAL BOUTIQUE</small>
          </div>
          <div className="boutique-entry">
            <div className="entry-interior">
              <Image src="/images/boutique/nooreva-interior.webp" alt="" fill sizes="(max-width: 700px) 100vw, 55vw" />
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
        {!isClosed ? <Link className="entrance-skip" href={`/${locale}/eyewear`}>{fa ? 'رفتن مستقیم به مجموعه' : 'Skip to collection'} <ArrowUpLeft size={15}/></Link> : null}
        <div className="entrance-progress-line" aria-hidden="true"><i/></div>
      </div>
    </section>
  );
}
