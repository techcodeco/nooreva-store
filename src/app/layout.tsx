import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Script from 'next/script';
import './globals.css';
import { getLocale } from 'next-intl/server';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === 'production' ? 'https://noreva.example' : 'http://localhost:3000')),
  title: { default: 'NOORÉVA — Luxury Eyewear', template: '%s | NOORÉVA' },
  description: 'NOORÉVA — تجربه‌ای متفاوت از دنیای عینک، لنز و استایل. A boutique beyond eyewear.',
  applicationName: 'NOORÉVA',
  icons: { icon: '/icons/brand-mark.svg', shortcut: '/icons/brand-mark.svg', apple: '/icons/brand-mark.svg' },
  openGraph: {
    type: 'website',
    siteName: 'NOORÉVA',
    title: 'NOORÉVA — Luxury Eyewear',
    description: 'A boutique beyond eyewear.'
  },
  robots: { index: true, follow: true },
  twitter: { card: 'summary_large_image', title: 'NOORÉVA — Luxury Eyewear', description: 'A boutique beyond eyewear.' }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f6f0e7' }, { media: '(prefers-color-scheme: dark)', color: '#121713' }]
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const locale = (await getLocale()) as 'fa' | 'en';
  return <html lang={locale} dir={locale === 'fa' ? 'rtl' : 'ltr'} data-locale={locale} data-scroll-behavior="smooth" suppressHydrationWarning>
    <body>
      <Script id="noreva-theme-init" strategy="beforeInteractive">{`(function(){try{var saved=localStorage.getItem('noreva-theme');var dark=saved==='dark'||(saved!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',dark);document.documentElement.style.colorScheme=dark?'dark':'light';}catch(_){}})();`}</Script>
      {children}
    </body>
  </html>;
}
