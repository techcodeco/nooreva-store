import type { Metadata } from 'next';
import type { Locale } from '@/types';

const defaultSiteUrl = process.env.NODE_ENV === 'production' ? 'https://noreva.example' : 'http://localhost:3000';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || defaultSiteUrl;

export function localizedMetadata({
  locale,
  title,
  description,
  path = '',
  image
}: {
  locale: Locale;
  title: string;
  description: string;
  path?: string;
  image?: string;
}): Metadata {
  const canonical = `${siteUrl}/${locale}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        fa: `${siteUrl}/fa${path}`,
        en: `${siteUrl}/en${path}`
      }
    },
    openGraph: {
      type: 'website',
      siteName: 'NOORÉVA',
      title,
      description,
      url: canonical,
      ...(image ? { images: [{ url: image, alt: title }] } : {})
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description, ...(image ? { images: [image] } : {}) }
  };
}

export function privatePageMetadata(locale: Locale, titleFa: string, titleEn: string): Metadata {
  return { title: locale === 'fa' ? titleFa : titleEn, robots: { index: false, follow: false } };
}
