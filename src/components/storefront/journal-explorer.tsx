'use client';

import { useEffect, useMemo, useState, type FormEvent, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowDownUp, ArrowUpLeft, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { CustomSelect } from '@/components/ui/custom-select';
import { ScrollReplayReveal } from '@/components/storefront/scroll-replay-reveal';
import type { Article, Locale } from '@/types';

type JournalCardArticle = Pick<Article, 'id' | 'slug' | 'title' | 'excerpt' | 'category' | 'author' | 'date' | 'readTime' | 'image' | 'views' | 'popularity'>;

const PAGE_SIZE = 6;

export function JournalExplorer({ articles, locale }: { articles: JournalCardArticle[]; locale: Locale }) {
  const fa = locale === 'fa';
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();
  const queryFromUrl = searchParams.get('q') ?? '';
  const sort = searchParams.get('sort') ?? 'newest';
  const requestedPage = Math.max(1, Number(searchParams.get('page') ?? '1') || 1);
  const [searchText, setSearchText] = useState(queryFromUrl);

  useEffect(() => {
    setSearchText(queryFromUrl);
    window.dispatchEvent(new Event('noreva:route-finish'));
  }, [queryFromUrl, searchKey]);

  const filteredArticles = useMemo(() => {
    const needle = queryFromUrl.trim().toLocaleLowerCase(locale);
    const result = articles.filter((article) => !needle || [article.title[locale], article.excerpt[locale], article.category, article.author].join(' ').toLocaleLowerCase(locale).includes(needle));
    return result.sort((a, b) => {
      if (sort === 'oldest') return a.date.localeCompare(b.date);
      if (sort === 'views') return b.views - a.views;
      if (sort === 'popular') return (b.popularity ?? b.views) - (a.popularity ?? a.views);
      return b.date.localeCompare(a.date);
    });
  }, [articles, locale, queryFromUrl, sort]);

  const pageCount = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const currentPage = Math.min(requestedPage, pageCount);
  const pageArticles = filteredArticles.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const buildHref = (next: { q?: string; sort?: string; page?: number }) => {
    const params = new URLSearchParams(searchKey);
    if (next.q !== undefined) next.q.trim() ? params.set('q', next.q.trim()) : params.delete('q');
    if (next.sort !== undefined) next.sort === 'newest' ? params.delete('sort') : params.set('sort', next.sort);
    if (next.page !== undefined) next.page <= 1 ? params.delete('page') : params.set('page', String(next.page));
    const query = params.toString();
    return `/${locale}/journal${query ? `?${query}` : ''}`;
  };

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.dispatchEvent(new Event('noreva:route-start'));
    router.push(buildHref({ q: searchText, page: 1 }), { scroll: false });
  };

  const updateSort = (value: string) => {
    window.dispatchEvent(new Event('noreva:route-start'));
    router.push(buildHref({ sort: value, page: 1 }), { scroll: false });
  };

  const categoryLabel = (category: string) => {
    if (!fa) return category;
    const labels: Record<string, string> = {
      'Style guide': 'راهنمای استایل', Care: 'مراقبت', Knowledge: 'دانش اپتیک',
      'Lens education': 'شناخت عدسی', 'Design notes': 'یادداشت طراحی', 'Personal style': 'استایل شخصی'
    };
    return labels[category] ?? category;
  };

  const dateLabel = (date: string) => new Intl.DateTimeFormat(fa ? 'fa-IR' : 'en-GB', { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(`${date}T12:00:00`));
  const sortOptions = [
    { value: 'newest', label: fa ? 'جدیدترین' : 'Newest first' },
    { value: 'oldest', label: fa ? 'قدیمی‌ترین' : 'Oldest first' },
    { value: 'views', label: fa ? 'پربازدیدترین' : 'Most viewed' },
    { value: 'popular', label: fa ? 'محبوب‌ترین' : 'Most popular' }
  ];

  return (
    <div className="journal-explorer" dir={fa ? 'rtl' : 'ltr'}>
      <div className="journal-library-heading">
        <div>
          <span className="section-kicker">THE EDITORIAL LIBRARY</span>
          <h2>{fa ? 'روایت‌هایی برای نگاه دقیق‌تر' : 'Stories for a closer look'}</h2>
          <p>{fa ? 'راهنماها، الهام‌ها و دانستنی‌های دنیای اپتیک در یک مجموعه.' : 'Guides, inspiration and perspectives from the world of optical design.'}</p>
        </div>
        <span className="journal-library-count">{String(filteredArticles.length).padStart(2, '0')} <small>{fa ? 'روایت منتشرشده' : 'PUBLISHED STORIES'}</small></span>
      </div>

      <div className="journal-toolbar">
        <form className="journal-search search-field" onSubmit={submitSearch} role="search">
          <Search size={17} aria-hidden="true" />
          <input value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder={fa ? 'جست‌وجو در عنوان، موضوع یا متن مجله...' : 'Search titles, topics or stories...'} aria-label={fa ? 'جست‌وجو در مجله' : 'Search the journal'} />
          {searchText && <button type="button" aria-label={fa ? 'پاک کردن جست‌وجو' : 'Clear search'} onClick={() => setSearchText('')}><X size={15}/></button>}
          <button type="submit" className="journal-search-submit" aria-label={fa ? 'جست‌وجو' : 'Search'}><ArrowUpLeft size={17}/></button>
        </form>
        <div className="journal-sort-control">
          <span><ArrowDownUp size={14}/>{fa ? 'مرتب‌سازی' : 'Sort by'}</span>
          <CustomSelect value={sortOptions.some((option) => option.value === sort) ? sort : 'newest'} options={sortOptions} onChange={updateSort} ariaLabel={fa ? 'مرتب‌سازی مجله‌ها' : 'Sort journal articles'} />
        </div>
      </div>

      {pageArticles.length ? (
        <div className="journal-grid">
          {pageArticles.map((article, index) => (
            <ScrollReplayReveal className="journal-card-reveal" key={article.id}>
              <article className="journal-article-card" style={{ '--journal-order': index } as CSSProperties}>
                <Link href={`/${locale}/journal/${article.slug}`} className="journal-card-media">
                  <Image src={article.image} alt={article.title[locale]} fill sizes="(max-width:700px) 100vw, (max-width:1050px) 50vw, 33vw" />
                  <span className="journal-card-category">{categoryLabel(article.category)}</span>
                  <span className="journal-card-index">NO. {String((currentPage - 1) * PAGE_SIZE + index + 1).padStart(2, '0')}</span>
                </Link>
                <div className="journal-card-content">
                  <div className="journal-card-meta"><span>{dateLabel(article.date)}</span><span>{article.readTime} {fa ? 'دقیقه مطالعه' : 'min read'}</span></div>
                  <h3><Link href={`/${locale}/journal/${article.slug}`}>{article.title[locale]}</Link></h3>
                  <p>{article.excerpt[locale]}</p>
                  <div className="journal-card-footer">
                    <span>{article.author}</span>
                    <Link href={`/${locale}/journal/${article.slug}`} aria-label={fa ? `خواندن ${article.title.fa}` : `Read ${article.title.en}`}>{fa ? 'خواندن روایت' : 'Read story'} <ArrowUpLeft size={16}/></Link>
                  </div>
                </div>
              </article>
            </ScrollReplayReveal>
          ))}
        </div>
      ) : (
        <div className="journal-empty-state"><span>NO STORIES FOUND</span><h3>{fa ? 'روایتی با این مشخصات پیدا نشد' : 'No stories found'}</h3><p>{fa ? 'عبارت دیگری را جست‌وجو کن یا جست‌وجو را پاک کن.' : 'Try another phrase or clear your search.'}</p><button className="button button-outline" onClick={() => { setSearchText(''); router.push(`/${locale}/journal`); }}>{fa ? 'نمایش همهٔ مجله‌ها' : 'Show all stories'}</button></div>
      )}

      {pageCount > 1 && <nav className="journal-pagination" aria-label={fa ? 'صفحه‌بندی مجله' : 'Journal pagination'}>
        <Link aria-disabled={currentPage === 1} className={currentPage === 1 ? 'is-disabled' : ''} href={buildHref({ page: Math.max(1, currentPage - 1) })}>{fa ? <ChevronRight size={17}/> : <ChevronLeft size={17}/>}<span>{fa ? 'قبلی' : 'Previous'}</span></Link>
        {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => <Link key={page} className={page === currentPage ? 'is-current' : ''} aria-current={page === currentPage ? 'page' : undefined} href={buildHref({ page })}>{String(page).padStart(2, '0')}</Link>)}
        <Link aria-disabled={currentPage === pageCount} className={currentPage === pageCount ? 'is-disabled' : ''} href={buildHref({ page: Math.min(pageCount, currentPage + 1) })}><span>{fa ? 'بعدی' : 'Next'}</span>{fa ? <ChevronLeft size={17}/> : <ChevronRight size={17}/>}</Link>
      </nav>}
    </div>
  );
}
