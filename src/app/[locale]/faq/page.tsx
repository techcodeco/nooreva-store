import { localizedMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { mockFaqs } from '@/data/mock/content';
import { FAQAccordion } from '@/components/storefront/faq-accordion';
import { PageIntro } from '@/components/storefront/page-intro';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return localizedMetadata({ locale, path: '/faq', title: locale === 'fa' ? 'سؤالات متداول' : 'Frequently asked questions', description: locale === 'fa' ? 'پاسخ پرسش‌های متداول درباره محصولات و تجربه خرید در نوروا.' : 'Answers to common questions about NOORÉVA products and the shopping experience.' });
}

export default async function FAQPage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  return <div className="page-wrap"><PageIntro locale={locale} kind="faq"/><FAQAccordion items={mockFaqs.filter((faq) => faq.published)} locale={locale}/></div>;
}
