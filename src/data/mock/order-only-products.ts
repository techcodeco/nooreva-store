import type { Product } from '@/types';

/**
 * Order-linked demo products that are intentionally kept out of the public
 * catalogue grid, but still have a real product-detail route for order review.
 */
export const orderOnlyProducts: Product[] = [
  {
    id: 'order-aria-frame',
    slug: 'aria-optical-frame',
    title: { fa: 'فریم طبی Aria', en: 'Aria Optical Frame' },
    subtitle: { fa: 'فرمی دقیق برای استفاده روزمره', en: 'A considered frame for everyday wear' },
    description: { fa: 'فریم طبی با خطوط متعادل و پرداخت لاک‌پشتی؛ اطلاعات این محصول در کاتالوگ نمایشی سفارش ثبت شده است.', en: 'An optical frame with balanced lines and a tortoise finish. This item is retained as an order-linked demo product.' },
    features: { fa: ['فریم سبک', 'پرداخت لاک‌پشتی', 'مناسب عدسی طبی'], en: ['Lightweight frame', 'Tortoise finish', 'Prescription lens ready'] },
    category: 'eyewear', brandId: 'noreva', brandName: 'NOORÉVA', audience: 'unisex',
    suitableFaceShapes: ['oval', 'round'], frameShape: 'Rectangle', lensColors: [],
    price: 7500000, rating: 4.7, reviewCount: 0, views: 0, comments: 0,
    status: 'published', featured: false, createdAt: '2026-11-07',
    images: ['/images/products/nooreva-studio.webp'], hoverImage: '/images/products/nooreva-studio.webp',
    variants: [{ id: 'order-aria-tortoise', colorName: { fa: 'لاک‌پشتی', en: 'Tortoise' }, colorHex: '#76513B', sku: 'NV-ARI-TOR-02', stock: 0, tryOn: { enabled: false }, images: ['/images/products/nooreva-studio.webp'] }],
    specs: { lensWidth: 52, bridgeWidth: 18, templeLength: 142, frameWidth: 138, frameMaterial: 'Acetate', lensMaterial: 'Demo optical lens', hingeType: 'Standard hinge' },
    tryOnEnabled: false
  },
  {
    id: 'order-clear-lens',
    slug: 'everyday-clear-lenses',
    title: { fa: 'عدسی شفاف روزمره', en: 'Everyday Clear Lenses' },
    subtitle: { fa: 'شفافیت ساده با پوشش ضدبازتاب', en: 'Clear vision with an anti-reflective finish' },
    description: { fa: 'عدسی شفاف نمونه برای سفارش‌های نمایشی؛ انتخاب دقیق نمره و نسخه باید در فرایند سفارش واقعی ثبت شود.', en: 'A clear demo lens item. Prescription details belong to the real checkout flow.' },
    features: { fa: ['شفاف', 'پوشش ضدبازتاب', 'قابل سفارش با نسخه'], en: ['Clear lens', 'Anti-reflective finish', 'Prescription-ready'] },
    category: 'contact-lens', brandId: 'noreva', brandName: 'NOORÉVA', audience: 'unisex',
    suitableFaceShapes: [], frameShape: '—', lensColors: ['Clear'],
    price: 5400000, rating: 4.6, reviewCount: 0, views: 0, comments: 0,
    status: 'published', featured: false, createdAt: '2026-11-07',
    images: ['/images/products/aura-contact-hazel.svg'], hoverImage: '/images/products/aura-contact-hazel.svg',
    variants: [{ id: 'order-clear-lens-default', colorName: { fa: 'شفاف', en: 'Clear' }, colorHex: '#DCE9E8', sku: 'NV-LNS-CLR-01', stock: 0, tryOn: { enabled: false }, images: [] }],
    specs: { lensMaterial: 'Demo optical polymer', lensFeatures: ['Anti-reflective'], uvProtection: 'Not specified' },
    tryOnEnabled: false
  },
  {
    id: 'order-lens-spray',
    slug: 'lens-cleaning-spray',
    title: { fa: 'اسپری پاک‌کننده عدسی', en: 'Lens Cleaning Spray' },
    subtitle: { fa: 'مراقبت روزانه از سطح عدسی', en: 'Everyday care for lens surfaces' },
    description: { fa: 'اسپری پاک‌کننده نمونه با حجم ۱۰۰ میلی‌لیتر؛ اطلاعات ترکیبات و دستور مصرف باید پیش از عرضه واقعی تأیید شوند.', en: 'A 100 ml demo cleaning spray. Ingredients and usage instructions must be verified before commercial release.' },
    features: { fa: ['حجم ۱۰۰ میلی‌لیتر', 'مناسب نظافت عدسی', 'بسته‌بندی قابل حمل'], en: ['100 ml volume', 'For lens cleaning', 'Portable packaging'] },
    category: 'lens-care', accessoryType: 'eyewear-cleaning', brandId: 'noreva', brandName: 'NOORÉVA', audience: 'unisex',
    suitableFaceShapes: [], price: 750000, rating: 4.5, reviewCount: 0, views: 0, comments: 0,
    status: 'published', featured: false, createdAt: '2026-11-07',
    images: ['/images/products/nooreva-lens-care.svg'], hoverImage: '/images/products/nooreva-lens-care.svg',
    variants: [{ id: 'order-lens-spray-100', colorName: { fa: '۱۰۰ میلی‌لیتر', en: '100 ml' }, colorHex: '#B9DCE2', sku: 'NV-CARE-SPR-02', stock: 0, tryOn: { enabled: false }, images: [] }],
    specs: { packageVolume: '100 ml', use: 'Lens cleaning' },
    tryOnEnabled: false
  }
];
