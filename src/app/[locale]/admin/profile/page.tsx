import { getLocale } from 'next-intl/server';
import { AdminProfile } from '@/components/admin/admin-profile';

export default async function AdminProfilePage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  return <AdminProfile locale={locale}/>;
}
