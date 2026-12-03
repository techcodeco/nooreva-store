import { localizedMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server'; import { VirtualStoreExperience } from '@/components/features/virtual-store';
export async function generateMetadata(): Promise<Metadata> { const locale=(await getLocale()) as 'fa'|'en'; return localizedMetadata({ locale, path:'/virtual-store', title:locale==='fa'?'بوتیک مجازی نوروا':'NOORÉVA virtual boutique', description:locale==='fa'?'در تجربه مجازی بوتیک نوروا قدم بزن و ویترین‌ها را کشف کن.':'Step inside the NOORÉVA digital boutique and explore the displays.' }); }
export default async function VirtualStorePage(){const locale=(await getLocale()) as 'fa'|'en';return <VirtualStoreExperience locale={locale}/>}
