import type { Article, Brand, FAQItem, Order, ServiceItem } from '@/types';

export const mockBrands: Brand[] = [
  { id: 'rayban', name: 'Ray-Ban', slug: 'ray-ban', description: { fa: 'فریم‌های نمادین با میراثی ماندگار.', en: 'Iconic frames with a lasting legacy.' }, productCount: 12 },
  { id: 'oakley', name: 'Oakley', slug: 'oakley', description: { fa: 'طراحی عملکردمحور و معاصر.', en: 'Performance-minded contemporary design.' }, productCount: 8 },
  { id: 'hawkers', name: 'Hawkers', slug: 'hawkers', description: { fa: 'استایل شهری با نگاه تازه.', en: 'Fresh perspectives on urban style.' }, productCount: 6 },
  { id: 'coach', name: 'Coach', slug: 'coach', description: { fa: 'جزئیات ظریف و طراحی فشن.', en: 'Considered details and fashion design.' }, productCount: 5 },
  { id: 'mustang', name: 'Mustang', slug: 'mustang', description: { fa: 'استایل روزمره با شخصیت.', en: 'Everyday style with character.' }, productCount: 4 },
  { id: 'aura', name: 'Aura', slug: 'aura', description: { fa: 'لنزهای رنگی با طیف‌های طبیعی.', en: 'Colored lenses with natural-looking tones.' }, productCount: 1 },
  { id: 'noreva', name: 'NOORÉVA', slug: 'noreva', description: { fa: 'انتخابی اختصاصی از بوتیک نوروا.', en: 'An exclusive edit by NOORÉVA.' }, productCount: 3 }
];

export const mockArticles: Article[] = [
  { id: 'a-01', slug: 'finding-your-frame', title: { fa: 'چطور فرم فریم مناسب خود را پیدا کنیم؟', en: 'How to Find Your Frame Shape' }, excerpt: { fa: 'راهنمایی برای شناخت فرم‌های مختلف فریم و انتخاب آگاهانه‌تر.', en: 'A considered guide to frame silhouettes and choosing with confidence.' }, content: { fa: `برای انتخاب یک فریم مناسب، ابتدا به تناسب کلی چهره و سبک شخصی خود توجه کنید. فرم فریم می‌تواند خطوط صورت را متعادل کند یا به استایل شما شخصیت بیشتری بدهد.

عرض فریم، پل بینی، طول دسته و وزن عینک را در کنار ظاهر آن بررسی کنید. راحتی در استفاده روزانه به اندازه زیبایی اهمیت دارد.

در نهایت، هیچ قانون ثابتی جای سلیقه شخصی و احساس راحتی شما را نمی‌گیرد.`, en: `Start with the overall proportions of your face and your personal style. A frame can balance facial lines or add a distinct character to your look.

Consider frame width, bridge, temple length and weight alongside appearance. Everyday comfort matters as much as aesthetics.

No fixed rule should outweigh your own taste and comfort.` }, category: 'Style guide', author: 'NOORÉVA Editorial', date: '2026-11-21', readTime: 5, image: '/images/products/nooreva-studio.webp', status: 'published', views: 1840 },
  { id: 'a-02', slug: 'care-for-your-frames', title: { fa: 'چطور از فریم عینک مراقبت کنیم؟', en: 'A Better Way to Care for Your Frames' }, excerpt: { fa: 'چند عادت ساده برای حفظ زیبایی و عمر عینک.', en: 'Small habits that help preserve the finish and life of your frames.' }, content: { fa: `برای تمیز کردن فریم و عدسی از دستمال مخصوص میکروفایبر استفاده کنید و از پاک کردن لنز با لباس یا دستمال کاغذی خودداری کنید.

هنگامی که از عینک استفاده نمی‌کنید، آن را داخل جعبه مناسب قرار دهید. گرمای شدید و فشار روی دسته‌ها می‌تواند به فریم آسیب بزند.

اسپری و محلول مناسب عدسی را طبق دستور سازنده انتخاب کنید.`, en: `Use a clean microfiber cloth for your frames and lenses. Avoid wiping lenses with clothing or paper towels.

When not in use, keep your glasses in a protective case. Excessive heat and pressure on the temples may damage the frame.

Choose lens sprays and solutions according to the manufacturer’s instructions.` }, category: 'Care', author: 'NOORÉVA Editorial', date: '2026-11-18', readTime: 4, image: '/images/products/nooreva-black-cat-eye.webp', status: 'published', views: 1230 },
  { id: 'a-03', slug: 'lens-materials', title: { fa: 'آشنایی با متریال‌های لنز', en: 'Understanding Lens Materials' }, excerpt: { fa: 'نگاهی ساده به تفاوت مواد و ویژگی‌های لنزهای عینک.', en: 'A simple look at common lens materials and their characteristics.' }, content: { fa: `مواد مختلف لنز بر وزن، مقاومت در برابر ضربه، شفافیت و ویژگی‌های نوری تأثیر می‌گذارند. انتخاب مناسب به نسخه، نیاز روزانه و توصیه متخصص اپتیک بستگی دارد.

برای مقایسه لنزها، تنها به نام ماده توجه نکنید؛ پوشش‌ها، شاخص شکست و استانداردهای محافظتی را نیز بررسی کنید.`, en: `Lens materials influence weight, impact resistance, clarity and optical characteristics. The right choice depends on prescription, daily needs and professional optical advice.

When comparing lenses, look beyond the material name and consider coatings, refractive index and relevant protection standards.` }, category: 'Knowledge', author: 'NOORÉVA Editorial', date: '2026-11-12', readTime: 6, image: '/images/products/nooreva-gold-round.webp', status: 'draft', views: 0 }
];

export const mockFaqs: FAQItem[] = [
  { id: 'f-01', question: { fa: 'چطور سفارش خود را ثبت کنم؟', en: 'How can I place an order?' }, answer: { fa: 'محصول موردنظر را انتخاب کنید، رنگ و سایز را مشخص کنید و آن را به سبد خرید اضافه کنید. این نسخه نمایشی است و پرداخت واقعی انجام نمی‌شود.', en: 'Choose a product, select its available options and add it to your bag. This is a frontend demo; no real payment is processed.' }, category: 'Orders', published: true },
  { id: 'f-02', question: { fa: 'آیا می‌توانم عینک را به‌صورت مجازی امتحان کنم؟', en: 'Can I try glasses virtually?' }, answer: { fa: 'برای محصولاتی که مجموعه تصاویر سه‌زاویه‌ای کامل دارند، قابلیت امتحان مجازی در نظر گرفته شده است.', en: 'Products with a complete three-view image set can offer a virtual try-on experience.' }, category: 'Products', published: true },
  { id: 'f-03', question: { fa: 'چگونه رنگ محصول را تغییر دهم؟', en: 'How do I change a product color?' }, answer: { fa: 'در صفحه محصول، رنگ موردنظر را انتخاب کنید. تصاویر و جزئیات همان تنوع نمایش داده می‌شود.', en: 'Select a color on the product page to view that specific variant.' }, category: 'Products', published: true },
  { id: 'f-04', question: { fa: 'آیا امکان مرجوعی وجود دارد؟', en: 'Can I return an item?' }, answer: { fa: 'شرایط مرجوعی در سیاست‌های فروشگاه درج می‌شود. اطلاعات این نسخه نمونه و نمایشی است.', en: 'Return terms will be provided in the store policy. This demo uses placeholder content.' }, category: 'Shipping', published: true }
];

export const mockServices: ServiceItem[] = [
  { id: 's-01', title: { fa: 'راهنمای انتخاب فریم', en: 'Frame consultation' }, description: { fa: 'راهنمایی برای شناخت فرم‌ها و انتخاب فریم متناسب با استایل.', en: 'Guidance to explore frame shapes and personal style.' }, icon: 'glasses', active: true },
  { id: 's-02', title: { fa: 'امتحان مجازی', en: 'Virtual try-on' }, description: { fa: 'تجربه تصویری انتخاب عینک از سه زاویه.', en: 'An image-based, three-view eyewear preview.' }, icon: 'scan-face', active: true },
  { id: 's-03', title: { fa: 'مشاوره خرید', en: 'Personal shopping' }, description: { fa: 'کمک به انتخاب محصول متناسب با نیاز و سلیقه.', en: 'Help choosing a frame that fits your needs and taste.' }, icon: 'messages-square', active: true }
];

export const mockOrders: Order[] = [
  { id: 'NR-2048', customer: 'آرزو محمدی', date: '۱۴۰۵/۰۹/۰۸', total: 8950000, status: 'تکمیل شده', items: 1 },
  { id: 'NR-2047', customer: 'محمد رضایی', date: '۱۴۰۵/۰۹/۰۷', total: 12100000, status: 'در حال پردازش', items: 2 },
  { id: 'NR-2046', customer: 'سارا کریمی', date: '۱۴۰۵/۰۹/۰۶', total: 1450000, status: 'در انتظار پرداخت', items: 1 },
  { id: 'NR-2045', customer: 'پارسا احمدی', date: '۱۴۰۵/۰۹/۰۵', total: 9850000, status: 'ارسال شده', items: 1 },
  { id: 'NR-2044', customer: 'نیلوفر حسینی', date: '۱۴۰۵/۰۹/۰۴', total: 620000, status: 'لغو شده', items: 1 }
];
