'use client';

import { useEffect, useRef } from 'react';

type BoutiqueEntryCategory = 'eyewear' | 'contact-lenses' | 'accessories' | 'brands';

type EyewearBoutiqueEntryProps = {
  locale: 'fa' | 'en';
  category?: BoutiqueEntryCategory;
};

function ContactLensRevealArtwork({ locale }: { locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';

  return (
    <svg
      className="eyewear-entry-vitrine-art eyewear-entry-vitrine-art--contact-lenses"
      viewBox="0 0 720 560"
      fill="none"
      role="img"
      aria-label={fa ? 'سه لنز تماسی شفاف با رنگ‌های طبیعی' : 'Three translucent contact lenses in natural tones'}
    >
      <defs>
        <radialGradient id="contact-lens-hazel" cx="45%" cy="35%" r="70%">
          <stop offset="0" stopColor="#f4ead6" stopOpacity=".13" />
          <stop offset=".55" stopColor="#c8a878" stopOpacity=".2" />
          <stop offset=".82" stopColor="#a47b4d" stopOpacity=".34" />
          <stop offset=".96" stopColor="#ead7b4" stopOpacity=".58" />
          <stop offset="1" stopColor="#f5e8ce" stopOpacity=".18" />
        </radialGradient>
        <radialGradient id="contact-lens-blue" cx="46%" cy="34%" r="70%">
          <stop offset="0" stopColor="#e6f0ed" stopOpacity=".12" />
          <stop offset=".58" stopColor="#9db9b8" stopOpacity=".2" />
          <stop offset=".86" stopColor="#668c8d" stopOpacity=".4" />
          <stop offset=".97" stopColor="#d9e8e2" stopOpacity=".62" />
          <stop offset="1" stopColor="#dcebe5" stopOpacity=".16" />
        </radialGradient>
        <radialGradient id="contact-lens-gray" cx="44%" cy="32%" r="72%">
          <stop offset="0" stopColor="#f0eee7" stopOpacity=".1" />
          <stop offset=".62" stopColor="#bdc6bf" stopOpacity=".2" />
          <stop offset=".88" stopColor="#87948e" stopOpacity=".36" />
          <stop offset=".97" stopColor="#e5e5d9" stopOpacity=".58" />
          <stop offset="1" stopColor="#eef0e8" stopOpacity=".15" />
        </radialGradient>
        <linearGradient id="contact-lens-rim" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff5df" stopOpacity=".92" />
          <stop offset=".5" stopColor="#d6bc8d" stopOpacity=".64" />
          <stop offset="1" stopColor="#8f7550" stopOpacity=".48" />
        </linearGradient>
        <filter id="contact-lens-shadow" x="-45%" y="-55%" width="190%" height="220%">
          <feGaussianBlur stdDeviation="17" />
        </filter>
        <filter id="contact-lens-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <path className="entry-arch-outer" d="M72 500V276C72 120 190 35 360 35s288 85 288 241v224" />
      <path className="entry-arch-inner" d="M105 500V280c0-132 99-210 255-210s255 78 255 210v220" />
      <path className="entry-arch-crown" d="M240 92c34-20 75-30 120-30s86 10 120 30" />
      <path className="entry-vitrine-shelf" d="M116 470h488M146 500h428" />
      <path className="entry-vitrine-support" d="M174 470v30m372-30v30" />

      <g className="contact-lens-orbit" opacity=".8">
        <ellipse cx="360" cy="270" rx="264" ry="150" transform="rotate(-8 360 270)" />
        <path d="M120 328c53 97 161 153 274 137 81-11 149-56 190-124" />
        <circle cx="111" cy="318" r="3" />
        <circle cx="604" cy="347" r="3" />
      </g>

      <g className="contact-lens-disc contact-lens-disc-hazel" transform="translate(208 270) rotate(-22)">
        <ellipse className="contact-lens-shadow" cx="0" cy="16" rx="104" ry="70" filter="url(#contact-lens-shadow)" />
        <ellipse className="contact-lens-surface" rx="104" ry="72" fill="url(#contact-lens-hazel)" stroke="url(#contact-lens-rim)" strokeWidth="2.2" />
        <ellipse className="contact-lens-inner-rim" rx="91" ry="61" stroke="#f7ead0" strokeOpacity=".47" strokeWidth="1.2" />
        <path className="contact-lens-highlight" d="M-68-28c28-34 83-42 119-18" />
        <path className="contact-lens-lower-highlight" d="M-56 47c35 17 81 13 111-8" />
        <circle cx="-72" cy="-39" r="3" fill="#fff7e8" fillOpacity=".65" />
      </g>

      <g className="contact-lens-disc contact-lens-disc-blue" transform="translate(368 218) rotate(4)">
        <ellipse className="contact-lens-shadow" cx="0" cy="18" rx="116" ry="80" filter="url(#contact-lens-shadow)" />
        <ellipse className="contact-lens-surface" rx="116" ry="80" fill="url(#contact-lens-blue)" stroke="url(#contact-lens-rim)" strokeWidth="2.4" />
        <ellipse className="contact-lens-inner-rim" rx="101" ry="67" stroke="#e9f2ec" strokeOpacity=".52" strokeWidth="1.25" />
        <path className="contact-lens-highlight" d="M-73-37c33-37 92-41 133-14" />
        <path className="contact-lens-lower-highlight" d="M-62 56c41 18 91 10 124-14" />
        <circle cx="-78" cy="-46" r="3.5" fill="#fff" fillOpacity=".72" />
      </g>

      <g className="contact-lens-disc contact-lens-disc-gray" transform="translate(526 292) rotate(23)">
        <ellipse className="contact-lens-shadow" cx="0" cy="16" rx="101" ry="69" filter="url(#contact-lens-shadow)" />
        <ellipse className="contact-lens-surface" rx="101" ry="69" fill="url(#contact-lens-gray)" stroke="url(#contact-lens-rim)" strokeWidth="2.1" />
        <ellipse className="contact-lens-inner-rim" rx="88" ry="58" stroke="#eff2e9" strokeOpacity=".47" strokeWidth="1.2" />
        <path className="contact-lens-highlight" d="M-64-31c29-32 81-38 116-15" />
        <path className="contact-lens-lower-highlight" d="M-53 45c35 16 79 11 109-8" />
        <circle cx="-70" cy="-38" r="3" fill="#fff" fillOpacity=".64" />
      </g>

      <g className="contact-lens-light-points">
        <circle cx="360" cy="106" r="4" />
        <circle cx="142" cy="420" r="3" />
        <circle cx="578" cy="430" r="3" />
      </g>
    </svg>
  );
}


function AccessoryRevealArtwork({ locale }: { locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';

  return (
    <svg
      className="eyewear-entry-vitrine-art eyewear-entry-vitrine-art--accessories"
      viewBox="0 0 720 560"
      fill="none"
      role="img"
      aria-label={fa ? 'جعبه نگهداری لوکس عینک با دستمال تمیزکننده' : 'A premium eyewear case with a lens-cleaning cloth'}
    >
      <defs>
        <linearGradient id="accessory-case-shell" x1="170" y1="280" x2="555" y2="460" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e8ddc8" />
          <stop offset=".42" stopColor="#b6a487" />
          <stop offset=".72" stopColor="#786b58" />
          <stop offset="1" stopColor="#d9c9aa" />
        </linearGradient>
        <linearGradient id="accessory-case-interior" x1="250" y1="165" x2="480" y2="315" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f2e6cd" />
          <stop offset=".55" stopColor="#bdab8d" />
          <stop offset="1" stopColor="#7c705e" />
        </linearGradient>
        <linearGradient id="accessory-case-lid" x1="230" y1="115" x2="490" y2="290" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f0e4cc" />
          <stop offset=".48" stopColor="#c9b896" />
          <stop offset="1" stopColor="#8e8069" />
        </linearGradient>
        <linearGradient id="accessory-brass" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff0c9" />
          <stop offset=".5" stopColor="#c6a66f" />
          <stop offset="1" stopColor="#80623d" />
        </linearGradient>
        <linearGradient id="accessory-cloth" x1="500" y1="285" x2="604" y2="386" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f4efe4" />
          <stop offset="1" stopColor="#b9b9a9" />
        </linearGradient>
        <filter id="accessory-case-shadow" x="70" y="70" width="610" height="470" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="19" />
        </filter>
        <filter id="accessory-case-glow" x="100" y="60" width="520" height="430" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <path className="entry-arch-outer" d="M72 500V276C72 120 190 35 360 35s288 85 288 241v224" />
      <path className="entry-arch-inner" d="M105 500V280c0-132 99-210 255-210s255 78 255 210v220" />
      <path className="entry-arch-crown" d="M240 92c34-20 75-30 120-30s86 10 120 30" />
      <path className="entry-vitrine-shelf" d="M116 470h488M146 500h428" />
      <path className="entry-vitrine-support" d="M174 470v30m372-30v30" />

      <ellipse cx="365" cy="430" rx="218" ry="37" fill="#090f0b" fillOpacity=".5" filter="url(#accessory-case-shadow)" />
      <ellipse cx="363" cy="405" rx="230" ry="85" fill="#c9aa73" fillOpacity=".14" filter="url(#accessory-case-glow)" />

      <g className="accessory-case-lid" transform="translate(0 2)">
        <path d="M222 286 245 171c8-39 42-67 82-67h88c38 0 72 26 82 63l31 119-75 50H294l-72-50Z" fill="url(#accessory-case-lid)" stroke="url(#accessory-brass)" strokeWidth="2.6" />
        <path d="m246 278 22-100c6-28 31-48 60-48h84c28 0 53 18 61 45l27 103-58 35H303l-57-35Z" fill="url(#accessory-case-interior)" stroke="#f2e4c6" strokeOpacity=".7" strokeWidth="1.5" />
        <path d="M277 190c49-36 122-48 190-16" stroke="#fff7e7" strokeOpacity=".56" strokeWidth="4" strokeLinecap="round" />
        <path d="M264 273c60 30 142 34 218 0" stroke="#665b4d" strokeOpacity=".32" strokeWidth="2" />
      </g>

      <g className="accessory-case-base">
        <path d="M179 302c0-23 28-42 62-42h242c34 0 62 19 62 42v61c0 49-42 88-94 88H273c-52 0-94-39-94-88v-61Z" fill="url(#accessory-case-shell)" stroke="url(#accessory-brass)" strokeWidth="2.8" />
        <path d="M190 314c23-23 53-30 92-30h154c43 0 75 8 99 31" stroke="#fff5df" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />
        <path d="M190 357c63 24 275 28 341-2" stroke="#554a3d" strokeOpacity=".35" strokeWidth="2" />
        <path d="M220 386c16 24 39 37 72 37h138c29 0 52-9 69-31" stroke="#f4e5c8" strokeOpacity=".34" strokeWidth="2" strokeLinecap="round" />
        <rect x="340" y="295" width="42" height="12" rx="6" fill="url(#accessory-brass)" />
        <path d="M351 301h20" stroke="#5c4a32" strokeOpacity=".6" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      <g className="accessory-cleaning-cloth" transform="translate(494 315) rotate(15)">
        <path d="M0 18 54 0l77 28-15 74-94 14L0 18Z" fill="url(#accessory-cloth)" stroke="#eadfc8" strokeWidth="2" />
        <path d="m13 27 45-15m-36 31 72-23m-64 41 72-21m-64 39 53-16" stroke="#8f988c" strokeOpacity=".5" strokeWidth="1.2" strokeLinecap="round" />
        <path d="m54 0 6 28 56 0" stroke="#fff" strokeOpacity=".5" strokeWidth="1.3" />
      </g>

      <g className="accessory-detail-orbit" stroke="#d8c49a" strokeOpacity=".56" fill="none">
        <ellipse cx="364" cy="280" rx="274" ry="166" transform="rotate(-8 364 280)" strokeDasharray="3 10" />
        <circle cx="112" cy="348" r="3" fill="#e8d5ad" stroke="none" />
        <circle cx="598" cy="198" r="3" fill="#e8d5ad" stroke="none" />
      </g>
    </svg>
  );
}

export function EyewearBoutiqueEntry({ locale, category = 'eyewear' }: EyewearBoutiqueEntryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const fa = locale === 'fa';
  const isContactLenses = category === 'contact-lenses';
  const isAccessories = category === 'accessories';
  const isBrands = category === 'brands';
  const titleId = isContactLenses ? 'contact-lens-entry-title' : isBrands ? 'brands-entry-title' : isAccessories ? 'accessories-entry-title' : 'eyewear-entry-title';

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

  const introClass = `eyewear-entry${fa ? ' is-fa' : ' is-en'}${isContactLenses ? ' is-contact-lenses eyewear-entry--contact-lenses' : isAccessories ? ' is-accessories eyewear-entry--accessories' : isBrands ? ' is-brands eyewear-entry--brands' : ' is-eyewear'}`;
  const categoryDoorTitle = isContactLenses
    ? (fa ? 'لنزها' : 'CONTACT LENSES')
    : isAccessories
      ? (fa ? 'اکسسوری‌ها' : 'ACCESSORIES')
      : isBrands
        ? (fa ? 'برندهای منتخب' : 'SELECTED BRANDS')
        : (fa ? 'عینک‌ها' : 'EYEWEAR');
  const welcome = isContactLenses
    ? (fa ? 'به دنیای لنزهای تماسی خوش آمدی' : 'WELCOME TO CONTACT LENSES')
    : isBrands
      ? (fa ? 'به مجموعه برندهای منتخب NOORÉVA خوش آمدی' : 'WELCOME TO THE SELECTED BRANDS')
    : isAccessories
      ? (fa ? 'به دنیای اکسسوری‌های NOORÉVA خوش آمدی' : 'WELCOME TO NOORÉVA ACCESSORIES')
      : (fa ? 'به فروشگاه NOORÉVA خوش آمدی' : 'WELCOME TO THE NOORÉVA STORE');
  const interiorLine = isContactLenses
    ? (fa ? 'رنگ و شفافیت را با نگاهی تازه تجربه کن.' : 'Discover a clearer, more colourful point of view.')
    : isBrands
      ? (fa ? 'نام‌هایی که هر کدام امضای خود را دارند.' : 'Distinctive names. Individual signatures.')
    : isAccessories
      ? (fa ? 'جزئیات کوچک، همراهی ماندگار.' : 'Thoughtful details, made to stay with you.')
      : (fa ? 'اینجا، هر انتخاب پنجره‌ای‌ست به نگاهی تازه.' : 'Where every choice opens a new view.');

  return (
    <section
      ref={sectionRef}
      className={introClass}
      aria-labelledby={titleId}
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
          {isContactLenses ? (
            <>
              <div className="eyewear-entry-vitrine eyewear-entry-vitrine--contact-lenses">
                <ContactLensRevealArtwork locale={locale} />
                <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-top">
                  {fa ? 'دنیای لنزهای تماسی' : 'CONTACT LENS STUDIO'}
                </div>
                <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-bottom">
                  {fa ? 'رنگ و شفافیت، به سبک تو' : 'A CLEARER WAY TO EXPRESS YOU'}
                </div>
                <span className="eyewear-entry-vitrine-glow" />
              </div>
            </>
          ) : isBrands ? (
            <div className="eyewear-entry-brands-atmosphere" aria-hidden="true"><span /><span /><span /></div>
          ) : isAccessories ? (
            <div className="eyewear-entry-vitrine eyewear-entry-vitrine--accessories">
              <AccessoryRevealArtwork locale={locale} />
              <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-top">
                {fa ? 'همراه همیشگی فریم تو' : 'MADE FOR YOUR EVERYDAY FRAMES'}
              </div>
              <div className="eyewear-entry-vitrine-label eyewear-entry-vitrine-label-bottom">
                {fa ? 'جعبه نگهداری و مراقبت' : 'THE ART OF FRAME CARE'}
              </div>
              <span className="eyewear-entry-vitrine-glow" />
            </div>
          ) : (
            <>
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
            </>
          )}
        </div>

        {isBrands ? (
          <div className="eyewear-entry-interior-message eyewear-entry-brands-centre" aria-live="polite">
            <span className="eyewear-entry-brands-eyebrow">NOORÉVA / THE BRAND EDIT</span>
            <h1 id={titleId}>{fa ? 'برندها' : 'BRANDS'}</h1>
            <span className="eyewear-entry-brands-subtitle">{fa ? 'نام‌هایی با امضای مستقل' : 'Distinctive names. Individual signatures.'}</span>
            <i aria-hidden="true" />
          </div>
        ) : (
          <div className="eyewear-entry-interior-message" aria-live="polite">
            <span className="eyewear-entry-welcome" dir={fa ? 'rtl' : 'ltr'}>{welcome}</span>
            <h2>{interiorLine}</h2>
          </div>
        )}

        <div className="eyewear-entry-door eyewear-entry-door-left">
          <span /><span /><span /><span /><i />
          <b className="eyewear-entry-door-edge" />
          {!isBrands && <div className="eyewear-entry-door-copy eyewear-entry-door-copy-left">
            <h1 id={titleId}>NOORÉVA</h1>
            <span>{fa ? 'هر نگاه، روایت تازه‌ای از توست.' : 'Every glance tells a story that is yours.'}</span>
            <i />
          </div>}
        </div>
        <div className="eyewear-entry-door eyewear-entry-door-right">
          <span /><span /><span /><span /><i />
          <b className="eyewear-entry-door-edge" />
          <div className="eyewear-entry-door-category" dir={fa ? 'rtl' : 'ltr'}>{categoryDoorTitle}</div>
          <div className="eyewear-entry-door-status-sign" aria-label={fa ? 'فروشگاه باز است' : 'The boutique is open'}>
            <span>NOORÉVA</span>
            <strong><i aria-hidden="true" />{fa ? 'باز' : 'OPEN'}</strong>
          </div>
          <div className="eyewear-entry-door-copy eyewear-entry-door-copy-right">
            <span>{isContactLenses
              ? (fa ? 'رنگ نگاهت را کشف کن' : 'DISCOVER A NEW SHADE OF YOU')
              : isBrands
                ? (fa ? 'امضای هر برند، روایتی مستقل' : 'EVERY BRAND HAS A SIGNATURE')
              : isAccessories
                ? (fa ? 'جزئیاتی برای همراهی هر روز' : 'DETAILS FOR EVERY DAY')
                : (fa ? 'نگاهت را زندگی کن' : 'DISCOVER YOUR POINT OF VIEW')}</span>
            <p>{isContactLenses
              ? (fa
                ? 'با لنزهایی آشنا شو که جلوه‌ای تازه به نگاهت می‌بخشند.'
                : 'Explore contact lenses that bring a fresh expression to your eyes.')
              : isBrands
                ? (fa
                  ? 'از میان نام‌های منتخب دنیای اپتیک، برند و سبک مورد علاقه‌ات را پیدا کن.'
                  : 'Discover a considered selection of names from the world of eyewear and optical design.')
              : isAccessories
                ? (fa
                  ? 'از جعبه نگهداری تا جزئیات مراقبت؛ همراهی کامل‌تری برای فریم‌هایت انتخاب کن.'
                  : 'From considered cases to care essentials, discover thoughtful companions for your frames.')
                : (fa
                  ? 'از میان فرم‌ها، رنگ‌ها و جزئیاتی عبور کن که نگاه تو را تعریف می‌کنند.'
                  : 'Move through the shapes, colours and details that express your style.')}</p>
            <i />
          </div>
        </div>

        <div className="eyewear-entry-scroll-cue" aria-label={fa ? 'برای دیدن محصولات به پایین اسکرول کن' : 'Scroll down to explore the products'}>
          <span className="eyewear-entry-scroll-text">{fa ? 'برای دیدن محصولات، اسکرول کن' : 'SCROLL TO EXPLORE THE COLLECTION'}</span>
          <span className="eyewear-entry-scroll-icon" aria-hidden="true">
            <svg viewBox="0 0 24 34" fill="none"><path d="M12 2v25M5.5 20 12 27l6.5-7" /></svg>
          </span>
        </div>

        <div className="eyewear-entry-progress" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
