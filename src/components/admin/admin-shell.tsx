'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Package, ShoppingCart, Users, Tags, Shapes,
  MessageSquare, TicketPercent, FileText, CircleHelp, Sparkles,
  Images, Settings, ExternalLink, PanelRightClose, PanelRightOpen,
  Search, Bell, ChevronLeft, X, ShieldCheck, Languages
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ThemeToggle } from '@/components/layout/theme-toggle';

type AdminIcon = typeof LayoutDashboard;
type NavItem = { href: string; fa: string; en: string; icon: AdminIcon };
type NavGroup = { fa: string; en: string; items: NavItem[] };

const groups: NavGroup[] = [
  {
    fa: 'مدیریت فروشگاه', en: 'Store management',
    items: [
      { href: '/admin', fa: 'داشبورد', en: 'Dashboard', icon: LayoutDashboard },
      { href: '/admin/products', fa: 'محصولات', en: 'Products', icon: Package },
      { href: '/admin/orders', fa: 'سفارش‌ها', en: 'Orders', icon: ShoppingCart },
      { href: '/admin/admins', fa: 'ادمین‌ها', en: 'Administrators', icon: ShieldCheck },
      { href: '/admin/users', fa: 'کاربران', en: 'Customers', icon: Users },
      { href: '/admin/brands', fa: 'برندها', en: 'Brands', icon: Tags },
      { href: '/admin/categories', fa: 'دسته‌بندی‌ها', en: 'Categories', icon: Shapes }
    ]
  },
  {
    fa: 'محتوا و بازاریابی', en: 'Content & marketing',
    items: [
      { href: '/admin/reviews', fa: 'نظرات مشتریان', en: 'Reviews', icon: MessageSquare },
      { href: '/admin/discounts', fa: 'کدهای تخفیف', en: 'Discounts', icon: TicketPercent },
      { href: '/admin/articles', fa: 'مقالات و مجله', en: 'Articles & journal', icon: FileText },
      { href: '/admin/content/faq', fa: 'سؤالات متداول', en: 'FAQs', icon: CircleHelp },
      { href: '/admin/content/services', fa: 'خدمات سایت', en: 'Services', icon: Sparkles },
      { href: '/admin/media', fa: 'کتابخانه رسانه', en: 'Media library', icon: Images }
    ]
  },
  {
    fa: 'تنظیمات', en: 'Settings',
    items: [{ href: '/admin/settings', fa: 'تنظیمات فروشگاه', en: 'Store settings', icon: Settings }]
  }
];

export function AdminShell({ locale, children }: { locale: 'fa' | 'en'; children: ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const fa = locale === 'fa';
  const currentPath = pathname.replace(/^\/(fa|en)/, '') || '/admin';
  const alternateLocale = fa ? 'en' : 'fa';
  const activeItem = useMemo(() => {
    const all = groups.flatMap((group) => group.items);
    return all
      .filter((item) => item.href === currentPath || (item.href !== '/admin' && currentPath.startsWith(`${item.href}/`)))
      .sort((a, b) => b.href.length - a.href.length)[0] ?? all[0];
  }, [currentPath]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const closeDrawerOnDesktop = () => {
      if (window.innerWidth > 900) setMobileOpen(false);
    };
    window.addEventListener('resize', closeDrawerOnDesktop, { passive: true });
    return () => window.removeEventListener('resize', closeDrawerOnDesktop);
  }, []);

  return (
    <div className={`admin-shell ${collapsed ? 'sidebar-collapsed' : ''} ${mobileOpen ? 'mobile-sidebar-open' : ''}`}>
      <aside id="admin-navigation" className="admin-sidebar" aria-label={fa ? 'ناوبری مدیریت' : 'Admin navigation'}>
        <Link href={`/${locale}/admin`} className="admin-brand" onClick={() => setMobileOpen(false)}>
          <span className="brand-word">N<span className="brand-glasses"><i/><i/></span>RÉVA</span>
          <small>ADMIN STUDIO</small>
        </Link>
        <div className="admin-profile">
          <div className="admin-avatar">N</div>
          <div><strong>{fa ? 'مدیریت نوروا' : 'NOORÉVA Admin'}</strong><small>{fa ? 'مالک فروشگاه · محیط نمایشی' : 'Store owner · Demo'}</small></div>
          <span className="online-dot"/>
        </div>
        <nav className="admin-nav">
          {groups.map((group) => (
            <div className="admin-nav-group" key={group.en}>
              <span className="admin-nav-label">{fa ? group.fa : group.en}</span>
              {group.items.map(({ href, fa: faLabel, en, icon: Icon }) => {
                const active = href === currentPath || (href !== '/admin' && currentPath.startsWith(`${href}/`));
                return (
                  <Link key={href} href={`/${locale}${href}`} className={active ? 'active' : ''} onClick={() => setMobileOpen(false)} aria-current={active ? 'page' : undefined} title={fa ? faLabel : en} aria-label={fa ? faLabel : en}>
                    <Icon size={17}/><span>{fa ? faLabel : en}</span>{active && <ChevronLeft size={14} className="admin-nav-current-indicator"/>}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="admin-sidebar-bottom">
          <Link href={`/${locale}`}><ExternalLink size={16}/><span>{fa ? 'مشاهده فروشگاه' : 'View storefront'}</span></Link>
          <div className="admin-version">NOORÉVA ADMIN · DEMO</div>
        </div>
      </aside>
      {mobileOpen && <button type="button" className="admin-sidebar-backdrop" aria-label={fa ? 'بستن منو' : 'Close menu'} onClick={() => setMobileOpen(false)}><X size={20}/></button>}
      <div className="admin-main">
        <header className="admin-topbar">
          <button type="button" className="icon-button mobile-admin-menu" onClick={() => setMobileOpen((open) => !open)} aria-controls="admin-navigation" aria-expanded={mobileOpen} aria-label={mobileOpen ? (fa ? 'بستن منو' : 'Close menu') : (fa ? 'باز کردن منو' : 'Open menu')}><PanelRightOpen size={18}/></button>
          <button type="button" className="icon-button desktop-sidebar-toggle" onClick={() => setCollapsed((value) => !value)} aria-controls="admin-navigation" aria-expanded={!collapsed} aria-label={collapsed ? (fa ? 'باز کردن نوار کناری' : 'Expand sidebar') : (fa ? 'جمع کردن نوار کناری' : 'Collapse sidebar')} title={collapsed ? (fa ? 'باز کردن نوار کناری' : 'Expand sidebar') : (fa ? 'جمع کردن نوار کناری' : 'Collapse sidebar')}>
            {collapsed ? <PanelRightOpen size={18}/> : <PanelRightClose size={18}/>}
          </button>
          <div className="admin-breadcrumb">NOORÉVA <ChevronLeft size={14} className="admin-nav-current-indicator"/> <span>{fa ? activeItem.fa : activeItem.en}</span></div>
          <div className="admin-top-actions">
            <label className="admin-search"><Search size={15}/><input placeholder={fa ? 'جست‌وجو در پنل...' : 'Search admin...'}/></label>
            <button className="icon-button" aria-label={fa ? 'اعلان‌ها' : 'Notifications'}><Bell size={17}/><i className="notification-dot"/></button>
            <Link href={`/${alternateLocale}${currentPath}`} className="admin-language-switch" aria-label={fa ? 'تغییر زبان به انگلیسی' : 'Switch language to Persian'} title={fa ? 'English' : 'فارسی'}><Languages size={15}/><span>{alternateLocale.toUpperCase()}</span></Link>
            <ThemeToggle locale={locale}/>
            <span className="admin-top-avatar">N</span>
          </div>
        </header>
        <main className="admin-content">{children}</main>
        <footer className="admin-footer"><span>© {new Date().getFullYear()} NOORÉVA</span><span>{fa ? 'محیط نمایشی مدیریت · بدون اتصال به Backend' : 'Admin demo · No backend connection'}</span></footer>
      </div>
    </div>
  );
}
