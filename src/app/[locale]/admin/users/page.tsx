import { getLocale } from 'next-intl/server'; import { UsersAdmin } from '@/components/admin/admin-data-pages';
export default async function AdminUsersPage(){const locale=(await getLocale()) as 'fa'|'en';return <UsersAdmin locale={locale}/>}
