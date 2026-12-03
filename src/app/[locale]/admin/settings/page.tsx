import { getLocale } from 'next-intl/server'; import { SettingsAdmin } from '@/components/admin/admin-data-pages';
export default async function AdminSettingsPage(){const locale=(await getLocale()) as 'fa'|'en';return <SettingsAdmin locale={locale}/>}
