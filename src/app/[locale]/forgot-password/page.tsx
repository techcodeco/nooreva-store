import { getLocale } from 'next-intl/server';
import { ForgotPasswordPanel } from '@/components/storefront/forgot-password-panel';
import { privatePageMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return privatePageMetadata(locale, 'بازیابی رمز عبور', 'Password recovery');
}

export default async function ForgotPasswordPage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  return <ForgotPasswordPanel locale={locale}/>;
}
