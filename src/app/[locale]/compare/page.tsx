import { getLocale } from 'next-intl/server'; import type { Metadata } from 'next'; import { CompareView } from '@/components/storefront/compare-view'; import { privatePageMetadata } from '@/lib/metadata';
export async function generateMetadata(): Promise<Metadata> { const locale = (await getLocale()) as 'fa'|'en'; return privatePageMetadata(locale, 'مقایسه محصولات', 'Compare products'); }
export default async function ComparePage(){const locale=(await getLocale()) as 'fa'|'en';return <CompareView locale={locale}/>}
