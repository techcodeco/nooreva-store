'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import { ShoppingBag, UserRound, Search, Menu, X, Heart, ChevronDown, Languages, ScanFace, ArrowUpRight } from 'lucide-react';
import { mockProducts } from '@/data/mock/products';
import { formatToman } from '@/lib/format';
import { ThemeToggle } from './theme-toggle';

type Locale = 'fa' | 'en';

function normalizeSearchText(value: string) {
  return value.normalize('NFKC').toLocaleLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').trim();
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const count = useAppSelector((state) => state.shopping.cart.reduce((sum, item) => sum + item.quantity, 0));
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const fa = locale === 'fa';
  const searchResults = useMemo(() => {
    const terms = normalizeSearchText(searchQuery).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return mockProducts.filter((product) => {
      if (product.status !== 'published') return false;
      const haystack = normalizeSearchText([
        product.title.fa, product.title.en, product.subtitle.fa, product.subtitle.en,
        product.brandName, product.slug,
        (product.categoryType ?? product.category) === 'eyewear' ? 'عینک eyewear sunglasses' : '',
        (product.categoryType ?? product.category) === 'contact-lens' ? 'لنز تماسی contact lenses' : '',
        (product.categoryType ?? product.category) === 'accessory' ? 'اکسسوری لوازم جانبی accessories' : '',
      ].join(' '));
      return terms.every((term) => haystack.includes(term));
    }).slice(0, 5);
  }, [searchQuery]);
  const altLocale = fa ? 'en' : 'fa';
  const cleanPath = pathname.replace(/^\/(fa|en)/, '') || '';
  const navItems = [
    { href: '', fa: 'خانه', en: 'Home' },
    { href: '/eyewear', fa: 'فروشگاه', en: 'Shop' },
    { href: '/brands', fa: 'برندها', en: 'Brands' },
    { href: '/contact-lenses', fa: 'لنز تماسی', en: 'Contact lenses' },
    { href: '/journal', fa: 'مجله', en: 'Journal' },
  ];
  useEffect(() => { setMenuOpen(false); setShopOpen(false); setSearchOpen(false); setSearchQuery(''); }, [pathname]);
  useEffect(() => {
    if (!searchOpen) return;
    searchInputRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSearchOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen]);
  useEffect(() => {
    const header = headerRef.current;
    const announcement = header?.previousElementSibling;
    if (!header) return;

    const root = document.documentElement;
    let headerHeight = 76;
    let announcementHeight = 27;

    const syncViewportOffset = () => {
      // Read scrollY only (no geometry query) on scroll; this avoids forced
      // synchronous layout while keeping overlays below the sticky header.
      const topOffset = Math.max(headerHeight, announcementHeight + headerHeight - window.scrollY);
      root.style.setProperty('--noreva-sticky-header-bottom', `${Math.ceil(topOffset)}px`);
    };

    const observer = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver((entries) => {
          for (const entry of entries) {
            if (entry.target === header) headerHeight = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height;
            if (entry.target === announcement) announcementHeight = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height;
          }
          root.style.setProperty('--noreva-sticky-header-height', `${Math.ceil(headerHeight)}px`);
          syncViewportOffset();
        })
      : null;

    if (observer) {
      observer.observe(header);
      if (announcement instanceof HTMLElement) observer.observe(announcement);
    } else {
      headerHeight = header.offsetHeight || headerHeight;
      announcementHeight = announcement instanceof HTMLElement ? announcement.offsetHeight : announcementHeight;
      root.style.setProperty('--noreva-sticky-header-height', `${headerHeight}px`);
      syncViewportOffset();
    }

    syncViewportOffset();
    window.addEventListener('scroll', syncViewportOffset, { passive: true });
    window.addEventListener('resize', syncViewportOffset, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', syncViewportOffset);
      window.removeEventListener('resize', syncViewportOffset);
      root.style.removeProperty('--noreva-sticky-header-height');
      root.style.removeProperty('--noreva-sticky-header-bottom');
    };
  }, [pathname]);
  if (pathname.includes('/admin')) return null;

  const active = (href: string) => href === '' ? cleanPath === '' : cleanPath.startsWith(href);
  const shopActive = ['/eyewear', '/contact-lenses', '/accessories'].some((path) => cleanPath.startsWith(path));
  const closeShopMenu = () => { setShopOpen(false); setMenuOpen(false); };
  const closeSearch = () => { setSearchOpen(false); setSearchQuery(''); };
  const cartLabel = fa ? `سبد خرید، ${count} کالا` : `Shopping bag, ${count} items`;
  return (
    <>
      <div className="announcement-bar modern-announcement">
        <span className="announcement-spark">✳</span>
        {fa ? 'انتخابی تازه برای نگاه تو · ارسال سریع برای سفارش‌های منتخب' : 'A fresh point of view · Complimentary delivery on selected orders'}
        <Link href={`/${locale}/services`}>{fa ? 'جزئیات خدمات' : 'Discover services'} <span>↗</span></Link>
      </div>
      <header ref={headerRef} className="site-header modern-header">
        <button className="icon-button mobile-menu-button" onClick={() => { setSearchOpen(false); setMenuOpen((v) => !v); }} aria-label={fa ? 'باز کردن منو' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={21}/> : <Menu size={21}/>}
        </button>
        <Link href={`/${locale}`} className="brand-lockup modern-brand" aria-label="NOORÉVA home">
          <span className="brand-word">N<span className="brand-glasses"><i/><i/></span>RÉVA</span>
          <span className="brand-caption">EYEWEAR · OPTICAL CULTURE</span>
        </Link>
        <nav className={`main-nav modern-nav ${menuOpen ? 'is-open' : ''}`} aria-label={fa ? 'منوی اصلی' : 'Main navigation'}>
          {navItems.map((item) => item.href === '/eyewear' ? (
            <div className="nav-shop-wrap" key={item.href} onMouseEnter={() => setShopOpen(true)} onMouseLeave={() => setShopOpen(false)}>
              <button className={`nav-shop-trigger ${shopActive ? 'active' : ''}`} onClick={() => setShopOpen((v) => !v)} aria-expanded={shopOpen}>
                {fa ? item.fa : item.en}<ChevronDown size={14}/>
              </button>
              <div className={`nav-mega-menu ${shopOpen ? 'is-open' : ''}`}>
                <div className="mega-menu-feature">
                  <span>NOORÉVA / THE EDIT</span>
                  <strong>{fa ? 'فریم مناسب خودت را پیدا کن' : 'Find the frame that feels like you'}</strong>
                  <Link href={`/${locale}/find-your-frame`} onClick={closeShopMenu}>{fa ? 'راهنمای انتخاب' : 'Find your fit'} ↗</Link>
                </div>
                <div className="mega-menu-column"><b>{fa ? 'دسته‌بندی خرید' : 'Shop by category'}</b><Link href={`/${locale}/eyewear`} onClick={closeShopMenu}>{fa ? 'عینک آفتابی و طبی' : 'Sunglasses & optical'}</Link><Link href={`/${locale}/contact-lenses`} onClick={closeShopMenu}>{fa ? 'لنز تماسی' : 'Contact lenses'}</Link><Link href={`/${locale}/accessories`} onClick={closeShopMenu}>{fa ? 'اکسسوری و مراقبت' : 'Accessories & care'}</Link><Link href={`/${locale}/brands`} onClick={closeShopMenu}>{fa ? 'برندهای منتخب' : 'Selected brands'}</Link></div>
              </div>
            </div>
          ) : <Link key={item.href} href={`/${locale}${item.href}`} className={active(item.href) ? 'active' : ''}>{fa ? item.fa : item.en}</Link>)}
          <Link href={`/${locale}/find-your-frame`} className="nav-finder"><ScanFace size={15}/>{fa ? 'فریم مناسب من' : 'Find my frame'}</Link>
        </nav>
        <div className="header-actions modern-header-actions">
          <button type="button" className="icon-button header-search-trigger" onClick={() => { setMenuOpen(false); setShopOpen(false); setSearchOpen((open) => !open); }} aria-label={fa ? 'باز کردن جست‌وجو' : 'Open search'} aria-expanded={searchOpen} aria-controls="noreva-header-search"><Search size={19}/></button>
          <Link className="icon-button header-wishlist" href={`/${locale}/dashboard#wishlist`} aria-label={fa ? 'علاقه‌مندی‌ها' : 'Wishlist'}><Heart size={19}/></Link>
          <Link className="icon-button" href={`/${locale}/dashboard`} aria-label={fa ? 'داشبورد کاربری' : 'Dashboard'}><UserRound size={19}/></Link>
          <Link className="icon-button bag-button" href={`/${locale}/cart`} aria-label={count > 0 ? cartLabel : (fa ? 'سبد خرید' : 'Shopping bag')}><ShoppingBag size={19}/>{count > 0 && <span className="count-dot" aria-hidden="true">{count > 99 ? '99+' : count}</span>}</Link>
          <Link className="language-switch" href={`/${altLocale}${cleanPath}`} aria-label={fa ? 'Switch to English' : 'تغییر به فارسی'} title={fa ? 'Switch to English' : 'تغییر به فارسی'}><Languages size={15} strokeWidth={1.7}/><span>{altLocale.toUpperCase()}</span><small>{fa ? 'English' : 'فارسی'}</small></Link>
          <ThemeToggle locale={locale}/>
        </div>
        {searchOpen && (
          <section id="noreva-header-search" className="header-search-panel" role="dialog" aria-label={fa ? 'جست‌وجوی محصولات' : 'Product search'}>
            <div className="header-search-heading">
              <div><span>NOORÉVA / SEARCH</span><strong>{fa ? 'چی رو می‌خوای پیدا کنی؟' : 'Find something considered.'}</strong></div>
              <button type="button" className="header-search-close" onClick={closeSearch} aria-label={fa ? 'بستن جست‌وجو' : 'Close search'}><X size={18}/></button>
            </div>
            <form className="header-search-form" role="search" onSubmit={(event) => event.preventDefault()}>
              <Search size={19} aria-hidden="true"/>
              <input ref={searchInputRef} type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder={fa ? 'دنبال چی می‌گردی؟' : 'What are you looking for?'} aria-label={fa ? 'دنبال چی می‌گردی؟' : 'What are you looking for?'} dir={fa ? 'rtl' : 'ltr'} autoComplete="off" enterKeyHint="search"/>
              {searchQuery && <button type="button" onClick={() => { setSearchQuery(''); searchInputRef.current?.focus(); }} aria-label={fa ? 'پاک کردن جست‌وجو' : 'Clear search'}><X size={16}/></button>}
            </form>
            <div className="header-search-results" aria-live="polite">
              {!searchQuery.trim() ? (
                <p className="header-search-hint">{fa ? 'نام محصول، برند یا دسته‌بندی را جست‌وجو کن؛ عینک، لنز و اکسسوری.' : 'Search by product, brand or category — eyewear, lenses and accessories.'}</p>
              ) : searchResults.length ? (
                <><span className="header-search-results-label">{fa ? 'نتایج جست‌وجو' : 'SEARCH RESULTS'}</span>
                  {searchResults.map((product) => <Link key={product.id} href={`/${locale}/product/${product.slug}`} className="header-search-result" onClick={closeSearch}>
                    <span className="header-search-result-image"><Image src={product.images[0]} alt={product.title[locale]} fill sizes="56px"/></span>
                    <span className="header-search-result-copy"><strong>{product.title[locale]}</strong><small>{product.brandName} · {formatToman(product.price, locale)}</small></span>
                    <ArrowUpRight size={17} aria-hidden="true"/>
                  </Link>)}
                </>
              ) : <p className="header-search-empty">{fa ? 'نتیجه‌ای پیدا نشد؛ عبارت دیگری را امتحان کن.' : 'No results found. Try another search.'}</p>}
            </div>
          </section>
        )}
      </header>
      {searchOpen && <button className="header-search-backdrop" aria-label={fa ? 'بستن جست‌وجو' : 'Close search'} onClick={closeSearch}/>}
      {menuOpen && <button className="mobile-menu-backdrop" aria-label={fa ? 'بستن منو' : 'Close menu'} onClick={() => setMenuOpen(false)}/>}
      <div className="viewport-glass-halo" aria-hidden="true"/>
    </>
  );
}
