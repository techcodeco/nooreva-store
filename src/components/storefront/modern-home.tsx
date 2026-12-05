'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import {
  ArrowUpLeft, ArrowUpRight, BadgeCheck, ChevronLeft, ChevronRight, CircleHelp,
  ScanFace, ShieldCheck, Sparkles, Truck
} from 'lucide-react';
import type { Product } from '@/types';
import type { StorefrontAvailability } from '@/types/storefront';
import { CinematicEntrance } from './cinematic-entrance';
import { ProductCard } from './product-card';
import { InteractiveProductStand } from '@/components/features/interactive-product-stand';
import { FinderBanner, JournalTeaser } from './sections';

type Locale = 'fa' | 'en';

type FrameType = 'aviator' | 'round' | 'cat' | 'square' | 'rimless';
function FrameSilhouette({ type }: { type: FrameType }) {
  const lensPaths: Record<FrameType, [string, string]> = {
    aviator: [
      'M17 27 C35 18 67 18 91 31 L87 65 C82 82 63 88 47 78 C31 68 23 50 17 27 Z',
      'M203 27 C185 18 153 18 129 31 L133 65 C138 82 157 88 173 78 C189 68 197 50 203 27 Z'
    ],
    round: [
      'M22 47 C22 27 36 16 56 16 C77 16 89 29 89 48 C89 67 76 81 56 81 C36 81 22 67 22 47 Z',
      'M198 47 C198 27 184 16 164 16 C143 16 131 29 131 48 C131 67 144 81 164 81 C184 81 198 67 198 47 Z'
    ],
    cat: [
      'M15 29 C37 19 66 21 94 32 L88 61 C84 78 62 82 45 71 C29 60 21 46 15 29 Z',
      'M205 29 C183 19 154 21 126 32 L132 61 C136 78 158 82 175 71 C191 60 199 46 205 29 Z'
    ],
    square: [
      'M20 25 Q22 19 31 19 H77 Q91 19 91 33 V63 Q91 78 76 78 H37 Q21 78 20 63 Z',
      'M200 25 Q198 19 189 19 H143 Q129 19 129 33 V63 Q129 78 144 78 H183 Q199 78 200 63 Z'
    ],
    rimless: [
      'M24 45 C24 26 36 18 56 18 C76 18 88 29 88 48 C88 67 76 78 56 78 C37 78 24 66 24 45 Z',
      'M196 45 C196 26 184 18 164 18 C144 18 132 29 132 48 C132 67 144 78 164 78 C183 78 196 66 196 45 Z'
    ]
  };
  const [left, right] = lensPaths[type];
  const rimless = type === 'rimless';
  return (
    <svg className={`frame-silhouette frame-silhouette-${type}`} viewBox="0 0 220 96" aria-hidden="true" focusable="false">
      <g fill={rimless ? 'rgba(190,177,145,.10)' : 'rgba(133,151,143,.13)'} stroke="currentColor" strokeWidth={rimless ? 2 : 4} strokeLinecap="round" strokeLinejoin="round">
        <path d={left}/><path d={right}/>
        <path d="M89 42 C96 35 104 35 110 39 C116 35 124 35 131 42" fill="none" strokeWidth="3"/>
        <path d="M17 31 L4 25 M203 31 L216 25" fill="none" strokeWidth="3"/>
      </g>
      {type === 'aviator' && <path d="M105 38 L110 41 L115 38" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>}
      {type === 'rimless' && <g fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M94 43 L88 48 M126 43 L132 48"/><path d="M40 83 L34 87 M180 83 L186 87"/></g>}
    </svg>
  );
}

export function ModernHome({ locale, products, storefrontAvailability = { status: 'open' } }: { locale: Locale; products: Product[]; storefrontAvailability?: StorefrontAvailability }) {
  const fa = locale === 'fa';
  const [shapeIndex, setShapeIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'all' | 'sun' | 'optical' | 'new'>('all');
  const eyewear = useMemo(() => products.filter((p) => p.category === 'eyewear'), [products]);
  const shownProducts = useMemo(() => {
    const source = activeTab === 'all' ? eyewear : activeTab === 'sun' ? eyewear.filter((p) => (p.lensColors?.length ?? 0) > 0) : activeTab === 'optical' ? eyewear.filter((p) => (p.specs.lensFeatures ?? []).includes('Prescription ready')) : [...eyewear].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return (source.length ? source : eyewear).slice(0, 4);
  }, [activeTab, eyewear]);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-revealed'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
        } else {
          // Remove the reveal state when a section leaves the viewport so its
          // entrance animation can replay the next time the visitor reaches it.
          entry.target.classList.remove('is-revealed');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const shapes = [
    { en: 'Aviator', fa: 'خلبانی', type: 'aviator', hint: fa ? 'فرمی کلاسیک و همیشه محبوب' : 'A timeless icon' },
    { en: 'Round', fa: 'گرد', type: 'round', hint: fa ? 'نرم و هنری' : 'Soft & expressive' },
    { en: 'Cat-eye', fa: 'گربه‌ای', type: 'cat', hint: fa ? 'جسور و زنانه' : 'Bold & distinctive' },
    { en: 'Square', fa: 'مربعی', type: 'square', hint: fa ? 'ساختارمند و مدرن' : 'Structured & modern' },
    { en: 'Rimless', fa: 'بدون فریم', type: 'rimless', hint: fa ? 'سبک و مینیمال' : 'Light & minimal' },
  ] as const;

  const categories = [
    { title: fa ? 'عینک آفتابی' : 'Sunglasses', sub: fa ? 'برای نور و حرکت' : 'Made for brighter days', href: `/${locale}/eyewear`, image: '/images/products/nooreva-studio.webp', tint: 'coral', mark: '01' },
    { title: fa ? 'فریم طبی' : 'Optical frames', sub: fa ? 'دید واضح، استایل شخصی' : 'Clarity with character', href: `/${locale}/eyewear`, image: '/images/products/nooreva-gold-round.webp', tint: 'mint', mark: '02' },
    { title: fa ? 'لنز تماسی' : 'Contact lenses', sub: fa ? 'رنگ و وضوح در انتخاب تو' : 'A different point of view', href: `/${locale}/contact-lenses`, image: '/images/products/aura-contact-hazel.svg', tint: 'lilac', mark: '03' },
    { title: fa ? 'اکسسوری و مراقبت' : 'Accessories & care', sub: fa ? 'جزئیات کوچک، تفاوت بزرگ' : 'The details that matter', href: `/${locale}/accessories`, image: '/images/products/nooreva-case.svg', tint: 'sand', mark: '04' },
  ];

  return (
    <>
      <CinematicEntrance locale={locale} availability={storefrontAvailability} />
      <main className="modern-storefront">
        <div className="motion-marquee" aria-label={fa ? 'دنیای نوروا' : 'The NOORÉVA edit'}>
          <div className="motion-marquee-track">
            {Array.from({ length: 2 }).map((_, i) => <span key={i}>{fa ? 'ببین بهتر، شیک‌تر انتخاب کن' : 'SEE BETTER · WEAR BETTER'} <i>✳</i> {fa ? 'فریم مناسب، حال خوب' : 'FIND YOUR FRAME, FIND YOUR FEEL'} <i>✳</i></span>)}
          </div>
        </div>

        <section className="modern-hero section-wrap" data-reveal>
          <div className="modern-hero-copy">
            <span className="modern-kicker"><i/> {fa ? 'بوتیک آنلاین عینک نوروا' : 'THE NOORÉVA EYEWEAR EDIT'}</span>
            <h1>{fa ? <>ببین <em>متفاوت‌تر.</em><br/>انتخاب کن هوشمندانه‌تر.</> : <>See things<br/><em>differently.</em></>}</h1>
            <p>{fa ? 'از فریم‌های روزمره تا انتخاب‌های خاص؛ عینکی پیدا کن که فقط برای تو ساخته شده به نظر برسد.' : 'From everyday icons to statement frames, discover the pair that feels unmistakably you.'}</p>
            <div className="modern-hero-actions">
              <Link href={`/${locale}/eyewear`} className="button button-accent">{fa ? 'مشاهده مجموعه' : 'Explore collection'} <ArrowUpLeft size={17}/></Link>
              <Link href={`/${locale}/find-your-frame`} className="modern-quiet-link"><ScanFace size={17}/>{fa ? 'پیدا کردن فریم مناسب من' : 'Find my perfect frame'}</Link>
            </div>
            <div className="modern-hero-proof"><span><b>4.9/5</b> {fa ? 'رضایت مشتریان' : 'client rating'}</span><i/><span>{fa ? 'انتخاب‌شده با دقت' : 'Thoughtfully curated'}</span></div>
          </div>
          <div className="modern-hero-visual">
            <Image src="/images/campaign/nooreva-sunlight-editorial.webp" alt={fa ? 'مدل با عینک آفتابی در فضای روشن و معماری مینیمال' : 'Eyewear campaign portrait in a sunlit architectural setting'} fill priority sizes="(max-width: 760px) 100vw, 58vw" />
            <div className="hero-visual-shape" aria-hidden="true"/>
            <div className="hero-floating-note"><span className="floating-note-icon"><Sparkles size={17}/></span><span><small>{fa ? 'کالکشن جدید' : 'JUST LANDED'}</small><b>{fa ? 'فصل تازه، نگاه تازه' : 'A fresh point of view'}</b></span><ArrowUpRight size={17}/></div>
            <div className="hero-side-index" role="img" aria-label={fa ? 'بخش ۱ از ۴' : 'Section 1 of 4'}><span>01</span><i/><span>04</span></div>
            <span className="hero-image-caption">NOORÉVA / SPRING EDITION</span>
          </div>
          <div className="hero-scroll-cue"><span/>{fa ? 'ادامه بده و کشف کن' : 'SCROLL TO DISCOVER'}</div>
        </section>

        <section className="service-ribbon" aria-label={fa ? 'خدمات نوروا' : 'NOORÉVA services'}>
          <div><Truck size={20}/><span><b>{fa ? 'ارسال سریع' : 'Fast delivery'}</b><small>{fa ? 'به سراسر ایران' : 'Across the country'}</small></span></div>
          <div><BadgeCheck size={20}/><span><b>{fa ? 'اصالت کالا' : 'Authentic pieces'}</b><small>{fa ? 'انتخاب با اطمینان' : 'Shop with confidence'}</small></span></div>
          <div><ShieldCheck size={20}/><span><b>{fa ? 'خرید امن' : 'Secure shopping'}</b><small>{fa ? 'تجربه‌ای آسوده' : 'A smoother experience'}</small></span></div>
          <div><CircleHelp size={20}/><span><b>{fa ? 'همراه انتخاب تو' : 'Here to help'}</b><small>{fa ? 'راهنمایی تخصصی' : 'Personal guidance'}</small></span></div>
        </section>

        <section className="quick-discovery-strip" data-reveal aria-label={fa ? 'کشف سریع محصولات' : 'Quick product discovery'}>
          <span className="quick-discovery-label">{fa ? 'دنبال چی هستی؟' : 'I AM LOOKING FOR'}</span>
          <div className="quick-discovery-links">
            <Link href={`/${locale}/eyewear?frame=Aviator`}>{fa ? 'فریم خلبانی' : 'Aviator frames'} <i>↗</i></Link>
            <Link href={`/${locale}/eyewear?feature=Polarized`}>{fa ? 'عدسی پلاریزه' : 'Polarized lenses'} <i>↗</i></Link>
            <Link href={`/${locale}/eyewear?feature=Photochromic`}>{fa ? 'فوتوکرومیک' : 'Photochromic'} <i>↗</i></Link>
            <Link href={`/${locale}/accessories`}>{fa ? 'اکسسوری' : 'Accessories'} <i>↗</i></Link>
            <Link href={`/${locale}/find-your-frame`}>{fa ? 'پیشنهاد برای فرم صورتم' : 'For my face shape'} <i>↗</i></Link>
          </div>
        </section>

        <section className="category-explorer section-wrap" data-reveal>
          <div className="modern-section-heading">
            <div><span className="modern-kicker"><i/> {fa ? 'از کجا شروع کنیم؟' : 'FIND YOUR WAY'}</span><h2>{fa ? 'دنیای عینک، به سبک تو' : 'Your eyewear world, your way'}</h2></div>
            <Link href={`/${locale}/eyewear`} className="modern-arrow-link">{fa ? 'همه دسته‌بندی‌ها' : 'All categories'} <ArrowUpLeft size={17}/></Link>
          </div>
          <div className="category-card-grid">
            {categories.map((item, index) => <Link href={item.href} className={`category-feature-card ${item.tint}`} key={item.title} style={{'--card-order': index} as CSSProperties & { '--card-order': number }}>
              <div className="category-card-depth">
                <span className="category-card-number">{item.mark} / NOORÉVA</span>
                <div className="category-card-image"><Image src={item.image} alt="" fill sizes="(max-width: 650px) 46vw, 25vw"/></div>
                <div className="category-card-copy"><span>{item.sub}</span><h3>{item.title}</h3><i><ArrowUpLeft size={17}/></i></div>
              </div>
            </Link>)}
          </div>
        </section>

        <section className="shape-discovery section-wrap" data-reveal>
          <div className="modern-section-heading shape-heading">
            <div><span className="modern-kicker"><i/> {fa ? 'انتخاب براساس فرم' : 'SHOP BY SHAPE'}</span><h2>{fa ? 'فرمی که به تو می‌آید' : 'Find the shape that fits'}</h2><p>{fa ? 'از فرم‌های کلاسیک تا انتخاب‌های جسورانه، از همین‌جا شروع کن.' : 'From timeless silhouettes to bold statements, start with the shape you love.'}</p></div>
            <div className="shape-arrows"><button onClick={() => setShapeIndex((v) => (v - 1 + shapes.length) % shapes.length)} aria-label={fa ? 'فرم قبلی' : 'Previous shape'}><ChevronRight size={19}/></button><button onClick={() => setShapeIndex((v) => (v + 1) % shapes.length)} aria-label={fa ? 'فرم بعدی' : 'Next shape'}><ChevronLeft size={19}/></button></div>
          </div>
          <div className="shape-stage">
            {shapes.map((shape, index) => <Link key={shape.type} href={`/${locale}/eyewear?frame=${encodeURIComponent(shape.en)}`} className={`shape-tile ${shape.type} ${index === shapeIndex ? 'is-current' : ''}`} onMouseEnter={() => setShapeIndex(index)}>
              <span className="shape-tile-index">0{index + 1}</span><FrameSilhouette type={shape.type} /><strong>{fa ? shape.fa : shape.en}</strong><small>{shape.hint}</small><span className="shape-tile-arrow"><ArrowUpLeft size={17}/></span>
            </Link>)}
          </div>
          <div className="shape-progress"><span style={{width: `${((shapeIndex + 1) / shapes.length) * 100}%`}}/></div>
        </section>

        <section className="products-edit section-wrap" data-reveal>
          <div className="modern-section-heading products-head">
            <div><span className="modern-kicker"><i/> {fa ? 'محبوب‌های نوروا' : 'THE PEOPLE’S PICKS'}</span><h2>{fa ? 'انتخاب‌هایی که دوستشان دارند' : 'Frames worth a second look'}</h2><p>{fa ? 'پرفروش‌ها و تازه‌رسیده‌های این روزهای بوتیک.' : 'Best-loved pieces and new arrivals from the boutique.'}</p></div>
            <div className="products-head-actions"><div className="product-tabs" role="tablist" aria-label={fa ? 'فیلتر محصولات منتخب' : 'Featured product filters'}><button role="tab" aria-selected={activeTab === 'all'} className={activeTab === 'all' ? 'active' : ''} onClick={() => setActiveTab('all')}>{fa ? 'همه' : 'All'}</button><button role="tab" aria-selected={activeTab === 'sun'} className={activeTab === 'sun' ? 'active' : ''} onClick={() => setActiveTab('sun')}>{fa ? 'آفتابی' : 'Sunglasses'}</button><button role="tab" aria-selected={activeTab === 'optical'} className={activeTab === 'optical' ? 'active' : ''} onClick={() => setActiveTab('optical')}>{fa ? 'طبی' : 'Optical'}</button><button role="tab" aria-selected={activeTab === 'new'} className={activeTab === 'new' ? 'active' : ''} onClick={() => setActiveTab('new')}>{fa ? 'تازه‌رسیده' : 'New in'}</button></div><Link href={`/${locale}/eyewear`} className="modern-arrow-link">{fa ? 'مشاهده فروشگاه' : 'Shop all'} <ArrowUpLeft size={17}/></Link></div>
          </div>
          <div className="product-grid modern-product-grid">{shownProducts.map((product, index) => <div className="modern-product-entry" key={`${activeTab}-${product.id}`} style={{ "--product-order": index } as CSSProperties & { "--product-order": number }}><ProductCard product={product} locale={locale}/></div>)}</div>
        </section>

        <section className="campaign-split section-wrap" data-reveal>
          <div className="campaign-image"><Image src="/images/editorial/nooreva-model.webp" alt={fa ? 'استایل عینک نوروا' : 'NOORÉVA eyewear editorial'} fill sizes="(max-width: 760px) 100vw, 52vw"/><span className="campaign-sticker" aria-label={fa ? "استایل، نه قانون" : "Style, not rules"}>{fa ? <>استایل،<br/>نه قانون</> : <>STYLE<br/>NOT RULES</>}</span></div>
          <div className="campaign-copy"><span className="modern-kicker"><i/> {fa ? 'استایل، فقط یک انتخاب نیست' : 'MORE THAN AN ACCESSORY'}</span><h2>{fa ? <>عینکی که<br/><em>داستان تو را بگوید.</em></> : <>A frame that<br/><em>speaks your language.</em></>}</h2><p>{fa ? 'به‌جای دنبال‌کردن ترندها، فرمی را پیدا کن که با چهره، شخصیت و روزمرگی تو هماهنگ باشد.' : 'Look beyond trends. Find a shape that works with your face, your character and your everyday.'}</p><Link href={`/${locale}/find-your-frame`} className="button button-dark">{fa ? 'راهنمای انتخاب فریم' : 'Find your fit'} <ArrowUpLeft size={17}/></Link><div className="campaign-counter"><b>NOORÉVA</b><span>02 / 04</span></div></div>
        </section>

        <div data-reveal><InteractiveProductStand locale={locale} products={eyewear.filter((p) => p.featured).slice(0, 6)}/></div>

        <section className="lens-feature-section section-wrap" data-reveal>
          <div className="modern-section-heading"><div><span className="modern-kicker"><i/> {fa ? 'انتخاب دقیق‌تر' : 'DETAILS THAT MATTER'}</span><h2>{fa ? 'جزئیات عدسی را بشناس' : 'Get to know your lenses'}</h2><p>{fa ? 'فقط فریم مهم نیست؛ ویژگی عدسی تجربه دید تو را می‌سازد.' : 'The right lenses make the difference between looking good and seeing well.'}</p></div><Link href={`/${locale}/eyewear`} className="modern-arrow-link">{fa ? 'راهنمای عدسی' : 'Lens guide'} <ArrowUpLeft size={17}/></Link></div>
          <div className="lens-feature-grid">
            <Link href={`/${locale}/eyewear?feature=Polarized`} className="lens-feature-card lens-polarized"><span>01 / POLARIZED</span><div className="lens-orb orb-one"/><h3>{fa ? 'پلاریزه' : 'Polarized'}</h3><p>{fa ? 'برای روزهای روشن و بازتاب کمتر' : 'For brighter days and reduced glare'}</p><ArrowUpLeft size={18}/></Link>
            <Link href={`/${locale}/eyewear?feature=Photochromic`} className="lens-feature-card lens-photo"><span>02 / PHOTOCHROMIC</span><div className="lens-orb orb-two"/><h3>{fa ? 'فوتوکرومیک' : 'Photochromic'}</h3><p>{fa ? 'هماهنگ با تغییر نور محیط' : 'Adapts as the light changes'}</p><ArrowUpLeft size={18}/></Link>
            <Link href={`/${locale}/eyewear?feature=Gradient`} className="lens-feature-card lens-gradient"><span>03 / GRADIENT</span><div className="lens-orb orb-three"/><h3>{fa ? 'گرادیانی' : 'Gradient'}</h3><p>{fa ? 'تعادل نور و جلوه‌ای متفاوت' : 'A softer transition of tint'}</p><ArrowUpLeft size={18}/></Link>
          </div>
        </section>

        <div data-reveal><FinderBanner locale={locale}/></div>

        <section className="brand-marquee-section" data-reveal>
          <div className="brand-marquee-intro"><span className="modern-kicker"><i/> {fa ? 'برندهای منتخب' : 'THE BRANDS WE LOVE'}</span><h2>{fa ? 'نام‌هایی با امضای خاص' : 'Distinctive names, lasting design'}</h2></div>
          <div className="brand-marquee"><div className="brand-marquee-track">{['RAY-BAN','OAKLEY','HAWKERS','COACH','MUSTANG','POLICE','RAY-BAN','OAKLEY','HAWKERS','COACH','MUSTANG','POLICE'].map((brand, index) => <span key={`${brand}-${index}`}>{brand}<i>✳</i></span>)}</div></div>
          <Link href={`/${locale}/brands`} className="modern-arrow-link brand-more">{fa ? 'دیدن تمام برندها' : 'Explore all brands'} <ArrowUpLeft size={17}/></Link>
        </section>

        <div data-reveal><JournalTeaser locale={locale}/></div>

        <section className="closing-cta section-wrap" data-reveal>
          <div><span className="modern-kicker"><i/> NOORÉVA / YOUR NEXT FRAME</span><h2>{fa ? <>نگاه تازه‌ات<br/><em>از همین‌جا شروع می‌شود.</em></> : <>A new point of view<br/><em>starts right here.</em></>}</h2><p>{fa ? 'مجموعه را کشف کن و فریم بعدی‌ات را پیدا کن.' : 'Explore the edit and meet the frame you have been looking for.'}</p></div><Link href={`/${locale}/eyewear`} className="button button-accent">{fa ? 'شروع کشف' : 'Start exploring'} <ArrowUpLeft size={17}/></Link>
        </section>
      </main>
    </>
  );
}
