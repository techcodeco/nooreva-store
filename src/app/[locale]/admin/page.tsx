import { getLocale } from 'next-intl/server'; import { AdminDashboard } from '@/components/admin/admin-dashboard';
export default async function AdminHomePage(){const locale=(await getLocale()) as 'fa'|'en';return <AdminDashboard locale={locale}/>}
