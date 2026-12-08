import { notFound } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { OrderDetailsAdmin } from '@/components/admin/order-details-admin';
import { getOrderDetail } from '@/data/mock/admin-orders';

export default async function AdminOrderDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = getOrderDetail(id);
  if (!order) notFound();
  const locale = (await getLocale()) as 'fa' | 'en';
  return <OrderDetailsAdmin order={order} locale={locale}/>;
}
