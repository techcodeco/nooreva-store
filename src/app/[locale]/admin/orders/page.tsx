import { getLocale } from 'next-intl/server'; import { OrdersAdmin } from '@/components/admin/admin-data-pages';
export default async function AdminOrdersPage(){const locale=(await getLocale()) as 'fa'|'en';return <OrdersAdmin locale={locale}/>}
