'use client';
import { useEffect } from 'react';
export function LocaleDocument({ locale }: { locale: 'fa' | 'en' }) {
  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === 'fa' ? 'rtl' : 'ltr';
    root.dataset.locale = locale;
  }, [locale]);
  return null;
}
