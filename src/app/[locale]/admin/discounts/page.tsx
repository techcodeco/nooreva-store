import { getLocale } from 'next-intl/server'; import { DiscountsAdmin } from '@/components/admin/admin-data-pages';
export default async function AdminDiscountsPage(){const locale=(await getLocale()) as 'fa'|'en';return <DiscountsAdmin locale={locale}/>}
