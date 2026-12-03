import { localizedMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server'; import { FaceFinder } from '@/components/features/face-finder';
export async function generateMetadata(): Promise<Metadata> { const locale=(await getLocale()) as 'fa'|'en'; return localizedMetadata({ locale, path:'/find-your-frame', title:locale==='fa'?'پیدا کردن فریم مناسب چهره':'Find frames for your face shape', description:locale==='fa'?'فرم صورت خود را بررسی کن و پیشنهادهای استایلی عینک را کشف کن.':'Explore frame suggestions based on your face shape and personal style.' }); }
export default async function FindYourFramePage(){const locale=(await getLocale()) as 'fa'|'en';return <FaceFinder locale={locale}/>}
