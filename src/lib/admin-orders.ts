import type { AdminOrderOverrides, AdminOrderStatusOverride } from '@/data/mock/admin-orders';

export const ADMIN_ORDER_STORAGE_KEY = 'noreva-admin-order-overrides-v1';
export const ADMIN_ORDER_UPDATED_EVENT = 'noreva:admin-order-updated';

export function readAdminOrderOverrides(): AdminOrderOverrides {
  if (typeof window === 'undefined') return {};
  try {
    const stored = window.localStorage.getItem(ADMIN_ORDER_STORAGE_KEY);
    if (!stored) return {};
    const parsed: unknown = JSON.parse(stored);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed as AdminOrderOverrides : {};
  } catch {
    return {};
  }
}

export function writeAdminOrderOverride(orderId: string, patch: AdminOrderStatusOverride) {
  if (typeof window === 'undefined') return;
  try {
    const current = readAdminOrderOverrides();
    const next = { ...current, [orderId]: { ...current[orderId], ...patch } };
    window.localStorage.setItem(ADMIN_ORDER_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(ADMIN_ORDER_UPDATED_EVENT, { detail: { orderId } }));
  } catch {
    // The demo remains interactive for this session even if browser storage is unavailable.
  }
}
