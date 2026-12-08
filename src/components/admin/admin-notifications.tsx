'use client';

import { useEffect, useMemo, useState } from 'react';
import { Bell, Check, CheckCheck, Circle, Package, Star, Trash2, AlertTriangle, X } from 'lucide-react';
import type { Locale } from '@/types';
import {
  readAdminNotifications, writeAdminNotifications,
  type AdminNotification, type AdminNotificationKind
} from '@/lib/admin-notifications';

type Filter = 'all' | 'unread' | 'read';

const kindIcon = (kind: AdminNotificationKind) => kind === 'order' ? Package : kind === 'inventory' ? AlertTriangle : kind === 'review' ? Star : Bell;

export function AdminNotifications({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    const sync = () => setNotifications(readAdminNotifications());
    sync();
    window.addEventListener('nooreva:admin-notifications-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('nooreva:admin-notifications-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const unreadCount = notifications.filter((item) => !item.read).length;
  const visible = useMemo(() => notifications.filter((item) => filter === 'all' || (filter === 'unread' ? !item.read : item.read)), [notifications, filter]);
  const commit = (next: AdminNotification[]) => { setNotifications(next); writeAdminNotifications(next); };
  const toggleRead = (id: string) => commit(notifications.map((item) => item.id === id ? { ...item, read: !item.read } : item));
  const remove = (id: string) => commit(notifications.filter((item) => item.id !== id));
  const markAllRead = () => commit(notifications.map((item) => ({ ...item, read: true })));
  const clearAll = () => commit([]);

  return <div className="admin-notifications-page">
    <div className="admin-page-heading">
      <div><span className="section-kicker">ADMIN / NOTIFICATION CENTER</span><h1>{fa ? 'مدیریت اعلان‌ها' : 'Notification center'}</h1><p>{fa ? 'اعلان‌های پنل را بررسی کن، موارد خوانده‌شده را مدیریت کن و فهرست را پاک‌سازی کن.' : 'Review admin alerts, manage read states and clear notifications.'}</p></div>
      <span className="admin-profile-owner-tag"><Bell size={15}/>{unreadCount.toLocaleString(fa ? 'fa-IR' : 'en-US')} {fa ? 'خوانده‌نشده' : 'unread'}</span>
    </div>

    <section className="admin-card admin-notifications-card">
      <div className="admin-notifications-toolbar">
        <div className="admin-notification-filters" role="group" aria-label={fa ? 'فیلتر اعلان‌ها' : 'Notification filters'}>
          {(['all', 'unread', 'read'] as const).map((value) => <button key={value} type="button" className={filter === value ? 'is-active' : ''} onClick={() => setFilter(value)}>{value === 'all' ? (fa ? 'همه' : 'All') : value === 'unread' ? (fa ? 'خوانده‌نشده' : 'Unread') : (fa ? 'خوانده‌شده' : 'Read')}</button>)}
        </div>
        <div className="admin-notification-bulk-actions">
          <button type="button" onClick={markAllRead} disabled={!unreadCount}><CheckCheck size={14}/>{fa ? 'خواندن همه' : 'Mark all read'}</button>
          <button type="button" className="is-danger" onClick={clearAll} disabled={!notifications.length}><Trash2 size={14}/>{fa ? 'حذف همه' : 'Clear all'}</button>
        </div>
      </div>

      {visible.length ? <div className="admin-notification-list">{visible.map((item) => {
        const Icon = kindIcon(item.kind);
        return <article key={item.id} className={`admin-notification-row ${item.read ? 'is-read' : 'is-unread'}`}>
          <span className={`admin-notification-icon is-${item.kind}`}><Icon size={17}/></span>
          <div className="admin-notification-content"><div className="admin-notification-title-row"><h2>{fa ? item.titleFa : item.titleEn}</h2>{!item.read && <span className="admin-notification-unread-label"><Circle size={7} fill="currentColor"/>{fa ? 'جدید' : 'New'}</span>}</div><p>{fa ? item.descriptionFa : item.descriptionEn}</p><time>{fa ? item.timeFa : item.timeEn}</time></div>
          <div className="admin-notification-row-actions"><button type="button" onClick={() => toggleRead(item.id)} aria-label={item.read ? (fa ? 'علامت‌گذاری به‌عنوان خوانده‌نشده' : 'Mark as unread') : (fa ? 'علامت‌گذاری به‌عنوان خوانده‌شده' : 'Mark as read')} title={item.read ? (fa ? 'خوانده‌نشده' : 'Mark unread') : (fa ? 'خوانده‌شده' : 'Mark read')}>{item.read ? <Circle size={16}/> : <Check size={16}/>}</button><button type="button" className="is-danger" onClick={() => remove(item.id)} aria-label={fa ? 'حذف اعلان' : 'Delete notification'} title={fa ? 'حذف اعلان' : 'Delete notification'}><X size={16}/></button></div>
        </article>;
      })}</div> : <div className="admin-notifications-empty"><Bell size={24}/><strong>{fa ? 'اعلانی در این فهرست وجود ندارد.' : 'No notifications in this view.'}</strong><p>{fa ? 'با تغییر فیلتر یا دریافت اعلان‌های جدید، موارد اینجا نمایش داده می‌شوند.' : 'Change the filter or check back when new alerts arrive.'}</p></div>}
    </section>
    <p className="admin-profile-footnote"><Bell size={14}/>{fa ? 'این اعلان‌ها نمونه‌ای هستند و در همین مرورگر ذخیره می‌شوند؛ دریافت اعلان واقعی پس از اتصال Backend فعال می‌شود.' : 'These are demo notifications stored in this browser. Live alerts require a backend connection.'}</p>
  </div>;
}
