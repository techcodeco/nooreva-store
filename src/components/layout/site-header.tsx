'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import { ShoppingBag, UserRound, Search, Menu, X, Heart, ChevronDown, Languages, ScanFace } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';

type Locale = 'fa' | 'en';

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const count = useAppSelector((state) => state.shopping.cart.reduce((sum, item) => sum + item.quantity, 0));
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const fa = locale === 'fa';
  const altLocale = fa ? 'en' : 'fa';
  const cleanPath = pathname.replace(/^\/(fa|en)/, '') || '';
  const navItems = [
    { href: '', fa: 'خانه', en: 'Home' },
    { href: '/eyewear', fa: 'فروشگاه', en: 'Shop' },
    { href: '/brands', fa: 'برندها', en: 'Brands' },
    { href: '/stands', fa: 'استند منتخب', en: 'The stand' },
    { href: '/contact-lenses', fa: 'لنز تماسی', en: 'Contact lenses' },
    { href: '/journal', fa: 'مجله', en: 'Journal' },
  ];
  useEffect(() => { setMenuOpen(false); setShopOpen(false); }, [pathname]);
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const root = document.documentElement;
    const updateHeaderHeight = () => {
      root.style.setProperty('--noreva-sticky-header-height', `${Math.ceil(header.getBoundingClientRect().height)}px`);
    };

    updateHeaderHeight();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateHeaderHeight) : null;
    observer?.observe(header);
    window.addEventListener('resize', updateHeaderHeight, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateHeaderHeight);
      root.style.removeProperty('--noreva-sticky-header-height');
    };
  }, [pathname]);
  if (pathname.includes('/admin')) return null;

  const active = (href: string) => href === '' ? cleanPath === '' : cleanPath.startsWith(href);
  const shopActive = ['/eyewear', '/contact-lenses', '/accessories'].some((path) => cleanPath.startsWith(path));
  const closeShopMenu = () => { setShopOpen(false); setMenuOpen(false); };
  return (
    <>
      <div className="announcement-bar modern-announcement">
        <span className="announcement-spark">✳</span>
        {fa ? 'انتخابی تازه برای نگاه تو · ارسال سریع برای سفارش‌های منتخب' : 'A fresh point of view · Complimentary delivery on selected orders'}
        <Link href={`/${locale}/services`}>{fa ? 'جزئیات خدمات' : 'Discover services'} <span>↗</span></Link>
      </div>
      <header ref={headerRef} className="site-header modern-header">
        <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen((v) => !v)} aria-label={fa ? 'باز کردن منو' : 'Open menu'} aria-expanded={menuOpen}>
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
          <Link className="icon-button desktop-search" href={`/${locale}/eyewear`} aria-label={fa ? 'جستجو' : 'Search'}><Search size={19}/></Link>
          <Link className="icon-button header-wishlist" href={`/${locale}/account#wishlist`} aria-label={fa ? 'علاقه‌مندی‌ها' : 'Wishlist'}><Heart size={19}/></Link>
          <Link className="icon-button" href={`/${locale}/account`} aria-label={fa ? 'حساب کاربری' : 'Account'}><UserRound size={19}/></Link>
          <Link className="icon-button bag-button" href={`/${locale}/cart`} aria-label={fa ? 'سبد خرید' : 'Shopping bag'}><ShoppingBag size={19}/>{count > 0 && <span className="count-dot">{count}</span>}</Link>
          <Link className="language-switch" href={`/${altLocale}${cleanPath}`} aria-label={fa ? 'Switch to English' : 'تغییر به فارسی'} title={fa ? 'Switch to English' : 'تغییر به فارسی'}><Languages size={15} strokeWidth={1.7}/><span>{altLocale.toUpperCase()}</span><small>{fa ? 'English' : 'فارسی'}</small></Link>
          <ThemeToggle locale={locale}/>
        </div>
      </header>
      {menuOpen && <button className="mobile-menu-backdrop" aria-label={fa ? 'بستن منو' : 'Close menu'} onClick={() => setMenuOpen(false)}/>}
      <div className="viewport-glass-halo" aria-hidden="true"/>
    </>
  );
}
