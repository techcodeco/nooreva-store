import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { mockArticles } from '@/data/mock/content';
import { localizedMetadata } from '@/lib/metadata';
import type { Locale } from '@/types';

export async function generateStaticParams() { return mockArticles.filter((article) => article.status === 'published').map((article) => ({ slug: article.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = mockArticles.find((item) => item.slug === slug && item.status === 'published');
  if (!article) return { title: 'Article not found', robots: { index: false, follow: false } };
  const locale = (await getLocale()) as Locale;
  return localizedMetadata({ locale, path: `/journal/${article.slug}`, title: article.title[locale], description: article.excerpt[locale], image: article.image });
}
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = mockArticles.find((item) => item.slug === slug && item.status === 'published');
  if (!article) notFound();
  const locale = (await getLocale()) as Locale;
  const body = article.content?.[locale] || article.excerpt[locale];
  return (
    <article className="page-wrap article-detail">
      <span className="section-kicker">{article.category.toUpperCase()} / NOORÉVA JOURNAL</span>
      <h1>{article.title[locale]}</h1>
      <p className="article-lead">{article.excerpt[locale]}</p>
      <div className="article-detail-image"><Image src={article.image} alt={article.title[locale]} fill sizes="(max-width: 760px) 100vw, 920px"/></div>
      <div className="article-meta"><span>{article.author}</span><span>{article.readTime} {locale === 'fa' ? 'دقیقه مطالعه' : 'min read'}</span></div>
      <div className="article-body">{body.split(/\n{2,}/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
    </article>
  );
}
