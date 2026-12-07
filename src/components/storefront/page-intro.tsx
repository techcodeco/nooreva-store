import type { ReactNode } from 'react';

export type PageIntroKind =
  | 'eyewear'
  | 'contact-lenses'
  | 'accessories'
  | 'brands'
  | 'services'
  | 'stands'
  | 'faq'
  | 'lens-care'
  | 'contact'
  | 'compare'
  | 'brand-detail'
  | 'privacy'
  | 'terms'
  | 'virtual-store';

type Copy = { eyebrow: string; title: string; description: string; quote: string };
type LocalizedCopy = Record<'fa' | 'en', Copy>;

const pageCopy: Record<PageIntroKind, LocalizedCopy> = {
  eyewear: {
    fa: { eyebrow: 'NOORÉVA / EYEWEAR COLLECTION', title: 'فریم‌هایی برای نگاه تو', description: 'از عینک‌های آفتابی تا فریم‌های طبی؛ مجموعه‌ای گزیده با تمرکز بر تناسب، کیفیت و طراحی.', quote: 'انتخاب درست، از جایی آغاز می‌شود که جزئیات را می‌بینی.' },
    en: { eyebrow: 'NOORÉVA / EYEWEAR COLLECTION', title: 'Frames for your point of view', description: 'Explore a considered edit of sunglasses and optical frames, selected for fit, quality and design.', quote: 'A thoughtful choice begins when you notice the details.' }
  },
  'contact-lenses': {
    fa: { eyebrow: 'NOORÉVA / CONTACT LENSES', title: 'وضوحی نزدیک به نگاه تو', description: 'لنزهای تماسی را با توجه به نیاز، رنگ و سبک زندگی‌ات بررسی کن.', quote: 'گاهی طبیعی‌ترین تغییر، همان چیزی‌ست که نگاهت را روشن‌تر می‌کند.' },
    en: { eyebrow: 'NOORÉVA / CONTACT LENSES', title: 'Clarity, close to you', description: 'Explore contact lenses by your needs, preferred color and everyday routine.', quote: 'Sometimes the most natural change is the one that brings your view into focus.' }
  },
  accessories: {
    fa: { eyebrow: 'NOORÉVA / ACCESSORIES & CARE', title: 'جزئیات کوچک، تفاوتی ماندگار', description: 'از جعبه و بند عینک تا ابزار مراقبت؛ همراه‌هایی برای نگهداری بهتر از انتخابت.', quote: 'آنچه با دقت انتخاب می‌شود، شایستهٔ مراقبتی به همان اندازه دقیق است.' },
    en: { eyebrow: 'NOORÉVA / ACCESSORIES & CARE', title: 'Small details, lasting difference', description: 'Discover cases, straps and care essentials made to look after the pieces you love.', quote: 'What is chosen with care deserves to be cared for just as thoughtfully.' }
  },
  brands: {
    fa: { eyebrow: 'NOORÉVA / THE BRAND EDIT', title: 'امضای نام‌های ماندگار', description: 'برندهایی را کشف کن که هرکدام زبان ویژه‌ای در طراحی و جهان‌بینی خود دارند.', quote: 'طراحی ماندگار، پیش از آن‌که دیده شود، احساس می‌شود.' },
    en: { eyebrow: 'NOORÉVA / THE BRAND EDIT', title: 'The signature of lasting names', description: 'Meet eyewear houses with their own language, design heritage and point of view.', quote: 'Enduring design is felt long before it is noticed.' }
  },
  services: {
    fa: { eyebrow: 'NOORÉVA / PERSONAL GUIDANCE', title: 'همراهی در مسیر انتخاب', description: 'از شناخت فرم فریم تا پیش‌نمایش و مشاوره؛ راه‌هایی برای انتخابی آگاهانه‌تر.', quote: 'انتخاب بهتر، با پرسیدن سؤال درست آغاز می‌شود.' },
    en: { eyebrow: 'NOORÉVA / PERSONAL GUIDANCE', title: 'Thoughtful guidance at every step', description: 'From frame guidance to visual previews and personal shopping, find the support that fits.', quote: 'A better choice begins with the right question.' }
  },
  stands: {
    fa: { eyebrow: 'NOORÉVA / SIGNATURE DISPLAY', title: 'ویترینی از انتخاب‌های نوروا', description: 'فریم‌های منتخب را در ویترینی متفاوت ببین و جزئیات هرکدام را از نزدیک کشف کن.', quote: 'گاهی برای پیدا کردن انتخاب خودت، کافی‌ست از زاویه‌ای تازه نگاه کنی.' },
    en: { eyebrow: 'NOORÉVA / SIGNATURE DISPLAY', title: 'A display of considered choices', description: 'Explore selected frames in a different setting and take a closer look at every detail.', quote: 'Sometimes finding your choice begins with seeing things from a new angle.' }
  },
  faq: {
    fa: { eyebrow: 'NOORÉVA / CLIENT CARE', title: 'پاسخ‌هایی برای انتخابی آسوده', description: 'پاسخ پرسش‌های رایج دربارهٔ محصولات، سفارش و تجربهٔ خرید در نوروا.', quote: 'آرامش در انتخاب، از دانستن جزئیات آغاز می‌شود.' },
    en: { eyebrow: 'NOORÉVA / CLIENT CARE', title: 'Clarity for a more confident choice', description: 'Find answers about our frames, orders and the NOORÉVA shopping experience.', quote: 'Confidence begins with knowing the details.' }
  },
  'lens-care': {
    fa: { eyebrow: 'NOORÉVA / LENS CARE', title: 'مراقبت، بخشی از انتخاب است', description: 'محصولات نگهداری و مراقبت لنز را در مجموعه‌ای مستقل و کاربردی ببین.', quote: 'ماندگاری زیبایی، به مراقبتی پیوسته نیاز دارد.' },
    en: { eyebrow: 'NOORÉVA / LENS CARE', title: 'Care is part of the choice', description: 'Explore lens-care and maintenance essentials in a dedicated collection.', quote: 'What lasts beautifully is cared for consistently.' }
  },
  contact: {
    fa: { eyebrow: 'NOORÉVA / CLIENT CARE', title: 'در ارتباط باشیم', description: 'برای پرسش‌ها، راهنمایی خرید یا همراهی بیشتر، پیام خودت را برای ما بفرست.', quote: 'گفت‌وگوی خوب، آغاز تجربه‌ای بهتر است.' },
    en: { eyebrow: 'NOORÉVA / CLIENT CARE', title: 'Let’s stay in touch', description: 'For questions, styling guidance or a little more help, send us a note.', quote: 'A thoughtful conversation is the beginning of a better experience.' }
  },
  compare: {
    fa: { eyebrow: 'NOORÉVA / FRAME COMPARISON', title: 'جزئیات را کنار هم ببین', description: 'ویژگی‌ها و مشخصات فریم‌های منتخب را مقایسه کن تا انتخابت روشن‌تر شود.', quote: 'وقتی تفاوت‌ها روشن شوند، انتخاب به تو نزدیک‌تر می‌شود.' },
    en: { eyebrow: 'NOORÉVA / FRAME COMPARISON', title: 'See the details side by side', description: 'Compare the features of your selected frames and make a more informed choice.', quote: 'When the differences are clear, the right choice feels closer.' }
  },
  'brand-detail': {
    fa: { eyebrow: 'NOORÉVA / BRAND HOUSE', title: 'جهانی با امضای طراحی خاص', description: 'مجموعهٔ منتخب این برند را با نگاهی دقیق به طراحی و جزئیات کشف کن.', quote: 'هر امضای ماندگار، از یک نگاه متفاوت آغاز می‌شود.' },
    en: { eyebrow: 'NOORÉVA / BRAND HOUSE', title: 'A distinct point of view', description: 'Discover this brand’s selected collection through its design language and details.', quote: 'Every lasting signature begins with a different point of view.' }
  },
  privacy: {
    fa: { eyebrow: 'NOORÉVA / CLIENT CARE', title: 'حریم خصوصی', description: 'با شیوهٔ نگهداری و استفاده از اطلاعات در تجربهٔ نوروا آشنا شو.', quote: 'اعتماد، با احترام به حریم شخصی معنا پیدا می‌کند.' },
    en: { eyebrow: 'NOORÉVA / CLIENT CARE', title: 'Privacy policy', description: 'Learn how information is handled throughout the NOORÉVA experience.', quote: 'Trust begins with respect for personal boundaries.' }
  },
  terms: {
    fa: { eyebrow: 'NOORÉVA / CLIENT CARE', title: 'قوانین و شرایط', description: 'شرایط استفاده از فروشگاه و چارچوب تجربهٔ خرید نوروا را مرور کن.', quote: 'شفافیت، پایهٔ هر همراهی ماندگار است.' },
    en: { eyebrow: 'NOORÉVA / CLIENT CARE', title: 'Terms & conditions', description: 'Review the terms that shape the NOORÉVA store and shopping experience.', quote: 'Clarity is the foundation of every lasting relationship.' }
  },
  'virtual-store': {
    fa: { eyebrow: 'NOORÉVA / STORE EXPERIENCE', title: 'به بوتیک نوروا خوش آمدی', description: 'در فضای مجازی فروشگاه قدم بزن، ویترین‌ها را کشف کن و مجموعه را از زاویه‌ای تازه ببین.', quote: 'برای کشف زیبایی، گاهی کافی‌ست قدمی به دنیایی تازه بگذاری.' },
    en: { eyebrow: 'NOORÉVA / STORE EXPERIENCE', title: 'Welcome to the NOORÉVA boutique', description: 'Step into our digital boutique, explore the displays and discover the collection from a new perspective.', quote: 'Sometimes discovery begins with a single step into a new world.' }
  }
};

export function PageIntro({
  locale,
  kind = 'eyewear',
  eyebrow,
  title,
  description,
  quote,
}: {
  locale: 'fa' | 'en';
  kind?: PageIntroKind;
  eyebrow?: string;
  title?: string;
  description?: string;
  quote?: ReactNode;
}) {
  const copy = pageCopy[kind][locale];

  return (
    <header className="dashboard-page-heading page-intro" dir={locale === 'fa' ? 'rtl' : 'ltr'}>
      <div className="page-intro-main">
        <span className="section-kicker">{eyebrow ?? copy.eyebrow}</span>
        <h1>{title ?? copy.title}</h1>
        <p>{description ?? copy.description}</p>
        <p className="page-intro-quote">{quote ?? copy.quote}</p>
      </div>
    </header>
  );
}
