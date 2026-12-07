import { localizedMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { ContactForm } from '@/components/storefront/contact-form';
import { PageIntro } from '@/components/storefront/page-intro';
import { MapPin, Mail, Phone, Clock } from 'lucide-react';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return localizedMetadata({ locale, path: '/contact', title: locale === 'fa' ? 'ارتباط با نوروا' : 'Contact NOORÉVA', description: locale === 'fa' ? 'برای پرسش‌ها و راهنمایی خرید با تیم نوروا در ارتباط باش.' : 'Get in touch with the NOORÉVA client care team.' });
}

export default async function ContactPage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  const fa = locale === 'fa';
  return (
    <div className="page-wrap">
      <PageIntro locale={locale} kind="contact"/>
      <div className="contact-layout">
        <div className="contact-details">
          <div><MapPin/><span><strong>{fa ? 'بوتیک نوروا' : 'NOORÉVA Boutique'}</strong><small>{fa ? 'تهران، خیابان نمونه، پلاک ۱۲' : 'Tehran, Example Street, No. 12 (demo)'}</small></span></div>
          <div><Mail/><span><strong>Email</strong><small>hello@noreva.example</small></span></div>
          <div><Phone/><span><strong>{fa ? 'تلفن' : 'Phone'}</strong><small>+98 21 0000 0000</small></span></div>
          <div><Clock/><span><strong>{fa ? 'ساعات پاسخگویی' : 'Client care hours'}</strong><small>{fa ? 'شنبه تا پنجشنبه، ۱۰ تا ۱۸' : 'Sat–Thu, 10:00–18:00'}</small></span></div>
          <div className="contact-map-placeholder"><MapPin size={30}/><span>{fa ? 'نقشه موقعیت بوتیک' : 'Boutique location map'}</span></div>
        </div>
        <ContactForm locale={locale}/>
      </div>
    </div>
  );
}
