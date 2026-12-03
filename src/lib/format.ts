export function formatToman(value: number, locale: 'fa'|'en' = 'fa') {
  const formatted = new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en-US', { maximumFractionDigits: 0 }).format(value);
  return locale === 'fa' ? `${formatted} تومان` : `${formatted} Toman`;
}
export function localized<T extends { fa: string; en: string }>(value: T, locale: 'fa'|'en') { return value[locale]; }
