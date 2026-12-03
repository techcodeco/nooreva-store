import { getLocale } from 'next-intl/server'; import type { Metadata } from 'next'; import { CheckoutView } from '@/components/storefront/checkout-view'; import { privatePageMetadata } from '@/lib/metadata';
export async function generateMetadata(): Promise<Metadata> { const locale = (await getLocale()) as 'fa'|'en'; return privatePageMetadata(locale, 'تسویه‌حساب', 'Checkout'); }
export default async function CheckoutPage(){const locale=(await getLocale()) as 'fa'|'en';return <CheckoutView locale={locale}/>}
