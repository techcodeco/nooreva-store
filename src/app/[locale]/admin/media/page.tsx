import { getLocale } from 'next-intl/server'; import { MediaAdmin } from '@/components/admin/admin-data-pages';
export default async function AdminMediaPage(){const locale=(await getLocale()) as 'fa'|'en';return <MediaAdmin locale={locale}/>}
