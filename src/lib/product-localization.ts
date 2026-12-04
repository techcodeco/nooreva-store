import type { Locale } from '@/types';

const frameShapes: Record<string, string> = {
  aviator: 'خلبانی', round: 'گرد', square: 'مربعی', rectangle: 'مستطیلی',
  'cat-eye': 'گربه‌ای', 'cat eye': 'گربه‌ای', rimless: 'بدون فریم', oval: 'بیضی', butterfly: 'پروانه‌ای', 'rounded rectangle': 'مستطیلی با گوشه‌های گرد', 'rounded-rectangle': 'مستطیلی با گوشه‌های گرد',
  clubmaster: 'کلاب‌مستر', wayfarer: 'ویفرر', shield: 'پوشاننده', oversized: 'بزرگ‌سایز', '—': '—',
};
const faceShapes: Record<string, string> = {
  'rounded-rectangle': 'مستطیلی با گوشه‌های گرد', rectangle: 'مستطیلی', round: 'گرد', square: 'مربعی',
  'inverted-triangle': 'مثلث وارون', heart: 'قلبی', diamond: 'لوزی', triangle: 'مثلثی', oval: 'بیضی', oblong: 'کشیده',
};
const colors: Record<string, string> = {
  smoke: 'دودی', brown: 'قهوه‌ای', olive: 'زیتونی', hazel: 'عسلی', black: 'مشکی', yellow: 'زرد',
  blue: 'آبی', purple: 'بنفش', gold: 'طلایی', silver: 'نقره‌ای', tortoise: 'لاک‌پشتی', cream: 'کرم',
  set: 'مجموعه', colored: 'رنگی', 'gold / smoke': 'طلایی / دودی', 'rose gold': 'رزگلد', champagne: 'شامپاینی', clear: 'شفاف', transparent: 'شفاف', grey: 'خاکستری', gray: 'خاکستری', green: 'سبز', red: 'قرمز', pink: 'صورتی', bronze: 'برنزی', navy: 'سرمه‌ای',
};
const lensFeatures: Record<string, string> = {
  polarized: 'پلاریزه', gradient: 'گرادیانی', photochromic: 'فوتوکرومیک', mirror: 'آینه‌ای',
  uv400: 'محافظت UV400', 'uv 400': 'محافظت UV400', 'prescription ready': 'آماده نصب عدسی طبی', colored: 'رنگی', 'anti-reflective': 'ضدبازتاب', 'anti reflective': 'ضدبازتاب', 'scratch-resistant': 'ضدخش', 'scratch resistant': 'ضدخش',
};
const materials: Record<string, string> = {
  acetate: 'استات', metal: 'فلز', 'acetate / metal': 'استات / فلز', polycarbonate: 'پلی‌کربنات',
  'stainless steel': 'فولاد ضدزنگ', 'demo lens': 'عدسی نمایشی', 'cr-39': 'CR-39',
  'vegan leather exterior': 'رویه چرم گیاهی',
};
const hinges: Record<string, string> = {
  'spring hinge': 'لولای فنری', 'standard hinge': 'لولای استاندارد', 'double bridge': 'پل دوبل',
  'reinforced hinge': 'لولای تقویت‌شده',
};

function translate(value: string, locale: Locale, dictionary: Record<string, string>) {
  if (locale !== 'fa') return value;
  const key = value.trim().toLowerCase().replace(/\s*\/\s*/g, ' / ');
  return dictionary[key] ?? value;
}

export function localizeFrameShape(value: string | undefined, locale: Locale) {
  return value ? translate(value, locale, frameShapes) : '';
}
export function localizeFaceShape(value: string, locale: Locale) {
  return translate(value.replace(/_/g, '-'), locale, faceShapes);
}
export function localizeColor(value: string, locale: Locale) {
  return translate(value, locale, colors);
}
export function localizeLensFeature(value: string, locale: Locale) {
  return translate(value, locale, lensFeatures);
}
export function localizeAudience(value: string, locale: Locale) {
  if (locale === 'en') return value === 'women' ? 'Women' : value === 'men' ? 'Men' : 'Unisex';
  return value === 'women' ? 'زنانه' : value === 'men' ? 'مردانه' : 'زنانه و مردانه';
}
export function localizeSpecValue(key: string, value: string | number | string[] | undefined, locale: Locale) {
  if (value === undefined) return '';
  if (Array.isArray(value)) return value.map((item) => localizeLensFeature(item, locale)).join(locale === 'fa' ? '، ' : ', ');
  if (typeof value === 'number') return String(value);
  if (key === 'frameMaterial' || key === 'lensMaterial') return translate(value, locale, materials);
  if (key === 'hingeType') return translate(value, locale, hinges);
  if (key === 'uvProtection') return value === '—' || value === 'N/A' ? '—' : locale === 'fa' ? `محافظت ${value}` : value;
  return value;
}
