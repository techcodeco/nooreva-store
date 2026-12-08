import { getLocale } from 'next-intl/server';
import { AdminNotifications } from '@/components/admin/admin-notifications';

export default async function AdminNotificationsPage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  return <AdminNotifications locale={locale}/>;
}
