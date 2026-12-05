'use client';

import { useEffect, useRef } from 'react';

type EyewearBoutiqueEntryProps = {
  locale: 'fa' | 'en';
};

export function EyewearBoutiqueEntry({ locale }: EyewearBoutiqueEntryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const fa = locale === 'fa';

  useEffect(() => {
    const section = sectionRef.current;
    const stage = section?.querySelector<HTMLElement>('.eyewear-entry-stage');
    if (!section || !stage) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      section.dataset.reducedMotion = 'true';
      section.style.setProperty('--entry-progress', '1');
      section.style.setProperty('--entry-content-reveal', '1');
      section.dataset.entered = 'true';
      return;
    }

    let frame = 0;
    const clamp = (value: number) => Math.min(1, Math.max(0, value));

    const updateProgress = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const stickyTop = Number.parseFloat(window.getComputedStyle(stage).top) || 0;
        const sectionTop = section.getBoundingClientRect().top;
        const scrollDistance = Math.max(1, section.offsetHeight - stage.offsetHeight);
        const progress = clamp((stickyTop - sectionTop) / scrollDistance);
        const reveal = clamp((progress - 0.16) / 0.48);

        section.style.setProperty('--entry-progress', progress.toFixed(3));
        section.style.setProperty('--entry-content-reveal', reveal.toFixed(3));
        section.dataset.entered = progress >= 0.12 ? 'true' : 'false';
      });
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`eyewear-entry${fa ? ' is-fa' : ' is-en'}`}
      aria-labelledby="eyewear-entry-title"
      data-entered="false"
    >
      <div className="eyewear-entry-stage">
        <div className="eyewear-entry-atmosphere" aria-hidden="true" />
        <div className="eyewear-entry-grid" aria-hidden="true" />

        <div className="eyewear-entry-architecture" aria-hidden="true">
          <span className="eyewear-entry-arch-line eyewear-entry-arch-line-a" />
          <span className="eyewear-entry-arch-line eyewear-entry-arch-line-b" />
          <span className="eyewear-entry-floor-line" />
          <span className="eyewear-entry-light eyewear-entry-light-a" />
          <span className="eyewear-entry-light eyewear-entry-light-b" />
          <div className="eyewear-entry-vitrine">
            <svg className="eyewear-entry-vitrine-art" viewBox="0 0 680 520" fill="none">
              <path className="entry-arch-outer" d="M82 474V235C82 113 181 28 340 28s258 85 258 207v239" />
              <path className="entry-arch-inner" d="M112 474V238c0-105 83-180 228-180s228 75 228 180v236" />
              <path className="entry-arch-crown" d="M245 72c27-16 59-24 95-24s68 8 95 24" />
              <path className="entry-vitrine-shelf" d="M138 330h404M116 405h448M92 474h496" />
              <path className="entry-vitrine-support" d="M164 330v74m352-74v74M143 405v69m394-69v69" />
              <path className="entry-orbit" d="M197 212c24-47 76-78 143-78s119 31 143 78" />
              <path className="entry-orbit entry-orbit-soft" d="M218 238c25 37 66 59 122 59s97-22 122-59" />
              <path className="entry-glasses" d="M174 204h91c12 0 20 8 22 19l8 35c3 15-8 28-23 28h-65c-18 0-31-12-35-29l-9-37c-2-9 2-16 11-16Zm332 0h-91c-12 0-20 8-22 19l-8 35c-3 15 8 28 23 28h65c18 0 31-12 35-29l9-37c2-9-2-16-11-16ZM295 221c15-12 26-14 45-14s30 2 45 14" />
              <path className="entry-glasses-highlight" d="M188 218h61m242 0h-61" />
              <circle className="entry-orbit-dot" cx="340" cy="107" r="4" />
              <circle className="entry-orbit-dot" cx="143" cy="330" r="3" />
              <circle className="entry-orbit-dot" cx="537" cy="330" r="3" />
            </svg>
            <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-top">01 — OPTICAL ATELIER</div>
            <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-bottom">FORM FOLLOWS YOU</div>
            <span className="eyewear-entry-vitrine-glow" />
          </div>
        </div>

        <div className="eyewear-entry-interior-message" aria-live="polite">
          <span className="eyewear-entry-welcome" dir={fa ? 'rtl' : 'ltr'}>{fa ? 'به فروشگاه NOORÉVA خوش آمدی' : 'WELCOME TO THE NOORÉVA STORE'}</span>
          <h2>{fa ? 'اینجا، هر انتخاب پنجره‌ای‌ست به نگاهی تازه.' : 'Where every choice opens a new view.'}</h2>
        </div>

        <div className="eyewear-entry-door eyewear-entry-door-left">
          <span /><span /><span /><span /><i />
          <b className="eyewear-entry-door-edge" />
          <div className="eyewear-entry-door-copy eyewear-entry-door-copy-left">
            <h1 id="eyewear-entry-title">NOORÉVA</h1>
            <span>{fa ? 'هر نگاه، روایت تازه‌ای از توست.' : 'Every glance tells a story that is yours.'}</span>
            <i />
          </div>
        </div>
        <div className="eyewear-entry-door eyewear-entry-door-right">
          <span /><span /><span /><span /><i />
          <b className="eyewear-entry-door-edge" />
          <div className="eyewear-entry-door-copy eyewear-entry-door-copy-right">
            <span>{fa ? 'نگاهت را زندگی کن' : 'DISCOVER YOUR POINT OF VIEW'}</span>
            <p>{fa
              ? 'از میان فرم‌ها، رنگ‌ها و جزئیاتی عبور کن که نگاه تو را تعریف می‌کنند.'
              : 'Move through the shapes, colours and details that express your style.'}</p>
            <i />
          </div>
        </div>

        <div className="eyewear-entry-scroll-cue" aria-label={fa ? 'برای ورود به فروشگاه به پایین اسکرول کن' : 'Scroll down to enter the boutique'}>
          <span className="eyewear-entry-scroll-icon" aria-hidden="true">
            <svg viewBox="0 0 24 34" fill="none"><path d="M12 2v25M3.5 18.5 12 27l8.5-8.5" /></svg>
          </span>
          <span className="eyewear-entry-scroll-text">{fa ? 'برای ورود، اسکرول کن' : 'SCROLL TO STEP INSIDE'}</span>
        </div>

        <div className="eyewear-entry-progress" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
