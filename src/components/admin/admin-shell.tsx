'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Package, ShoppingCart, Users, Tags, Shapes,
  MessageSquare, TicketPercent, FileText, CircleHelp, Sparkles,
  Images, Settings, ExternalLink, PanelRightClose, PanelRightOpen,
  Search, Bell, ChevronLeft, X, ShieldCheck, Languages,
  LogOut, UserRound, Store, CheckCheck, PackageCheck, AlertTriangle, Star
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import {
  ADMIN_NOTIFICATIONS_UPDATED_EVENT, readAdminNotifications, writeAdminNotifications,
  type AdminNotification
} from '@/lib/admin-notifications';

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
      { href: '/admin/notifications', fa: 'اعلان‌ها', en: 'Notifications', icon: Bell },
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

const notificationIcon = (kind: AdminNotification['kind']) => kind === 'order' ? PackageCheck : kind === 'inventory' ? AlertTriangle : kind === 'review' ? Star : Bell;

export function AdminShell({ locale, children }: { locale: 'fa' | 'en'; children: ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openPopover, setOpenPopover] = useState<'profile' | 'notifications' | null>(null);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const popoverAreaRef = useRef<HTMLDivElement>(null);
  const fa = locale === 'fa';
  const currentPath = pathname.replace(/^\/(fa|en)/, '') || '/admin';
  const alternateLocale = fa ? 'en' : 'fa';
  const activeItem = useMemo(() => {
    const all = groups.flatMap((group) => group.items);
    const matchingItem = all
      .filter((item) => item.href === currentPath || (item.href !== '/admin' && currentPath.startsWith(`${item.href}/`)))
      .sort((a, b) => b.href.length - a.href.length)[0];
    if (matchingItem) return matchingItem;
    if (currentPath === '/admin/profile') return { href: '/admin/profile', fa: 'پروفایل کاربری', en: 'My profile', icon: UserRound };
    return all[0];
  }, [currentPath]);
  const unreadCount = notifications.filter((item) => !item.read).length;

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

  useEffect(() => {
    const sync = () => setNotifications(readAdminNotifications());
    sync();
    window.addEventListener(ADMIN_NOTIFICATIONS_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(ADMIN_NOTIFICATIONS_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  useEffect(() => {
    if (!openPopover && !logoutConfirmOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (openPopover && !popoverAreaRef.current?.contains(event.target as Node)) setOpenPopover(null);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPopover(null);
        setLogoutConfirmOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openPopover, logoutConfirmOpen]);

  const markNotificationRead = (id: string) => {
    writeAdminNotifications(notifications.map((item) => item.id === id ? { ...item, read: true } : item));
  };
  const markAllNotificationsRead = () => writeAdminNotifications(notifications.map((item) => ({ ...item, read: true })));
  const confirmSignOut = () => {
    try {
      window.localStorage.removeItem('nooreva.admin.session');
      window.sessionStorage.removeItem('nooreva.admin.session');
    } finally {
      window.location.assign(`/${locale}`);
    }
  };

  return (
    <div className={`admin-shell ${collapsed ? 'sidebar-collapsed' : ''} ${mobileOpen ? 'mobile-sidebar-open' : ''}`}>
      <aside id="admin-navigation" className="admin-sidebar" aria-label={fa ? 'ناوبری مدیریت' : 'Admin navigation'}>
        <Link href={`/${locale}/admin`} className="admin-brand" onClick={() => setMobileOpen(false)}>
          <span className="brand-word">N<span className="brand-glasses"><i/><i/></span>RÉVA</span>
          <small>ADMIN STUDIO</small>
        </Link>
        <Link href={`/${locale}/admin/profile`} className={`admin-profile admin-profile-link${currentPath === '/admin/profile' ? ' is-active' : ''}`} aria-label={fa ? 'باز کردن پروفایل کاربری مدیریت نوروا' : 'Open NOORÉVA admin profile'} onClick={() => setMobileOpen(false)}>
          <div className="admin-avatar">N</div>
          <div><strong>{fa ? 'مدیریت نوروا' : 'NOORÉVA Admin'}</strong><small>{fa ? 'مالک فروشگاه · محیط نمایشی' : 'Store owner · Demo'}</small></div>
          <span className="online-dot"/>
        </Link>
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
          <button type="button" className="admin-logout-link" onClick={() => setLogoutConfirmOpen(true)}><LogOut size={16}/><span>{fa ? 'خروج از حساب کاربری' : 'Sign out'}</span></button>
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
            <div className="admin-top-popovers" ref={popoverAreaRef}>
              <div className="admin-top-popover">
                <button type="button" className="icon-button admin-top-popover-trigger" aria-label={fa ? 'اعلان‌ها' : 'Notifications'} aria-haspopup="menu" aria-expanded={openPopover === 'notifications'} onClick={() => setOpenPopover((current) => current === 'notifications' ? null : 'notifications')}><Bell size={17}/>{unreadCount > 0 && <i className="notification-dot"/>}</button>
                {openPopover === 'notifications' && <section className="admin-top-dropdown admin-notification-dropdown" role="menu" aria-label={fa ? 'اعلان‌های پنل' : 'Admin notifications'}>
                  <div className="admin-dropdown-heading"><div><strong>{fa ? 'اعلان‌ها' : 'Notifications'}</strong><small>{unreadCount.toLocaleString(fa ? 'fa-IR' : 'en-US')} {fa ? 'خوانده‌نشده' : 'unread'}</small></div><button type="button" onClick={markAllNotificationsRead} disabled={!unreadCount}><CheckCheck size={14}/>{fa ? 'خواندن همه' : 'Mark all read'}</button></div>
                  <div className="admin-dropdown-notification-list">
                    {notifications.slice(0, 4).map((item) => {
                      const Icon = notificationIcon(item.kind);
                      return <button type="button" role="menuitem" key={item.id} className={`admin-dropdown-notification ${item.read ? 'is-read' : 'is-unread'}`} onClick={() => markNotificationRead(item.id)}>
                        <span className={`admin-notification-icon is-${item.kind}`}><Icon size={15}/></span><span className="admin-dropdown-notification-copy"><strong>{fa ? item.titleFa : item.titleEn}</strong><small>{fa ? item.descriptionFa : item.descriptionEn}</small><time>{fa ? item.timeFa : item.timeEn}</time></span>{!item.read && <i className="admin-dropdown-unread-dot"/>}
                      </button>;
                    })}
                    {!notifications.length && <p className="admin-dropdown-empty">{fa ? 'اعلان جدیدی وجود ندارد.' : 'No notifications yet.'}</p>}
                  </div>
                  <Link href={`/${locale}/admin/notifications`} onClick={() => setOpenPopover(null)}>{fa ? 'مدیریت همه اعلان‌ها' : 'Manage all notifications'}<ChevronLeft size={14}/></Link>
                </section>}
              </div>
              <div className="admin-top-popover">
                <button type="button" className="admin-top-avatar-link admin-top-avatar-trigger" aria-label={fa ? 'باز کردن منوی پروفایل' : 'Open profile menu'} aria-haspopup="menu" aria-expanded={openPopover === 'profile'} onClick={() => setOpenPopover((current) => current === 'profile' ? null : 'profile')}><span className="admin-top-avatar">N</span></button>
                {openPopover === 'profile' && <section className="admin-top-dropdown admin-profile-dropdown" role="menu" aria-label={fa ? 'منوی حساب مدیریت' : 'Admin account menu'}>
                  <div className="admin-dropdown-identity"><span className="admin-top-avatar">N</span><div><strong>{fa ? 'مدیریت نوروا' : 'NOORÉVA Admin'}</strong><small>{fa ? 'مالک فروشگاه' : 'Store owner'}</small></div></div>
                  <Link role="menuitem" href={`/${locale}/admin/profile`} onClick={() => setOpenPopover(null)}><UserRound size={16}/>{fa ? 'پروفایل' : 'Profile'}</Link>
                  <Link role="menuitem" href={`/${locale}`} onClick={() => setOpenPopover(null)}><Store size={16}/>{fa ? 'رفتن به فروشگاه' : 'Go to storefront'}<ExternalLink size={13} className="admin-dropdown-external"/></Link>
                  <button role="menuitem" type="button" className="is-danger" onClick={() => { setOpenPopover(null); setLogoutConfirmOpen(true); }}><LogOut size={16}/>{fa ? 'خروج از حساب' : 'Sign out'}</button>
                </section>}
              </div>
            </div>
            <Link href={`/${alternateLocale}${currentPath}`} className="admin-language-switch" aria-label={fa ? 'تغییر زبان به انگلیسی' : 'Switch language to Persian'} title={fa ? 'English' : 'فارسی'}><Languages size={15}/><span>{alternateLocale.toUpperCase()}</span></Link>
            <ThemeToggle locale={locale}/>
          </div>
        </header>
        <main className="admin-content">{children}</main>
        <footer className="admin-footer"><span>© {new Date().getFullYear()} NOORÉVA</span><span>{fa ? 'محیط نمایشی مدیریت · بدون اتصال به Backend' : 'Admin demo · No backend connection'}</span></footer>
      </div>

      {logoutConfirmOpen && <div className="dialog-backdrop admin-logout-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setLogoutConfirmOpen(false); }}>
        <section className="confirm-dialog admin-logout-confirm" role="alertdialog" aria-modal="true" aria-labelledby="admin-logout-title" aria-describedby="admin-logout-description">
          <span className="admin-logout-confirm-icon"><LogOut size={21}/></span>
          <h3 id="admin-logout-title">{fa ? 'تأیید خروج از حساب' : 'Confirm sign out'}</h3>
          <p id="admin-logout-description">{fa ? 'آیا مطمئنی می‌خواهی از پنل مدیریت خارج شوی؟' : 'Are you sure you want to sign out of the admin panel?'}</p>
          <div><button type="button" className="button button-outline" onClick={() => setLogoutConfirmOpen(false)}>{fa ? 'انصراف' : 'Cancel'}</button><button type="button" className="button button-dark admin-logout-confirm-action" onClick={confirmSignOut}><LogOut size={15}/>{fa ? 'بله، خارج شو' : 'Yes, sign out'}</button></div>
        </section>
      </div>}
    </div>
  );
}
