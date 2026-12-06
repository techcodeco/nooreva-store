import type { LocalizedText } from '@/types';

export interface ServiceDetailSection {
  title: LocalizedText;
  description: LocalizedText;
}

export interface ServiceDetailDefinition {
  id: string;
  slug: string;
  eyebrow: LocalizedText;
  introHeadline: LocalizedText;
  introDescription: LocalizedText;
  lead: LocalizedText;
  benefitsTitle: LocalizedText;
  benefits: ServiceDetailSection[];
  processTitle: LocalizedText;
  steps: ServiceDetailSection[];
  closingTitle: LocalizedText;
  closingDescription: LocalizedText;
  ctaLabel: LocalizedText;
  ctaHref: string;
}

export const serviceDetails: ServiceDetailDefinition[] = [
  {
    id: 's-01',
    slug: 'frame-consultation',
    eyebrow: { fa: '01 / راهنمای انتخاب شخصی', en: '01 / PERSONAL FRAME GUIDANCE' },
    introHeadline: { fa: 'فریمی پیدا کن که به تو می‌آید.', en: 'Find the frame that feels like you.' },
    introDescription: {
      fa: 'فرم چهره، تناسب فریم و سبک شخصی‌ات را کنار هم می‌گذاریم تا انتخابت فقط زیبا نباشد؛ واقعاً برای تو مناسب باشد.',
      en: 'Bring face shape, frame proportions and personal style together, so your next pair feels as right as it looks.'
    },
    lead: {
      fa: 'انتخاب فریم زمانی دلنشین‌تر می‌شود که جزئیات را بشناسی. در راهنمای انتخاب فریم نوروا، از فرم‌های مختلف و تناسب آن‌ها با ویژگی‌های چهره تا سلیقه و استفادهٔ روزمره را قدم‌به‌قدم بررسی می‌کنی.',
      en: 'Choosing a frame becomes easier when you understand the details. Explore silhouettes, facial proportions, personal taste and everyday needs through a guided, considered process.'
    },
    benefitsTitle: { fa: 'در این همراهی چه چیزی به دست می‌آوری؟', en: 'What this guidance brings' },
    benefits: [
      { title: { fa: 'شناخت فرم چهره', en: 'Face-shape insight' }, description: { fa: 'با فرم کلی چهره و ویژگی‌هایی که می‌توانند در انتخاب فریم اثر بگذارند آشنا شو.', en: 'Understand the overall shape of your face and the features that can inform a frame choice.' } },
      { title: { fa: 'تناسب، نه فقط ترند', en: 'Proportion over trends' }, description: { fa: 'عرض فریم، پل بینی و طول دسته را در کنار ظاهر و راحتی بررسی کن.', en: 'Consider frame width, bridge fit and temple length alongside appearance and comfort.' } },
      { title: { fa: 'انتخاب با امضای شخصی', en: 'A personal point of view' }, description: { fa: 'میان فرم‌های کلاسیک و انتخاب‌های شاخص، سبکی را پیدا کن که با تو هماهنگ است.', en: 'Explore timeless and expressive silhouettes to find the style that feels natural to you.' } }
    ],
    processTitle: { fa: 'از شناخت تا انتخاب', en: 'From discovery to choice' },
    steps: [
      { title: { fa: 'چهره‌ات را بررسی کن', en: 'Explore your face shape' }, description: { fa: 'تجربهٔ تحلیل فرم صورت را شروع کن و با ویژگی‌های کلی چهره‌ات آشنا شو.', en: 'Start the face-shape experience and discover your face’s broad proportions.' } },
      { title: { fa: 'فرم‌ها را مقایسه کن', en: 'Compare silhouettes' }, description: { fa: 'فرم‌های پیشنهادی را با توجه به استایل و نیاز روزمره بررسی کن.', en: 'Review frame suggestions in the context of your style and daily routine.' } },
      { title: { fa: 'انتخابت را کامل کن', en: 'Make it your own' }, description: { fa: 'مشخصات و جزئیات فریم‌های موردعلاقه‌ات را ببین و انتخاب نهایی را انجام بده.', en: 'Look closer at the specifications and details of the frames you like.' } }
    ],
    closingTitle: { fa: 'برای پیدا کردن فریم مناسب آماده‌ای؟', en: 'Ready to find your frame?' },
    closingDescription: { fa: 'از شناخت فرم چهره شروع کن و به انتخابی برس که با نگاه و سبک تو هماهنگ است.', en: 'Begin with a better understanding of your face shape and discover frames that fit your point of view.' },
    ctaLabel: { fa: 'شروع تحلیل چهره', en: 'Start face analysis' },
    ctaHref: '/find-your-frame'
  },
  {
    id: 's-02',
    slug: 'virtual-try-on',
    eyebrow: { fa: '02 / تجربهٔ تصویری محصول', en: '02 / VISUAL PRODUCT PREVIEW' },
    introHeadline: { fa: 'پیش از انتخاب، از زاویه‌ای تازه ببین.', en: 'See every detail from a fresh angle.' },
    introDescription: {
      fa: 'با پیش‌نمایش تصویری چندزاویه‌ای، جزئیات فریم را از روبه‌رو و دو نمای جانبی با دقت بیشتری بررسی کن.',
      en: 'Use a considered multi-angle preview to inspect a frame from the front and both sides before choosing.'
    },
    lead: {
      fa: 'گاهی یک تصویر روبه‌رو برای شناخت یک فریم کافی نیست. تجربهٔ امتحان مجازی نوروا کمک می‌کند تصاویر موجود محصول را از چند زاویه ببینی، رنگ و فرم را بهتر مقایسه کنی و با شناخت بیشتری به صفحهٔ محصول برگردی.',
      en: 'A single front view does not always tell the whole story. NOORÉVA’s visual preview brings available product angles together, helping you inspect shape, colour and details with more confidence.'
    },
    benefitsTitle: { fa: 'جزئیاتی که بهتر دیده می‌شوند', en: 'A closer look at the details' },
    benefits: [
      { title: { fa: 'نمای روبه‌رو', en: 'Front view' }, description: { fa: 'فرم کلی فریم، نسبت عدسی‌ها و تناسب طراحی را بررسی کن.', en: 'Review the overall silhouette, lens proportions and design balance.' } },
      { title: { fa: 'زاویه‌های جانبی', en: 'Side perspectives' }, description: { fa: 'جزئیات دسته، لولا و امتداد فریم را از دو سمت ببین.', en: 'Inspect the temples, hinges and frame profile from both sides.' } },
      { title: { fa: 'مقایسهٔ آسان‌تر', en: 'More considered comparison' }, description: { fa: 'رنگ‌ها و جزئیات محصولات را کنار هم بگذار تا انتخاب روشن‌تری داشته باشی.', en: 'Compare available colours and product details to make a more informed choice.' } }
    ],
    processTitle: { fa: 'چطور از پیش‌نمایش استفاده کنی؟', en: 'How to use the preview' },
    steps: [
      { title: { fa: 'یک فریم انتخاب کن', en: 'Choose a frame' }, description: { fa: 'به مجموعهٔ عینک‌ها برو و محصولی را که دوست داری باز کن.', en: 'Explore the eyewear collection and open a frame that catches your eye.' } },
      { title: { fa: 'نماها را مرور کن', en: 'Explore the available views' }, description: { fa: 'در محصولاتی که تصاویر لازم را دارند، بین نمای روبه‌رو و دو زاویهٔ جانبی جابه‌جا شو.', en: 'For products with the required imagery, switch between the front and two side views.' } },
      { title: { fa: 'مشخصات را بررسی کن', en: 'Review the specifications' }, description: { fa: 'پیش از افزودن به سبد، رنگ، اندازه و ویژگی‌های فنی را هم بررسی کن.', en: 'Before adding to your bag, check colour, measurements and technical details.' } }
    ],
    closingTitle: { fa: 'فریم بعدی‌ات را از نزدیک‌تر ببین.', en: 'Take a closer look at your next frame.' },
    closingDescription: { fa: 'مجموعهٔ عینک‌ها را کشف کن و محصولاتی را که پیش‌نمایش چندزاویه‌ای دارند بررسی کن.', en: 'Explore the eyewear collection and discover products with a multi-angle visual preview.' },
    ctaLabel: { fa: 'مشاهدهٔ مجموعهٔ عینک', en: 'Explore eyewear' },
    ctaHref: '/eyewear'
  },
  {
    id: 's-03',
    slug: 'personal-shopping',
    eyebrow: { fa: '03 / همراهی در خرید', en: '03 / PERSONAL SHOPPING' },
    introHeadline: { fa: 'یک انتخاب خوب، با گفت‌وگویی خوب شروع می‌شود.', en: 'A thoughtful choice starts with a conversation.' },
    introDescription: {
      fa: 'وقتی میان گزینه‌ها مرددی، نیازها و سلیقه‌ات را مرور کن و مسیر انتخاب را روشن‌تر پیش ببر.',
      en: 'When options feel overwhelming, bring your needs and preferences into focus and make the next step clearer.'
    },
    lead: {
      fa: 'هر انتخابی داستان خودش را دارد؛ از عینکی برای استفادهٔ روزانه تا فریمی برای موقعیت‌های خاص. همراهی خرید شخصی کمک می‌کند اولویت‌هایت را مشخص کنی، گزینه‌ها را آگاهانه‌تر مقایسه کنی و پرسش‌هایت را با تیم نوروا در میان بگذاری.',
      en: 'Every frame has a purpose, from an everyday essential to a piece for a particular moment. Personal shopping helps you clarify priorities, compare options thoughtfully and share your questions with the NOORÉVA team.'
    },
    benefitsTitle: { fa: 'همراهی متناسب با نیاز تو', en: 'Guidance shaped around you' },
    benefits: [
      { title: { fa: 'شناخت نیازها', en: 'Understand your needs' }, description: { fa: 'کاربرد، بودجه و شرایط استفاده را پیش از انتخاب مشخص کن.', en: 'Clarify intended use, budget and the situations your frame needs to suit.' } },
      { title: { fa: 'مقایسهٔ آگاهانه', en: 'Thoughtful comparison' }, description: { fa: 'ویژگی‌ها، طراحی و مشخصات گزینه‌های مختلف را کنار هم بررسی کن.', en: 'Compare design, features and specifications across the options you are considering.' } },
      { title: { fa: 'پاسخ به پرسش‌ها', en: 'Questions answered' }, description: { fa: 'از طریق صفحهٔ تماس، سؤال‌ها و درخواست راهنمایی‌ات را برای ما بفرست.', en: 'Use the contact page to send your questions or request further guidance.' } }
    ],
    processTitle: { fa: 'یک مسیر ساده و انسانی', en: 'A simple, human process' },
    steps: [
      { title: { fa: 'اولویت‌هایت را بنویس', en: 'Share your priorities' }, description: { fa: 'بگو دنبال چه نوع فریم یا تجربه‌ای هستی و چه چیزی برایت اهمیت بیشتری دارد.', en: 'Tell us what kind of frame or experience you are looking for and what matters most.' } },
      { title: { fa: 'گزینه‌ها را مرور کن', en: 'Review the options' }, description: { fa: 'محصولات مرتبط را با توجه به سلیقه و نیازت بررسی و مقایسه کن.', en: 'Explore relevant pieces and compare them against your preferences and needs.' } },
      { title: { fa: 'با ما در ارتباط باش', en: 'Continue the conversation' }, description: { fa: 'از صفحهٔ تماس پیام بفرست تا مسیر راهنمایی و پاسخ‌گویی ادامه پیدا کند.', en: 'Send a message through the contact page so the conversation can continue.' } }
    ],
    closingTitle: { fa: 'برای یک انتخاب مطمئن‌تر گفت‌وگو کنیم.', en: 'Let’s make your next choice clearer.' },
    closingDescription: { fa: 'نیازت را با ما در میان بگذار؛ با توجه به جزئیات، مسیر مناسب‌تری پیدا می‌کنیم.', en: 'Tell us what you need and we will help make the next step feel more considered.' },
    ctaLabel: { fa: 'ارتباط با نوروا', en: 'Contact NOORÉVA' },
    ctaHref: '/contact'
  }
];

export function getServiceDetailBySlug(slug: string) {
  return serviceDetails.find((service) => service.slug === slug);
}

export function getServiceDetailById(id: string) {
  return serviceDetails.find((service) => service.id === id);
}
