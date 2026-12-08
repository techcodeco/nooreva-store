import type { Order } from '@/types';

export type AdminOrderLine = {
  id: string;
  productId: string;
  productSlug: string;
  name: { fa: string; en: string };
  sku: string;
  category: { fa: string; en: string };
  variant: { fa: string; en: string };
  /** One or more real variant colors, rendered as visual swatches in order management. */
  variantSwatches?: string[];
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type AdminOrderTimelineEntry = {
  id: string;
  status: Order['status'];
  date: string;
  description: { fa: string; en: string };
};

export type AdminOrderDetail = {
  id: string;
  placedAt: string;
  updatedAt: string;
  buyer: { name: string; email: string; phone: string };
  recipient: { name: string; phone: string; email?: string };
  shipping: {
    province: string;
    city: string;
    address: string;
    unit?: string;
    postalCode: string;
    method: { fa: string; en: string };
    trackingCode?: string;
  };
  payment: {
    method: { fa: string; en: string };
    reference: string;
    status: { fa: string; en: string };
  };
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  items: AdminOrderLine[];
  timeline: AdminOrderTimelineEntry[];
};

const timeline = (
  prefix: string,
  entries: Array<[Order['status'], string, string, string]>
): AdminOrderTimelineEntry[] => entries.map(([status, date, fa, en], index) => ({
  id: `${prefix}-event-${index + 1}`,
  status,
  date,
  description: { fa, en }
}));

/** Fictional, frontend-only examples for the admin order-detail experience. */
export const mockOrderDetails: AdminOrderDetail[] = [
  {
    id: 'NR-2048', placedAt: '۱۴۰۵/۰۹/۰۸ · ۱۰:۴۲', updatedAt: '۱۴۰۵/۰۹/۱۰ · ۱۶:۲۰',
    buyer: { name: 'آرزو محمدی', email: 'arzu.mohammadi@example.com', phone: '0912 345 2048' },
    recipient: { name: 'آرزو محمدی', phone: '0912 345 2048', email: 'arzu.mohammadi@example.com' },
    shipping: { province: 'تهران', city: 'تهران', address: 'خیابان ولیعصر، بالاتر از پارک ساعی، کوچه دوازدهم، پلاک ۲۴، واحد ۵', unit: 'طبقه دوم، واحد ۵', postalCode: '۱۵۱۶۷۸۴۳۲۱', method: { fa: 'پست پیشتاز', en: 'Express postal service' }, trackingCode: 'IR-NV-582048' },
    payment: { method: { fa: 'درگاه پرداخت آنلاین (دمو)', en: 'Online gateway (demo)' }, reference: 'DEMO-PAY-2048', status: { fa: 'پرداخت آزمایشی تأییدشده', en: 'Demo payment confirmed' } },
    subtotal: 9500000, discount: 550000, shippingCost: 0, total: 8950000,
    items: [{ id: 'NR-2048-1', productId: 'prd-solstice', productSlug: 'solstice-cat-eye-03', name: { fa: 'عینک آفتابی Solstice Cat-Eye', en: 'Solstice Cat-Eye Sunglasses' }, sku: 'NV-SOL-BLK-01', category: { fa: 'عینک آفتابی', en: 'Sunglasses' }, variant: { fa: 'مشکی براق', en: 'Gloss Black' }, variantSwatches: ['#171717'], quantity: 1, unitPrice: 9500000, lineTotal: 9500000 }],
    timeline: timeline('NR-2048', [
      ['در انتظار پرداخت', '۱۴۰۵/۰۹/۰۸ · ۱۰:۴۲', 'سفارش ثبت شد.', 'Order was placed.'],
      ['در حال پردازش', '۱۴۰۵/۰۹/۰۸ · ۱۰:۴۶', 'پرداخت آزمایشی تأیید و آماده‌سازی آغاز شد.', 'Demo payment confirmed; preparation started.'],
      ['ارسال شده', '۱۴۰۵/۰۹/۰۹ · ۱۲:۱۵', 'بسته به شرکت حمل‌ونقل تحویل شد.', 'Parcel handed to the carrier.'],
      ['تکمیل شده', '۱۴۰۵/۰۹/۱۰ · ۱۶:۲۰', 'سفارش تحویل‌شده و تکمیل شد.', 'Order marked as delivered and completed.']
    ])
  },
  {
    id: 'NR-2047', placedAt: '۱۴۰۵/۰۹/۰۷ · ۱۴:۰۸', updatedAt: '۱۴۰۵/۰۹/۰۸ · ۰۹:۳۰',
    buyer: { name: 'محمد رضایی', email: 'm.rezaei@example.com', phone: '0910 220 2047' },
    recipient: { name: 'نگار رضایی', phone: '0935 410 7788', email: 'negar.rezaei@example.com' },
    shipping: { province: 'البرز', city: 'کرج', address: 'جهانشهر، بلوار مولانا، خیابان سرو، پلاک ۱۸', unit: 'طبقه اول، واحد ۲', postalCode: '۳۱۴۵۸۶۷۹۱۲', method: { fa: 'پیک ویژه', en: 'Priority courier' } },
    payment: { method: { fa: 'درگاه پرداخت آنلاین (دمو)', en: 'Online gateway (demo)' }, reference: 'DEMO-PAY-2047', status: { fa: 'پرداخت آزمایشی تأییدشده', en: 'Demo payment confirmed' } },
    subtotal: 12900000, discount: 800000, shippingCost: 0, total: 12100000,
    items: [
      { id: 'NR-2047-1', productId: 'prd-frame-aria', productSlug: 'aria-optical-frame', name: { fa: 'فریم طبی Aria', en: 'Aria Optical Frame' }, sku: 'NV-ARI-TOR-02', category: { fa: 'فریم طبی', en: 'Optical frame' }, variant: { fa: 'لاک‌پشتی', en: 'Tortoise' }, variantSwatches: ['#76513B', '#B18453'], quantity: 1, unitPrice: 7500000, lineTotal: 7500000 },
      { id: 'NR-2047-2', productId: 'prd-lens-clear', productSlug: 'everyday-clear-lenses', name: { fa: 'عدسی شفاف روزمره', en: 'Everyday Clear Lenses' }, sku: 'NV-LNS-CLR-01', category: { fa: 'عدسی', en: 'Lens' }, variant: { fa: 'شفاف · آنتی‌رفلکس', en: 'Clear · Anti-reflective' }, variantSwatches: ['#DCE9E8'], quantity: 1, unitPrice: 5400000, lineTotal: 5400000 }
    ],
    timeline: timeline('NR-2047', [
      ['در انتظار پرداخت', '۱۴۰۵/۰۹/۰۷ · ۱۴:۰۸', 'سفارش ثبت شد.', 'Order was placed.'],
      ['در حال پردازش', '۱۴۰۵/۰۹/۰۸ · ۰۹:۳۰', 'اقلام سفارش در حال آماده‌سازی هستند.', 'Items are being prepared.']
    ])
  },
  {
    id: 'NR-2046', placedAt: '۱۴۰۵/۰۹/۰۶ · ۱۸:۲۲', updatedAt: '۱۴۰۵/۰۹/۰۶ · ۱۸:۲۲',
    buyer: { name: 'سارا کریمی', email: 'sara.karimi@example.com', phone: '0936 120 2046' },
    recipient: { name: 'سارا کریمی', phone: '0936 120 2046' },
    shipping: { province: 'اصفهان', city: 'اصفهان', address: 'مرداویج، خیابان شیخ صدوق شمالی، کوچه ۲۱، پلاک ۹', postalCode: '۸۱۷۵۸۶۴۱۲۳', method: { fa: 'پست پیشتاز', en: 'Express postal service' } },
    payment: { method: { fa: 'پرداخت در محل (دمو)', en: 'Cash on delivery (demo)' }, reference: 'DEMO-COD-2046', status: { fa: 'در انتظار پرداخت', en: 'Awaiting payment' } },
    subtotal: 1450000, discount: 0, shippingCost: 0, total: 1450000,
    items: [{ id: 'NR-2046-1', productId: 'prd-care-kit', productSlug: 'lens-care-kit', name: { fa: 'کیت مراقبت و تمیزکننده عینک', en: 'Eyewear Care Kit' }, sku: 'NV-CARE-KIT-01', category: { fa: 'لوازم جانبی', en: 'Accessories' }, variant: { fa: 'بسته استاندارد', en: 'Standard set' }, quantity: 1, unitPrice: 1450000, lineTotal: 1450000 }],
    timeline: timeline('NR-2046', [['در انتظار پرداخت', '۱۴۰۵/۰۹/۰۶ · ۱۸:۲۲', 'سفارش ثبت شده و منتظر تأیید پرداخت است.', 'Order placed and awaiting payment confirmation.']])
  },
  {
    id: 'NR-2045', placedAt: '۱۴۰۵/۰۹/۰۵ · ۱۱:۰۶', updatedAt: '۱۴۰۵/۰۹/۰۷ · ۱۳:۴۰',
    buyer: { name: 'پارسا احمدی', email: 'parsa.ahmadi@example.com', phone: '0913 800 2045' },
    recipient: { name: 'پارسا احمدی', phone: '0913 800 2045' },
    shipping: { province: 'فارس', city: 'شیراز', address: 'معالی‌آباد، خیابان پزشکان، کوچه نسترن، پلاک ۳۱', unit: 'واحد ۴', postalCode: '۷۱۸۶۷۴۵۹۰۱', method: { fa: 'پست پیشتاز', en: 'Express postal service' }, trackingCode: 'IR-NV-582045' },
    payment: { method: { fa: 'درگاه پرداخت آنلاین (دمو)', en: 'Online gateway (demo)' }, reference: 'DEMO-PAY-2045', status: { fa: 'پرداخت آزمایشی تأییدشده', en: 'Demo payment confirmed' } },
    subtotal: 9950000, discount: 100000, shippingCost: 0, total: 9850000,
    items: [{ id: 'NR-2045-1', productId: 'prd-aviator', productSlug: 'noor-classic-01', name: { fa: 'عینک آفتابی Aviator Classic', en: 'Aviator Classic Sunglasses' }, sku: 'NV-AVI-GOL-03', category: { fa: 'عینک آفتابی', en: 'Sunglasses' }, variant: { fa: 'طلایی · عدسی دودی', en: 'Gold · Smoke lens' }, variantSwatches: ['#B18B54', '#51565A'], quantity: 1, unitPrice: 9950000, lineTotal: 9950000 }],
    timeline: timeline('NR-2045', [
      ['در انتظار پرداخت', '۱۴۰۵/۰۹/۰۵ · ۱۱:۰۶', 'سفارش ثبت شد.', 'Order was placed.'],
      ['در حال پردازش', '۱۴۰۵/۰۹/۰۵ · ۱۱:۱۴', 'پرداخت تأیید و بسته آماده شد.', 'Payment confirmed and parcel prepared.'],
      ['ارسال شده', '۱۴۰۵/۰۹/۰۷ · ۱۳:۴۰', 'سفارش به شرکت حمل‌ونقل تحویل شد.', 'Order handed to the carrier.']
    ])
  },
  {
    id: 'NR-2044', placedAt: '۱۴۰۵/۰۹/۰۴ · ۰۹:۵۱', updatedAt: '۱۴۰۵/۰۹/۰۴ · ۱۲:۱۰',
    buyer: { name: 'نیلوفر حسینی', email: 'niloofar.h@example.com', phone: '0912 600 2044' },
    recipient: { name: 'نیلوفر حسینی', phone: '0912 600 2044' },
    shipping: { province: 'تهران', city: 'شهریار', address: 'بلوار رسول اکرم، خیابان بهار، پلاک ۷', postalCode: '۳۳۵۱۷۸۶۰۲۴', method: { fa: 'پست سفارشی', en: 'Standard postal service' } },
    payment: { method: { fa: 'درگاه پرداخت آنلاین (دمو)', en: 'Online gateway (demo)' }, reference: 'DEMO-PAY-2044', status: { fa: 'پرداخت لغوشده', en: 'Payment cancelled' } },
    subtotal: 620000, discount: 0, shippingCost: 0, total: 620000,
    items: [{ id: 'NR-2044-1', productId: 'prd-case', productSlug: 'atelier-case-01', name: { fa: 'جعبه نگهداری فریم', en: 'Protective Frame Case' }, sku: 'NV-ACC-CASE-04', category: { fa: 'لوازم جانبی', en: 'Accessories' }, variant: { fa: 'کرم', en: 'Ivory' }, variantSwatches: ['#DED3C0'], quantity: 1, unitPrice: 620000, lineTotal: 620000 }],
    timeline: timeline('NR-2044', [
      ['در انتظار پرداخت', '۱۴۰۵/۰۹/۰۴ · ۰۹:۵۱', 'سفارش ثبت شد.', 'Order was placed.'],
      ['لغو شده', '۱۴۰۵/۰۹/۰۴ · ۱۲:۱۰', 'سفارش به درخواست مشتری لغو شد.', 'Order was cancelled at the customer’s request.']
    ])
  },
  {
    id: 'NR-2043', placedAt: '۱۴۰۵/۰۹/۰۳ · ۱۶:۳۵', updatedAt: '۱۴۰۵/۰۹/۰۶ · ۱۰:۰۰',
    buyer: { name: 'سیاوش رحیمی', email: 'siavash.rahimi@example.com', phone: '0938 510 2043' },
    recipient: { name: 'مینا رحیمی', phone: '0938 510 8800', email: 'mina.rahimi@example.com' },
    shipping: { province: 'گیلان', city: 'رشت', address: 'گلسار، بلوار دیلمان، خیابان ۱۱۸، پلاک ۴۰', unit: 'واحد ۳', postalCode: '۴۱۶۵۷۹۳۱۰۲', method: { fa: 'پیک ویژه', en: 'Priority courier' }, trackingCode: 'IR-NV-582043' },
    payment: { method: { fa: 'درگاه پرداخت آنلاین (دمو)', en: 'Online gateway (demo)' }, reference: 'DEMO-PAY-2043', status: { fa: 'عودت آزمایشی ثبت‌شده', en: 'Demo refund recorded' } },
    subtotal: 2250000, discount: 100000, shippingCost: 0, total: 2150000,
    items: [{ id: 'NR-2043-1', productId: 'prd-lens-spray', productSlug: 'lens-cleaning-spray', name: { fa: 'اسپری پاک‌کننده عدسی', en: 'Lens Cleaning Spray' }, sku: 'NV-CARE-SPR-02', category: { fa: 'مراقبت از لنز', en: 'Lens care' }, variant: { fa: '۱۰۰ میلی‌لیتر', en: '100 ml' }, variantSwatches: ['#B9DCE2'], quantity: 3, unitPrice: 750000, lineTotal: 2250000 }],
    timeline: timeline('NR-2043', [
      ['در انتظار پرداخت', '۱۴۰۵/۰۹/۰۳ · ۱۶:۳۵', 'سفارش ثبت شد.', 'Order was placed.'],
      ['در حال پردازش', '۱۴۰۵/۰۹/۰۴ · ۰۹:۱۰', 'سفارش برای آماده‌سازی بررسی شد.', 'Order reviewed for fulfilment.'],
      ['مرجوع شده', '۱۴۰۵/۰۹/۰۶ · ۱۰:۰۰', 'مرجوعی آزمایشی ثبت و بررسی شد.', 'Demo return recorded and reviewed.']
    ])
  }
];

export type AdminOrderStatusOverride = {
  status?: Order['status'];
  timeline?: AdminOrderTimelineEntry[];
  notes?: Array<{ id: string; text: string; date: string }>;
};
export type AdminOrderOverrides = Record<string, AdminOrderStatusOverride>;

export function getOrderDetail(id: string) {
  return mockOrderDetails.find((order) => order.id === id);
}

