import { getLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { AccountDashboard } from '@/components/storefront/account-dashboard';
import { privatePageMetadata } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return privatePageMetadata(locale, 'داشبورد من', 'My dashboard');
}

export default async function DashboardPage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  return <AccountDashboard locale={locale} />;
}
