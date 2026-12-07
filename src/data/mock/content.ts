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

No fixed rule should outweigh your own taste and comfort.` }, category: 'Style guide', author: 'NOORÉVA Editorial', date: '2026-11-21', readTime: 5, image: '/images/editorial/nooreva-face-finder.webp', status: 'published', views: 1840 },
  { id: 'a-02', slug: 'care-for-your-frames', title: { fa: 'چطور از فریم عینک مراقبت کنیم؟', en: 'A Better Way to Care for Your Frames' }, excerpt: { fa: 'چند عادت ساده برای حفظ زیبایی و عمر عینک.', en: 'Small habits that help preserve the finish and life of your frames.' }, content: { fa: `برای تمیز کردن فریم و عدسی از دستمال مخصوص میکروفایبر استفاده کنید و از پاک کردن لنز با لباس یا دستمال کاغذی خودداری کنید.

هنگامی که از عینک استفاده نمی‌کنید، آن را داخل جعبه مناسب قرار دهید. گرمای شدید و فشار روی دسته‌ها می‌تواند به فریم آسیب بزند.

اسپری و محلول مناسب عدسی را طبق دستور سازنده انتخاب کنید.`, en: `Use a clean microfiber cloth for your frames and lenses. Avoid wiping lenses with clothing or paper towels.

When not in use, keep your glasses in a protective case. Excessive heat and pressure on the temples may damage the frame.

Choose lens sprays and solutions according to the manufacturer’s instructions.` }, category: 'Care', author: 'NOORÉVA Editorial', date: '2026-11-18', readTime: 4, image: '/images/editorial/nooreva-editorial-charcoal.webp', status: 'published', views: 1230 },
  { id: 'a-03', slug: 'lens-materials', title: { fa: 'آشنایی با متریال‌های لنز', en: 'Understanding Lens Materials' }, excerpt: { fa: 'نگاهی ساده به تفاوت مواد و ویژگی‌های لنزهای عینک.', en: 'A simple look at common lens materials and their characteristics.' }, content: { fa: `مواد مختلف لنز بر وزن، مقاومت در برابر ضربه، شفافیت و ویژگی‌های نوری تأثیر می‌گذارند. انتخاب مناسب به نسخه، نیاز روزانه و توصیه متخصص اپتیک بستگی دارد.

برای مقایسه لنزها، تنها به نام ماده توجه نکنید؛ پوشش‌ها، شاخص شکست و استانداردهای محافظتی را نیز بررسی کنید.`, en: `Lens materials influence weight, impact resistance, clarity and optical characteristics. The right choice depends on prescription, daily needs and professional optical advice.

When comparing lenses, look beyond the material name and consider coatings, refractive index and relevant protection standards.` }, category: 'Knowledge', author: 'NOORÉVA Editorial', date: '2026-11-12', readTime: 6, image: '/images/editorial/nooreva-editorial-ivory.webp', status: 'draft', views: 0 },
  { id: 'a-04', slug: 'the-language-of-lens-colour', title: { fa: 'زبان رنگ در انتخاب لنز', en: 'The Language of Lens Colour' }, excerpt: { fa: 'چطور رنگ و تیرگی عدسی بر تجربهٔ دید و ظاهر فریم اثر می‌گذارد؟', en: 'How tint and lens tone shape the look of a frame and the way you experience light.' }, content: { fa: `رنگ عدسی تنها یک انتخاب ظاهری نیست. هر طیف می‌تواند کنتراست، ادراک رنگ و حس کلی عینک را تغییر دهد. برای انتخاب، شرایط نوری و کاربرد روزانه را در نظر بگیر.

عدسی‌های خاکستری معمولاً ظاهر رنگ‌ها را طبیعی‌تر نگه می‌دارند؛ طیف‌های قهوه‌ای و کهربایی ممکن است کنتراست را در برخی موقعیت‌ها برجسته‌تر کنند. نتیجهٔ واقعی به کیفیت عدسی و شرایط استفاده وابسته است.

برای انتخاب نهایی، ویژگی‌های اپتیکی و استانداردهای محافظتی را در کنار رنگ بررسی کن.`, en: `Lens colour is more than a styling decision. Each tint can influence contrast, colour perception and the overall character of a frame. Consider lighting conditions and daily use before choosing.

Grey tints generally preserve a more neutral colour impression, while brown and amber tones may emphasise contrast in some environments. The result depends on lens quality and conditions.

Review optical properties and protection standards alongside colour before making a final choice.` }, category: 'Lens education', author: 'NOORÉVA Editorial', date: '2026-11-09', readTime: 5, image: '/images/boutique/nooreva-exterior.webp', status: 'published', views: 960, popularity: 82 },
  { id: 'a-05', slug: 'small-details-big-difference', title: { fa: 'جزئیات کوچک، تفاوتی بزرگ', en: 'Small Details, A Lasting Difference' }, excerpt: { fa: 'از لولا تا دسته؛ جزئیاتی که کیفیت استفادهٔ روزمره را شکل می‌دهند.', en: 'From hinges to temples, the small decisions that shape everyday comfort.' }, content: { fa: `کیفیت یک فریم فقط در نمای روبه‌رو دیده نمی‌شود. اتصال لولاها، تعادل وزن، پرداخت لبه‌ها و فرم دسته‌ها در تجربهٔ روزمره نقش دارند.

هنگام بررسی عینک، باز و بسته شدن نرم دسته‌ها و قرارگیری راحت روی بینی را هم امتحان کن. یک فریم خوب باید در کنار ظاهر زیبا، حس طبیعی و متعادلی داشته باشد.`, en: `A frame’s quality is not visible only from the front. Hinge construction, weight balance, edge finishing and temple design all contribute to daily comfort.

When trying a pair, check how smoothly the temples open and close and how naturally the frame rests on your nose. A considered frame should feel as balanced as it looks.` }, category: 'Design notes', author: 'NOORÉVA Editorial', date: '2026-11-05', readTime: 4, image: '/images/boutique/nooreva-interior.webp', status: 'published', views: 1410, popularity: 91 },
  { id: 'a-06', slug: 'building-a-personal-eyewear-edit', title: { fa: 'ساختن مجموعه‌ای شخصی از عینک‌ها', en: 'Building a Personal Eyewear Edit' }, excerpt: { fa: 'چطور میان فریم روزمره، انتخاب شاخص و عینک آفتابی تعادل بسازیم؟', en: 'A thoughtful balance of everyday frames, statement pieces and sunglasses.' }, content: { fa: `مجموعه‌ای کاربردی از عینک‌ها لازم نیست بزرگ باشد. بهتر است هر فریم نقش مشخصی در سبک زندگی تو داشته باشد: یک انتخاب روزمره، یک گزینهٔ شاخص و عینکی برای نور و فضای باز.

به رنگ‌هایی فکر کن که بیشتر می‌پوشی و فرم‌هایی که با آن‌ها احساس راحتی داری. هماهنگی میان فریم‌ها به معنی یکسان بودن آن‌ها نیست؛ شخصیت هر انتخاب می‌تواند متفاوت باشد.`, en: `A useful eyewear collection does not need to be large. Give each frame a clear role: an everyday pair, a statement option and sunglasses for bright conditions.

Think about the colours you wear most and the silhouettes that feel comfortable. A cohesive edit does not mean every pair must look alike; each choice can have its own character.` }, category: 'Personal style', author: 'NOORÉVA Editorial', date: '2026-10-30', readTime: 6, image: '/images/campaign/nooreva-sunlight-editorial.webp', status: 'published', views: 2180, popularity: 97 },
  { id: 'a-07', slug: 'careful-storage-for-everyday-frames', title: { fa: 'نگهداری درست از عینک در طول روز', en: 'Caring for Frames Between Uses' }, excerpt: { fa: 'چند نکته برای نگهداری ایمن فریم در خانه، کیف و سفر.', en: 'Simple ways to protect your frame at home, in your bag and while travelling.' }, content: { fa: `وقتی عینک را استفاده نمی‌کنی، آن را با عدسی رو به بالا روی سطح تمیز قرار بده یا داخل جعبهٔ مناسب بگذار. قرار گرفتن طولانی در گرمای خودرو یا کنار منابع حرارتی می‌تواند به فریم و پوشش عدسی آسیب بزند.

برای حمل روزانه، جعبه‌ای انتخاب کن که فریم درون آن آزادانه حرکت نکند. دستمال میکروفایبر تمیز را جداگانه نگه دار تا ذرات روی آن باعث خراش نشوند.`, en: `When you are not wearing your glasses, place them on a clean surface with the lenses facing upward or store them in a suitable case. Prolonged heat, such as inside a car, may affect frames and lens coatings.

Choose an everyday case that keeps the frame from moving around. Keep a clean microfibre cloth separate so trapped particles do not scratch the lenses.` }, category: 'Care', author: 'NOORÉVA Editorial', date: '2026-10-24', readTime: 4, image: '/images/products/nooreva-case.svg', status: 'published', views: 870, popularity: 74 },
  { id: 'a-08', slug: 'reading-frame-proportions', title: { fa: 'خواندن تناسبات یک فریم', en: 'Reading the Proportions of a Frame' }, excerpt: { fa: 'عرض عدسی، پل بینی و طول دسته چه چیزی دربارهٔ تناسب عینک می‌گویند؟', en: 'What lens width, bridge size and temple length tell you about fit.' }, content: { fa: `اعداد درج‌شده روی دستهٔ عینک راهی برای شناخت ابعاد فریم هستند. عرض عدسی و پل بینی بر جای‌گیری فریم در مرکز صورت اثر می‌گذارند و طول دسته به راحتی پشت گوش کمک می‌کند.

این اندازه‌ها را در کنار عرض کلی فریم و فرم صورت بررسی کن. اندازهٔ مناسب فقط یک عدد ثابت نیست؛ نحوهٔ قرار گرفتن عینک و احساس راحتی مهم‌تر است.`, en: `The numbers printed on a frame are a useful way to understand its proportions. Lens width and bridge size influence how the frame sits across the centre of your face, while temple length affects comfort behind the ears.

Consider these measurements alongside total frame width and your face shape. Fit is not one isolated number; how the glasses sit and feel matters most.` }, category: 'Knowledge', author: 'NOORÉVA Editorial', date: '2026-10-18', readTime: 5, image: '/images/archive-assets/gold-aviator-angle-reference.webp', status: 'published', views: 1120, popularity: 86 },
  { id: 'a-09', slug: 'a-quieter-kind-of-statement', title: { fa: 'انتخابی آرام، امضایی ماندگار', en: 'A Quieter Kind of Statement' }, excerpt: { fa: 'گاهی تناسب، متریال و یک جزئیات دقیق بیشتر از یک فرم پرزرق‌وبرق حرف می‌زنند.', en: 'Sometimes proportion, material and one considered detail say more than a bold silhouette.' }, content: { fa: `استایل شخصی همیشه با انتخاب‌های پررنگ ساخته نمی‌شود. گاهی یک فریم ساده با تناسب درست و متریال باکیفیت، به بخشی ماندگار از ظاهر روزمره تبدیل می‌شود.

به کیفیت پرداخت، وزن و تعادل رنگ توجه کن. انتخابی که هر روز با آن احساس راحتی می‌کنی، معمولاً از هر ترندی ماندگارتر است.`, en: `Personal style is not always built through bold choices. A quiet frame with thoughtful proportions and considered material can become a lasting part of an everyday wardrobe.

Look closely at finishing, weight and colour balance. A pair that feels right every day may outlast any passing trend.` }, category: 'Personal style', author: 'NOORÉVA Editorial', date: '2026-10-11', readTime: 4, image: '/images/archive-assets/black-sunglasses-cutout-reference.webp', status: 'published', views: 1760, popularity: 94 }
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
  { id: 'NR-2044', customer: 'نیلوفر حسینی', date: '۱۴۰۵/۰۹/۰۴', total: 620000, status: 'لغو شده', items: 1 },
  { id: 'NR-2043', customer: 'سیاوش رحیمی', date: '۱۴۰۵/۰۹/۰۳', total: 2150000, status: 'مرجوع شده', items: 1 }
];
