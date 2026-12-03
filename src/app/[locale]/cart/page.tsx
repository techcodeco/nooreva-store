import { getLocale } from 'next-intl/server'; import type { Metadata } from 'next'; import { CartView } from '@/components/storefront/cart-view'; import { privatePageMetadata } from '@/lib/metadata';
export async function generateMetadata(): Promise<Metadata> { const locale = (await getLocale()) as 'fa'|'en'; return privatePageMetadata(locale, 'سبد خرید', 'Shopping bag'); }
export default async function CartPage(){const locale=(await getLocale()) as 'fa'|'en';return <CartView locale={locale}/>}
