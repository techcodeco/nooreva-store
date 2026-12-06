import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import { AppProviders } from '@/components/providers';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { LocaleDocument } from '@/components/layout/locale-document';
import { RouteProgressIndicator } from '@/components/layout/route-progress-indicator';

export function generateStaticParams() { return [{ locale: 'fa' }, { locale: 'en' }]; }

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== 'fa' && locale !== 'en') notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  return (
    <NextIntlClientProvider messages={messages}>
      <AppProviders>
        <LocaleDocument locale={locale}/>
        <RouteProgressIndicator locale={locale as 'fa' | 'en'}/>
        <SiteHeader locale={locale}/>
        <main>{children}</main>
        <SiteFooter locale={locale}/>
      </AppProviders>
    </NextIntlClientProvider>
  );
}
