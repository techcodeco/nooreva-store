import { getLocale } from 'next-intl/server';
import { localizedMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';
import { PageIntro } from '@/components/storefront/page-intro';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return localizedMetadata({ locale, path: '/privacy', title: locale === 'fa' ? 'حریم خصوصی' : 'Privacy policy', description: locale === 'fa' ? 'اطلاعات و راهنمای رسمی فروشگاه نوروا.' : 'Official information and guidance for the NOORÉVA store.' });
}

export default async function PrivacyPage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  const fa = locale === 'fa';
  return <div className="page-wrap legal-page"><PageIntro locale={locale} kind="privacy"/><h2>{fa ? 'اطلاعات و تجربه کاربری' : 'Information and user experience'}</h2><p>{fa ? 'این صفحه محتوای نمونه است. سیاست نهایی حریم خصوصی، شیوه پردازش داده‌ها و نگهداری اطلاعات باید پیش از انتشار توسط مالک فروشگاه تکمیل و تأیید شود.' : 'This is placeholder content. The final privacy policy, data processing and retention terms must be completed and approved by the store owner before launch.'}</p><p>{fa ? 'در نسخه نمایشی فعلی، فرم‌ها و تعاملات به Backend متصل نیستند و ثبت واقعی اطلاعات، حساب کاربری یا سفارش انجام نمی‌شود.' : 'In this frontend demo, forms and interactions are not connected to a backend. No real account, customer or order data is submitted.'}</p></div>;
}
