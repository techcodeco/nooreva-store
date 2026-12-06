import { localizedMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getLocale } from 'next-intl/server';
import { mockArticles } from '@/data/mock/content';
import { EyewearBoutiqueEntry } from '@/components/storefront/eyewear-boutique-entry';
import { JournalExplorer } from '@/components/storefront/journal-explorer';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as 'fa' | 'en';
  return localizedMetadata({ locale, path: '/journal', title: locale === 'fa' ? 'مجله نوروا' : 'NOORÉVA Journal', description: locale === 'fa' ? 'مقاله‌ها و روایت‌هایی درباره دنیای عینک، فرم، متریال و فرهنگ اپتیک.' : 'Stories and guides on eyewear, frame shapes, materials and optical culture.' });
}

export default async function JournalPage() {
  const locale = (await getLocale()) as 'fa' | 'en';
  const articles = mockArticles.filter((article) => article.status === 'published').map(({ id, slug, title, excerpt, category, author, date, readTime, image, views, popularity }) => ({ id, slug, title, excerpt, category, author, date, readTime, image, views, popularity }));
  return (
    <div className="journal-page">
      <EyewearBoutiqueEntry locale={locale} category="journal" />
      <section className="page-wrap journal-library-wrap">
        <Suspense fallback={<div className="journal-explorer-loading" aria-busy="true"><div className="journal-loading-toolbar"/><div className="journal-loading-grid">{Array.from({ length: 6 }).map((_, index) => <div className="journal-loading-card" key={index}/>)}</div></div>}>
          <JournalExplorer articles={articles} locale={locale as 'fa' | 'en'} />
        </Suspense>
      </section>
    </div>
  );
}
