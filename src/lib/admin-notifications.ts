export type AdminNotificationKind = 'order' | 'inventory' | 'review' | 'system';

export type AdminNotification = {
  id: string;
  kind: AdminNotificationKind;
  titleFa: string;
  titleEn: string;
  descriptionFa: string;
  descriptionEn: string;
  timeFa: string;
  timeEn: string;
  read: boolean;
};

export const ADMIN_NOTIFICATIONS_STORAGE_KEY = 'nooreva.admin.notifications.v1';
export const ADMIN_NOTIFICATIONS_UPDATED_EVENT = 'nooreva:admin-notifications-updated';

const demoNotifications: AdminNotification[] = [
  {
    id: 'demo-order-2048', kind: 'order', titleFa: 'سفارش جدید ثبت شد', titleEn: 'A new order was placed',
    descriptionFa: 'سفارش نمایشی NV-2048 برای بررسی در فهرست سفارش‌ها قرار گرفت.', descriptionEn: 'Demo order NV-2048 is ready for review in the orders list.',
    timeFa: 'امروز · ۱۰:۲۴', timeEn: 'Today · 10:24', read: false
  },
  {
    id: 'demo-stock-aria', kind: 'inventory', titleFa: 'موجودی یک محصول رو به اتمام است', titleEn: 'A product is running low',
    descriptionFa: 'موجودی فریم Aria به کمتر از حد نمایشی رسیده است.', descriptionEn: 'Aria optical frame stock is below the demo threshold.',
    timeFa: 'امروز · ۰۹:۱۰', timeEn: 'Today · 09:10', read: false
  },
  {
    id: 'demo-review-118', kind: 'review', titleFa: 'نظر تازه‌ای برای بررسی وجود دارد', titleEn: 'A new review needs moderation',
    descriptionFa: 'یک نظر نمایشی در بخش نظرات مشتریان منتظر بررسی است.', descriptionEn: 'A demo review is waiting in customer reviews.',
    timeFa: 'دیروز · ۱۷:۴۰', timeEn: 'Yesterday · 17:40', read: true
  },
  {
    id: 'demo-system-settings', kind: 'system', titleFa: 'تنظیمات فروشگاه ذخیره شد', titleEn: 'Store settings were saved',
    descriptionFa: 'آخرین تغییرات نمایشی تنظیمات در همین مرورگر نگهداری می‌شوند.', descriptionEn: 'The latest demo store settings are stored in this browser.',
    timeFa: '۲ روز پیش', timeEn: '2 days ago', read: true
  }
];

export function readAdminNotifications(): AdminNotification[] {
  if (typeof window === 'undefined') return demoNotifications;
  try {
    const raw = window.localStorage.getItem(ADMIN_NOTIFICATIONS_STORAGE_KEY);
    if (!raw) return demoNotifications;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return demoNotifications;
    return parsed.filter((item): item is AdminNotification => Boolean(
      item && typeof item === 'object' && typeof (item as AdminNotification).id === 'string'
      && typeof (item as AdminNotification).titleFa === 'string'
      && typeof (item as AdminNotification).titleEn === 'string'
      && typeof (item as AdminNotification).read === 'boolean'
    ));
  } catch {
    return demoNotifications;
  }
}

export function writeAdminNotifications(notifications: AdminNotification[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ADMIN_NOTIFICATIONS_STORAGE_KEY, JSON.stringify(notifications));
    window.dispatchEvent(new CustomEvent(ADMIN_NOTIFICATIONS_UPDATED_EVENT));
  } catch {
    // The admin demo remains usable in memory when browser storage is unavailable.
  }
}
