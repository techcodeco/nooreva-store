import { getLocale } from 'next-intl/server';
import { AdminsAdmin } from '@/components/admin/admin-data-pages';

export default async function AdminAdministratorsPage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  return <AdminsAdmin locale={locale}/>;
}
