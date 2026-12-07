import { getLocale } from 'next-intl/server';
import { localizedMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';
import { PageIntro } from '@/components/storefront/page-intro';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return localizedMetadata({ locale, path: '/terms', title: locale === 'fa' ? 'قوانین و شرایط' : 'Terms & conditions', description: locale === 'fa' ? 'اطلاعات و راهنمای رسمی فروشگاه نوروا.' : 'Official information and guidance for the NOORÉVA store.' });
}

export default async function TermsPage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  const fa = locale === 'fa';
  return <div className="page-wrap legal-page"><PageIntro locale={locale} kind="terms"/><p>{fa ? 'قوانین خرید، پرداخت، ارسال، بازگشت کالا و خدمات باید پیش از انتشار واقعی توسط مالک فروشگاه تکمیل شوند. متن فعلی فقط برای نمایش ساختار صفحه است.' : 'Purchase, payment, delivery, returns and service terms must be completed by the store owner before launch. This page currently demonstrates the content layout.'}</p></div>;
}
