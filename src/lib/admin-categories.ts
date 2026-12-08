export type ProductCategoryType = 'eyewear' | 'contact-lens' | 'accessory' | 'lens-care';

export interface AdminCategory {
  id: string;
  nameFa: string;
  nameEn: string;
  code: string;
  type: ProductCategoryType;
  productCount: number;
}

export const ADMIN_CATEGORIES_STORAGE_KEY = 'noreva-admin-categories-v1';
export const ADMIN_CATEGORIES_UPDATED_EVENT = 'noreva:admin-categories-updated';

export const DEFAULT_ADMIN_CATEGORIES: AdminCategory[] = [
  { id: 'category-eyewear', nameFa: 'عینک و فریم', nameEn: 'Eyewear & frames', code: 'eyewear', type: 'eyewear', productCount: 8 },
  { id: 'category-contact-lens', nameFa: 'لنز تماسی', nameEn: 'Contact lenses', code: 'contact-lens', type: 'contact-lens', productCount: 4 },
  { id: 'category-accessory', nameFa: 'لوازم جانبی', nameEn: 'Accessories', code: 'accessory', type: 'accessory', productCount: 3 },
  { id: 'category-lens-care', nameFa: 'مراقبت از لنز', nameEn: 'Lens care', code: 'lens-care', type: 'lens-care', productCount: 2 },
];

const isCategoryType = (value: unknown): value is ProductCategoryType =>
  value === 'eyewear' || value === 'contact-lens' || value === 'accessory' || value === 'lens-care';

function isAdminCategory(value: unknown): value is AdminCategory {
  if (!value || typeof value !== 'object') return false;
  const row = value as Partial<AdminCategory>;
  return typeof row.id === 'string'
    && typeof row.nameFa === 'string'
    && typeof row.nameEn === 'string'
    && typeof row.code === 'string'
    && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(row.code)
    && isCategoryType(row.type)
    && typeof row.productCount === 'number';
}

export function readAdminCategories(): AdminCategory[] {
  if (typeof window === 'undefined') return DEFAULT_ADMIN_CATEGORIES;
  try {
    const stored = window.localStorage.getItem(ADMIN_CATEGORIES_STORAGE_KEY);
    if (!stored) return DEFAULT_ADMIN_CATEGORIES;
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) && parsed.every(isAdminCategory) ? parsed : DEFAULT_ADMIN_CATEGORIES;
  } catch {
    return DEFAULT_ADMIN_CATEGORIES;
  }
}

export function writeAdminCategories(categories: AdminCategory[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ADMIN_CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
    window.dispatchEvent(new CustomEvent(ADMIN_CATEGORIES_UPDATED_EVENT));
  } catch {
    // The category editor remains usable in demo mode when browser storage is unavailable.
  }
}

export function inferProductCategoryType(category: string): ProductCategoryType {
  const code = category.trim().toLowerCase();
  if (/(^|-)contact(?:s|-|$)/.test(code)) return 'contact-lens';
  if (/(^|-)lens-care(-|$)|(^|-)lens-(?:cleaning|solution)(-|$)/.test(code)) return 'lens-care';
  if (/(^|-)accessor(?:y|ies)(-|$)|(^|-)(?:case|cases|strap|straps|holder|holders|spray|chain|chains|cord|cloth)(-|$)/.test(code)) return 'accessory';
  return 'eyewear';
}
