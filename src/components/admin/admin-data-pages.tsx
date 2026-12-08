'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { mockOrders, mockBrands } from '@/data/mock/content';
import { formatToman } from '@/lib/format';
import type { Locale } from '@/types';
import {
  Search, Plus, Pencil, Trash2, Eye, MessageSquare, Check, X, UploadCloud,
  Settings, Save, Users, Tag, Shapes, Images, ShieldCheck, ShieldOff,
  UserRoundPlus, LockKeyhole, RotateCcw
} from 'lucide-react';
import { CustomSelect } from '@/components/ui/custom-select';
import { AdminPagination } from '@/components/admin/admin-pagination';
import { ADMIN_ORDER_UPDATED_EVENT, readAdminOrderOverrides } from '@/lib/admin-orders';
import { ADMIN_CATEGORIES_UPDATED_EVENT, DEFAULT_ADMIN_CATEGORIES, inferProductCategoryType, readAdminCategories, writeAdminCategories, type AdminCategory, type ProductCategoryType } from '@/lib/admin-categories';

const PAGE_SIZE = 5;

export function OrdersAdmin({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const [orders, setOrders] = useState(mockOrders);
  const [statusFilter, setStatusFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const syncOrderStatuses = () => {
      const overrides = readAdminOrderOverrides();
      setOrders((current) => current.map((order) => ({
        ...order,
        status: overrides[order.id]?.status ?? order.status
      })));
    };
    syncOrderStatuses();
    window.addEventListener(ADMIN_ORDER_UPDATED_EVENT, syncOrderStatuses);
    window.addEventListener('storage', syncOrderStatuses);
    return () => {
      window.removeEventListener(ADMIN_ORDER_UPDATED_EVENT, syncOrderStatuses);
      window.removeEventListener('storage', syncOrderStatuses);
    };
  }, []);

  const filteredOrders = useMemo(() => orders.filter((order) =>
    (statusFilter === 'all' || order.status === statusFilter) &&
    `${order.id} ${order.customer}`.toLowerCase().includes(query.toLowerCase())
  ), [orders, statusFilter, query]);
  const visibleOrders = filteredOrders.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const statuses = ['در انتظار پرداخت', 'در حال پردازش', 'ارسال شده', 'تکمیل شده', 'لغو شده', 'مرجوع شده'];
  const englishStatuses = ['Awaiting payment', 'Processing', 'Shipped', 'Completed', 'Cancelled', 'Returned'];

  return (
    <div>
      <div className="admin-page-heading">
        <div><span className="section-kicker">COMMERCE / ORDERS</span><h1>{fa ? 'مدیریت سفارش‌ها' : 'Order management'}</h1><p>{fa ? 'مشاهده جزئیات و تغییر وضعیت نمایشی سفارش‌ها.' : 'Review and update demo order statuses.'}</p></div>
        <button className="admin-date-button">{fa ? 'خروجی گزارش' : 'Export report'}</button>
      </div>
      <div className="admin-card table-card">
        <div className="table-toolbar">
          <label className="admin-search"><Search size={15}/><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder={fa ? 'جست‌وجوی سفارش یا مشتری' : 'Search order or customer'}/></label>
          <CustomSelect ariaLabel={fa ? 'فیلتر وضعیت سفارش‌ها' : 'Filter order status'} value={statusFilter} onChange={(value) => { setStatusFilter(value); setPage(1); }} options={[{ value: 'all', label: fa ? 'همه وضعیت‌ها' : 'All statuses' }, ...statuses.map((status, index) => ({ value: status, label: fa ? status : englishStatuses[index] }))]}/>
        </div>
        <div className="responsive-table">
          <table className="data-table">
            <thead><tr><th>{fa ? 'سفارش' : 'Order'}</th><th>{fa ? 'مشتری' : 'Customer'}</th><th>{fa ? 'تاریخ' : 'Date'}</th><th>{fa ? 'تعداد' : 'Items'}</th><th>{fa ? 'مبلغ' : 'Total'}</th><th>{fa ? 'وضعیت' : 'Status'}</th><th>{fa ? 'مدیریت' : 'Manage'}</th></tr></thead>
            <tbody>{visibleOrders.map((order) => (
              <tr key={order.id}>
                <td><Link className="admin-order-id-link" href={`/${locale}/admin/orders/${order.id}`} dir="ltr">{order.id}</Link></td><td>{order.customer}</td><td>{order.date}</td><td>{order.items}</td><td>{formatToman(order.total, locale)}</td>
                <td><span className={`admin-order-status-pill ${order.status === 'تکمیل شده' ? 'is-complete' : order.status === 'لغو شده' || order.status === 'مرجوع شده' ? 'is-cancelled' : order.status === 'ارسال شده' ? 'is-shipped' : 'is-progress'}`}>{fa ? order.status : englishStatuses[statuses.indexOf(order.status)]}</span></td>
                <td><Link className="admin-order-manage-link" href={`/${locale}/admin/orders/${order.id}`}><Eye size={14}/>{fa ? 'مشاهده و مدیریت' : 'View & manage'}</Link></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        {filteredOrders.length === 0 && <div className="empty-state"><Search/><p>{fa ? 'سفارشی پیدا نشد.' : 'No orders found.'}</p></div>}
        <AdminPagination locale={locale} page={page} pageSize={PAGE_SIZE} totalItems={filteredOrders.length} onPageChange={setPage}/>
      </div>
    </div>
  );
}

type UserRow = [string, string, string, string, string, string, string];
const demoUsers: UserRow[] = [
  ['U-1001', 'آرزو محمدی', 'arzu@example.com', 'زن', '۱۴۰۵/۰۸/۲۱', '۱۲,۴۰۰,۰۰۰', '۱,۲۵۰,۰۰۰'],
  ['U-1002', 'محمد رضایی', 'm.rezaei@example.com', 'مرد', '۱۴۰۵/۰۸/۱۹', '۸,۹۵۰,۰۰۰', '۰'],
  ['U-1003', 'سارا کریمی', 'sara@example.com', 'زن', '۱۴۰۵/۰۸/۱۸', '۱,۴۵۰,۰۰۰', '۳۲۰,۰۰۰'],
  ['U-1004', 'پارسا احمدی', 'parsa@example.com', 'مرد', '۱۴۰۵/۰۸/۱۷', '۹,۸۵۰,۰۰۰', '۲,۰۰۰,۰۰۰'],
  ['U-1005', 'نیلوفر حسینی', 'niloofar@example.com', 'زن', '۱۴۰۵/۰۸/۱۵', '۲,۲۵۰,۰۰۰', '۵۰۰,۰۰۰'],
  ['U-1006', 'سیاوش رحیمی', 'siavash@example.com', 'مرد', '۱۴۰۵/۰۸/۱۳', '۴,۷۵۰,۰۰۰', '۱۰۰,۰۰۰'],
  ['U-1007', 'الهام موسوی', 'elham@example.com', 'زن', '۱۴۰۵/۰۸/۱۰', '۶,۳۰۰,۰۰۰', '۸۵۰,۰۰۰'],
  ['U-1008', 'کیان نادری', 'kian@example.com', 'مرد', '۱۴۰۵/۰۸/۰۸', '۳,۸۲۰,۰۰۰', '۲۴۰,۰۰۰']
];

export function UsersAdmin({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const users = demoUsers.filter((row) => row.join(' ').toLowerCase().includes(query.toLowerCase()));
  const visibleUsers = users.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <div className="admin-page-heading">
        <div><span className="section-kicker">CUSTOMERS / CRM</span><h1>{fa ? 'مدیریت کاربران' : 'Customer management'}</h1><p>{fa ? 'اطلاعات نمایشی کاربران و سابقه خرید.' : 'Demo customer profiles and purchase history.'}</p></div>
        <div className="metric-inline"><Users size={17}/> {fa ? '۱,۸۴۲ کاربر' : '1,842 customers'}</div>
      </div>
      <div className="admin-card table-card">
        <div className="table-toolbar"><label className="admin-search"><Search size={15}/><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder={fa ? 'جست‌وجوی کاربر' : 'Search customers'}/></label></div>
        <div className="responsive-table admin-users-table"><table className="data-table">
          <thead><tr><th>ID</th><th>{fa ? 'نام' : 'Name'}</th><th>Email</th><th>{fa ? 'جنسیت' : 'Gender'}</th><th>{fa ? 'عضویت' : 'Joined'}</th><th>{fa ? 'مجموع خرید' : 'Lifetime value'}</th><th>{fa ? 'موجودی کیف پول' : 'Wallet balance'}</th></tr></thead>
          <tbody>{visibleUsers.map((user) => <tr key={user[0]}>{user.map((value, index) => <td key={`${user[0]}-${index}`}>{value}</td>)}</tr>)}</tbody>
        </table></div>
        {users.length === 0 && <div className="empty-state"><Search/><p>{fa ? 'کاربری پیدا نشد.' : 'No customers found.'}</p></div>}
        <AdminPagination locale={locale} page={page} pageSize={PAGE_SIZE} totalItems={users.length} onPageChange={setPage}/>
      </div>
    </div>
  );
}

type CatalogRow = {
  id: string;
  name: string;
  description: string;
  count: number;
  nameFa?: string;
  nameEn?: string;
  code?: string;
  type?: ProductCategoryType;
};

function categoryRowsFromRegistry(categories: AdminCategory[], locale: Locale): CatalogRow[] {
  return categories.map((item) => ({
    id: item.id,
    name: locale === 'fa' ? item.nameFa : item.nameEn,
    description: `${item.code} · ${item.type}`,
    count: item.productCount,
    nameFa: item.nameFa,
    nameEn: item.nameEn,
    code: item.code,
    type: item.type,
  }));
}

export function BrandsAdmin({ locale, kind = 'brands' }: { locale: Locale; kind?: 'brands' | 'categories' }) {
  const fa = locale === 'fa';
  const [items, setItems] = useState<CatalogRow[]>(() => kind === 'brands'
    ? mockBrands.map((item) => ({ id: item.id, name: item.name, description: item.description[locale], count: item.productCount }))
    : categoryRowsFromRegistry(DEFAULT_ADMIN_CATEGORIES, locale));
  const [editing, setEditing] = useState<string | null>(null);
  const [brandName, setBrandName] = useState('');
  const [brandDescription, setBrandDescription] = useState('');
  const [categoryNameFa, setCategoryNameFa] = useState('');
  const [categoryNameEn, setCategoryNameEn] = useState('');
  const [categoryCode, setCategoryCode] = useState('');
  const [formError, setFormError] = useState('');
  const [page, setPage] = useState(1);
  const isBrand = kind === 'brands';
  const title = isBrand ? (fa ? 'مدیریت برندها' : 'Brand management') : (fa ? 'مدیریت دسته‌بندی‌ها' : 'Category management');
  const visibleItems = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => {
    if (kind !== 'categories') return;
    const sync = () => setItems(categoryRowsFromRegistry(readAdminCategories(), locale));
    sync();
    window.addEventListener(ADMIN_CATEGORIES_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(ADMIN_CATEGORIES_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [kind, locale]);

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
    if (page > totalPages) setPage(totalPages);
  }, [items.length, page]);

  const openEditor = (item?: CatalogRow) => {
    setEditing(item?.id ?? 'new');
    setBrandName(item?.name ?? '');
    setBrandDescription(item?.description ?? '');
    setCategoryNameFa(item?.nameFa ?? '');
    setCategoryNameEn(item?.nameEn ?? '');
    setCategoryCode(item?.code ?? '');
    setFormError('');
  };

  const saveItem = () => {
    if (isBrand) {
      if (!brandName.trim() || !brandDescription.trim()) {
        setFormError(fa ? 'نام برند و توضیح کوتاه آن را وارد کن.' : 'Enter both the brand name and its short description.');
        return;
      }
      const next = editing === 'new'
        ? [{ id: `brand-${Date.now()}`, name: brandName.trim(), description: brandDescription.trim(), count: 0 }, ...items]
        : items.map((item) => item.id === editing ? { ...item, name: brandName.trim(), description: brandDescription.trim() } : item);
      setItems(next);
      setPage(1);
      setEditing(null);
      return;
    }

    const code = categoryCode.trim().toLowerCase();
    if (!categoryNameFa.trim() || !categoryNameEn.trim()) {
      setFormError(fa ? 'نام دسته‌بندی را به فارسی و انگلیسی وارد کن.' : 'Enter the category name in both Persian and English.');
      return;
    }
    if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(code)) {
      setFormError(fa ? 'کد باید انگلیسی، با حروف کوچک و بدون فاصله باشد؛ مانند contact-lens.' : 'Use a lowercase English category code with hyphens, such as contact-lens.');
      return;
    }
    if (items.some((item) => item.code === code && item.id !== editing)) {
      setFormError(fa ? 'این کد دسته‌بندی قبلاً استفاده شده است.' : 'This category code is already in use.');
      return;
    }
    const next = editing === 'new'
      ? [{ id: `category-${Date.now()}`, name: fa ? categoryNameFa.trim() : categoryNameEn.trim(), description: `${code} · ${inferProductCategoryType(code)}`, count: 0, nameFa: categoryNameFa.trim(), nameEn: categoryNameEn.trim(), code, type: inferProductCategoryType(code) }, ...items]
      : items.map((item) => item.id === editing ? { ...item, name: fa ? categoryNameFa.trim() : categoryNameEn.trim(), description: `${code} · ${inferProductCategoryType(code)}`, nameFa: categoryNameFa.trim(), nameEn: categoryNameEn.trim(), code, type: inferProductCategoryType(code) } : item);
    setItems(next);
    writeAdminCategories(next.map((item) => ({
      id: item.id,
      nameFa: item.nameFa ?? item.name,
      nameEn: item.nameEn ?? item.name,
      code: item.code ?? item.id,
      type: item.type ?? 'eyewear',
      productCount: item.count,
    })));
    setPage(1);
    setEditing(null);
  };

  const removeItem = (id: string) => {
    const next = items.filter((item) => item.id !== id);
    setItems(next);
    if (!isBrand) writeAdminCategories(next.map((item) => ({
      id: item.id,
      nameFa: item.nameFa ?? item.name,
      nameEn: item.nameEn ?? item.name,
      code: item.code ?? item.id,
      type: item.type ?? 'eyewear',
      productCount: item.count,
    })));
  };

  return (
    <div>
      <div className="admin-page-heading">
        <div><span className="section-kicker">CATALOG / {kind.toUpperCase()}</span><h1>{title}</h1><p>{fa ? 'مدیریت نام‌ها، توضیحات و ساختار کاتالوگ.' : 'Manage catalog names, descriptions and structure.'}</p></div>
        <button className="button button-dark" onClick={() => openEditor()}><Plus size={16}/>{fa ? (isBrand ? 'افزودن برند' : 'افزودن دسته‌بندی') : (isBrand ? 'Add brand' : 'Add category')}</button>
      </div>
      <div className="admin-card resource-list">
        {visibleItems.map((item) => (
          <div className="resource-row" key={item.id}>
            <div className="resource-index">{isBrand ? <Tag size={18}/> : <Shapes size={18}/>}</div>
            <div className="resource-copy"><strong>{item.name}</strong><p>{item.description}</p><small>{isBrand ? `${item.count} ${fa ? 'محصول' : 'products'}` : `${fa ? 'کد دسته‌بندی' : 'Category code'}: ${item.code} · ${item.count} ${fa ? 'محصول' : 'products'}`}</small></div>
            <div className="row-actions"><button onClick={() => openEditor(item)} aria-label={fa ? `ویرایش ${item.name}` : `Edit ${item.name}`}><Pencil size={15}/></button><button onClick={() => removeItem(item.id)} aria-label={fa ? `حذف ${item.name}` : `Delete ${item.name}`}><Trash2 size={15}/></button></div>
          </div>
        ))}
        {items.length === 0 && <div className="empty-state"><Shapes/><p>{fa ? 'موردی برای نمایش وجود ندارد.' : 'No items to display.'}</p></div>}
        <AdminPagination locale={locale} page={page} pageSize={PAGE_SIZE} totalItems={items.length} onPageChange={setPage}/>
      </div>
      {editing && <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditing(null); }}>
        <section className="admin-form-dialog catalog-editor-dialog" role="dialog" aria-modal="true" aria-label={fa ? (isBrand ? 'ویرایش برند' : 'ویرایش دسته‌بندی') : (isBrand ? 'Edit brand' : 'Edit category')}>
          <header><div><span className="section-kicker">NOORÉVA / CATALOG</span><h2>{editing === 'new' ? (fa ? 'افزودن مورد جدید' : 'Add new item') : (fa ? 'ویرایش مورد' : 'Edit item')}</h2></div><button className="icon-button" onClick={() => setEditing(null)} aria-label={fa ? 'بستن' : 'Close'}><X size={17}/></button></header>
          <div className="form-grid">
            {isBrand ? <>
              <label className="span-2">{fa ? 'نام برند' : 'Brand name'}<input value={brandName} onChange={(event) => setBrandName(event.target.value)} placeholder="Ray-Ban"/></label>
              <label className="span-2">{fa ? 'توضیح کوتاه برند' : 'Short brand description'}<textarea rows={3} value={brandDescription} onChange={(event) => setBrandDescription(event.target.value)} placeholder={fa ? 'معرفی کوتاه برند...' : 'A short brand introduction...'}/></label>
            </> : <>
              <label className="span-2">نام دسته‌بندی (فارسی)<input required value={categoryNameFa} onChange={(event) => setCategoryNameFa(event.target.value)} placeholder="عینک آفتابی"/></label>
              <label className="span-2">Category name (English)<input required dir="ltr" value={categoryNameEn} onChange={(event) => setCategoryNameEn(event.target.value)} placeholder="Sunglasses"/></label>
              <label className="span-2">{fa ? 'کد انگلیسی دسته‌بندی' : 'English category code'}<input required dir="ltr" value={categoryCode} onChange={(event) => setCategoryCode(event.target.value.toLowerCase().replace(/\s+/g, '-'))} placeholder="sunglasses"/><small className="muted">{fa ? 'فقط حروف کوچک انگلیسی، عدد و خط تیره؛ این مقدار در فیلد category محصول ذخیره می‌شود.' : 'Lowercase English letters, numbers and hyphens only. This value is stored in each product’s category field.'}</small></label>
            </>}
          </div>
          {formError && <p className="error-note" role="alert">{formError}</p>}
          <div className="dialog-actions"><button className="button button-outline" onClick={() => setEditing(null)}>{fa ? 'انصراف' : 'Cancel'}</button><button className="button button-dark" onClick={saveItem}><Save size={15}/>{fa ? 'ذخیره' : 'Save'}</button></div>
          <small className="muted">{fa ? 'اطلاعات در حافظهٔ نمایشی مرورگر ذخیره می‌شود و هنوز به سرور متصل نیست.' : 'This demo stores the category registry in browser storage; it is not connected to a server.'}</small>
        </section>
      </div>}
    </div>
  );
}

type ReviewRow = { id: string; user: string; product: string; rating: number; text: string; approved: boolean };
const initialReviews: ReviewRow[] = [
  { id: 'R-101', user: 'آرزو محمدی', product: 'عینک آفتابی نوآر کلاسیک', rating: 5, text: 'کیفیت و ظرافت فریم عالی بود.', approved: true },
  { id: 'R-102', user: 'محمد رضایی', product: 'فریم آتلیه', rating: 4, text: 'سبک و راحت است.', approved: false },
  { id: 'R-103', user: 'سارا کریمی', product: 'سولستیس', rating: 5, text: 'رنگ لنز بسیار زیباست.', approved: false },
  { id: 'R-104', user: 'نیلوفر حسینی', product: 'فریم لیرا', rating: 5, text: 'بسته‌بندی و کیفیت ساخت فوق‌العاده بود.', approved: true },
  { id: 'R-105', user: 'پارسا احمدی', product: 'عینک آفتابی نوآر', rating: 4, text: 'فریم سبک است و خوب روی صورت می‌نشیند.', approved: true },
  { id: 'R-106', user: 'الهام موسوی', product: 'فریم آتلیه', rating: 5, text: 'دقیقاً مطابق تصاویر و توضیحات بود.', approved: false },
  { id: 'R-107', user: 'کیان نادری', product: 'سولستیس', rating: 4, text: 'رنگ و پرداخت فریم را دوست داشتم.', approved: false }
];

export function ReviewsAdmin({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const [reviews, setReviews] = useState(initialReviews);
  const [page, setPage] = useState(1);
  const visibleReviews = reviews.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(reviews.length / PAGE_SIZE));
    if (page > totalPages) setPage(totalPages);
  }, [reviews.length, page]);

  return (
    <div>
      <div className="admin-page-heading"><div><span className="section-kicker">CUSTOMER VOICE</span><h1>{fa ? 'نظرات مشتریان' : 'Customer reviews'}</h1><p>{fa ? 'بررسی، تأیید و مدیریت نظرات و تصاویر ارسالی.' : 'Review, approve and manage customer feedback.'}</p></div><div className="metric-inline"><MessageSquare size={17}/> {fa ? '۳۶ نظر' : '36 reviews'}</div></div>
      <div className="admin-card resource-list">
        {visibleReviews.map((review) => (
          <div className="resource-row review-row" key={review.id}>
            <div className="review-rating">★ {review.rating}.0</div>
            <div className="resource-copy"><strong>{review.user} · {review.product}</strong><p>{review.text}</p><small>{review.id}</small></div>
            <span className={`status-pill ${review.approved ? 'status-approved' : 'status-pending'}`}>{review.approved ? (fa ? 'تأییدشده' : 'Approved') : (fa ? 'در انتظار' : 'Pending')}</span>
            <div className="row-actions"><button onClick={() => setReviews((current) => current.map((item) => item.id === review.id ? { ...item, approved: !item.approved } : item))} title={fa ? 'تغییر وضعیت تأیید' : 'Toggle approval'} aria-label={fa ? 'تغییر وضعیت تأیید' : 'Toggle approval'}>{review.approved ? <X size={15}/> : <Check size={15}/>}</button><button onClick={() => setReviews((current) => current.filter((item) => item.id !== review.id))} aria-label={fa ? 'حذف نظر' : 'Delete review'}><Trash2 size={15}/></button></div>
          </div>
        ))}
        {reviews.length === 0 && <div className="empty-state"><MessageSquare/><p>{fa ? 'نظری برای نمایش وجود ندارد.' : 'No reviews to display.'}</p></div>}
        <AdminPagination locale={locale} page={page} pageSize={PAGE_SIZE} totalItems={reviews.length} onPageChange={setPage}/>
      </div>
    </div>
  );
}

type DiscountRow = { id: string; code: string; kind: string; value: string; uses: number; status: boolean };
const initialDiscounts: DiscountRow[] = [
  { id: '1', code: 'NOOREVA10', kind: 'درصدی', value: '۱۰٪', uses: 42, status: true },
  { id: '2', code: 'WELCOME500', kind: 'مبلغ ثابت', value: '۵۰۰,۰۰۰ تومان', uses: 18, status: true },
  { id: '3', code: 'WINTER15', kind: 'درصدی', value: '۱۵٪', uses: 7, status: false },
  { id: '4', code: 'FRAME20', kind: 'درصدی', value: '۲۰٪', uses: 12, status: true },
  { id: '5', code: 'LENS300', kind: 'مبلغ ثابت', value: '۳۰۰,۰۰۰ تومان', uses: 5, status: false },
  { id: '6', code: 'WELCOME15', kind: 'درصدی', value: '۱۵٪', uses: 21, status: true }
];

export function DiscountsAdmin({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const [codes, setCodes] = useState(initialDiscounts);
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [value, setValue] = useState('');
  const [discountKind, setDiscountKind] = useState('percentage');
  const visibleCodes = codes.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(codes.length / PAGE_SIZE));
    if (page > totalPages) setPage(totalPages);
  }, [codes.length, page]);
  const activeCount = codes.filter((item) => item.status).length;
  const totalUses = codes.reduce((total, item) => total + item.uses, 0);

  return (
    <div>
      <div className="admin-page-heading"><div><span className="section-kicker">PROMOTIONS / DISCOUNTS</span><h1>{fa ? 'کدهای تخفیف' : 'Discount codes'}</h1><p>{fa ? 'ساخت و مدیریت کمپین‌های تخفیف نمایشی.' : 'Create and manage demo promotional campaigns.'}</p></div><button className="button button-dark" onClick={() => setOpen(true)}><Plus size={16}/>{fa ? 'کد جدید' : 'Create code'}</button></div>
      <div className="metric-grid compact-metrics"><div className="metric-card"><span>{fa ? 'کدهای فعال' : 'Active codes'}</span><strong>{activeCount.toLocaleString(fa ? 'fa-IR' : 'en-US')}</strong></div><div className="metric-card"><span>{fa ? 'مجموع استفاده' : 'Total uses'}</span><strong>{totalUses.toLocaleString(fa ? 'fa-IR' : 'en-US')}</strong></div><div className="metric-card"><span>{fa ? 'تخفیف نمایشی' : 'Demo discount value'}</span><strong>۱۲.۸M</strong></div></div>
      <div className="admin-card table-card"><div className="responsive-table"><table className="data-table">
        <thead><tr><th>Code</th><th>{fa ? 'نوع' : 'Type'}</th><th>{fa ? 'مقدار' : 'Value'}</th><th>{fa ? 'استفاده' : 'Uses'}</th><th>{fa ? 'وضعیت' : 'Status'}</th><th>{fa ? 'عملیات' : 'Actions'}</th></tr></thead>
        <tbody>{visibleCodes.map((item) => <tr key={item.id}><td><strong className="code-pill">{item.code}</strong></td><td>{item.kind}</td><td>{item.value}</td><td>{item.uses}</td><td><span className={`status-pill ${item.status ? 'status-approved' : 'status-pending'}`}>{item.status ? (fa ? 'فعال' : 'Active') : (fa ? 'غیرفعال' : 'Inactive')}</span></td><td><div className="row-actions"><button onClick={() => setCodes((current) => current.map((row) => row.id === item.id ? { ...row, status: !row.status } : row))} aria-label={fa ? 'تغییر وضعیت کد' : 'Toggle discount status'}>{item.status ? <X size={15}/> : <Check size={15}/>}</button><button onClick={() => setCodes((current) => current.filter((row) => row.id !== item.id))} aria-label={fa ? 'حذف کد' : 'Delete discount'}><Trash2 size={15}/></button></div></td></tr>)}</tbody>
      </table></div>
      <AdminPagination locale={locale} page={page} pageSize={PAGE_SIZE} totalItems={codes.length} onPageChange={setPage}/>
      </div>
      {open && <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}><section className="admin-form-dialog" role="dialog" aria-modal="true" aria-label={fa ? 'ایجاد کد تخفیف' : 'Create discount code'}>
        <h2>{fa ? 'ایجاد کد تخفیف' : 'Create discount code'}</h2>
        <label>Code<input value={code} onChange={(event) => setCode(event.target.value.toUpperCase())} placeholder="NOOREVA10"/></label>
        <div className="editor-select-field"><span>{fa ? 'نوع تخفیف' : 'Discount type'}</span><CustomSelect ariaLabel={fa ? 'نوع تخفیف' : 'Discount type'} value={discountKind} onChange={setDiscountKind} options={[{ value: 'percentage', label: fa ? 'درصدی' : 'Percentage' }, { value: 'fixed', label: fa ? 'مبلغ ثابت' : 'Fixed amount' }]}/></div>
        <label>{fa ? 'مقدار' : 'Value'}<input value={value} onChange={(event) => setValue(event.target.value)} placeholder="10"/></label>
        <label>{fa ? 'تاریخ پایان' : 'Expiry date'}<input type="date"/></label>
        <div className="dialog-actions"><button className="button button-outline" onClick={() => setOpen(false)}>{fa ? 'انصراف' : 'Cancel'}</button><button className="button button-dark" onClick={() => { if (code.trim() && value.trim()) { setCodes((current) => [{ id: Date.now().toString(), code: code.trim(), kind: discountKind === 'percentage' ? (fa ? 'درصدی' : 'Percentage') : (fa ? 'مبلغ ثابت' : 'Fixed amount'), value: discountKind === 'percentage' ? `${value}%` : value, uses: 0, status: true }, ...current]); setPage(1); } setOpen(false); }}><Save size={15}/>{fa ? 'ذخیره' : 'Save'}</button></div>
        <small className="muted">{fa ? 'قواعد استفاده، سقف، محدودیت مشتری و محصولات مشمول در رابط کامل قابل تعریف هستند؛ منطق واقعی فعال نیست.' : 'Usage rules, caps, customer limits and eligible products are UI-only in this frontend demo.'}</small>
      </section></div>}
    </div>
  );
}

type AdminRecord = { id: string; name: string; email: string; role: 'owner' | 'store' | 'content'; status: 'active' | 'revoked' };
const ADMIN_STORAGE_KEY = 'noreva.admins.demo.v1';
const defaultAdmins: AdminRecord[] = [
  { id: 'ADM-001', name: 'مدیر اصلی نوروا', email: 'owner@noreva.example', role: 'owner', status: 'active' },
  { id: 'ADM-002', name: 'مدیر فروشگاه', email: 'store@noreva.example', role: 'store', status: 'active' },
  { id: 'ADM-003', name: 'مدیر محتوا', email: 'editor@noreva.example', role: 'content', status: 'active' },
  { id: 'ADM-004', name: 'مدیر عملیات', email: 'ops@noreva.example', role: 'store', status: 'active' },
  { id: 'ADM-005', name: 'مدیر پشتیبانی', email: 'support@noreva.example', role: 'content', status: 'active' }
];

export function AdminsAdmin({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const [admins, setAdmins] = useState<AdminRecord[]>(defaultAdmins);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [revokeId, setRevokeId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'store' | 'content'>('store');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(ADMIN_STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.every((entry) => entry && typeof entry.id === 'string' && typeof entry.name === 'string' && typeof entry.email === 'string')) {
          setAdmins(parsed as AdminRecord[]);
        }
      }
    } catch {
      // Keep the safe in-memory demo list when browser storage is unavailable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { window.localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(admins)); } catch { /* Storage is optional in this frontend demo. */ }
  }, [admins, ready]);

  const filtered = admins.filter((admin) => `${admin.name} ${admin.email} ${admin.id}`.toLowerCase().includes(query.toLowerCase()));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const activeCount = admins.filter((admin) => admin.status === 'active').length;
  const addAdmin = () => {
    if (!name.trim() || !email.trim()) {
      setError(fa ? 'نام و ایمیل را وارد کن.' : 'Enter a name and email address.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError(fa ? 'آدرس ایمیل معتبر نیست.' : 'Enter a valid email address.');
      return;
    }
    if (admins.some((admin) => admin.email.toLowerCase() === email.trim().toLowerCase())) {
      setError(fa ? 'این ایمیل قبلاً در فهرست ادمین‌ها وجود دارد.' : 'This email is already in the admin list.');
      return;
    }
    setAdmins((current) => [{ id: `ADM-${Date.now()}`, name: name.trim(), email: email.trim().toLowerCase(), role, status: 'active' }, ...current]);
    setPage(1);
    setName(''); setEmail(''); setRole('store'); setError(''); setFormOpen(false);
  };
  const targetAdmin = admins.find((admin) => admin.id === revokeId);
  const confirmRevoke = () => {
    if (!targetAdmin || targetAdmin.role === 'owner' || activeCount <= 1) return;
    setAdmins((current) => current.map((admin) => admin.id === targetAdmin.id ? { ...admin, status: 'revoked' } : admin));
    setRevokeId(null);
  };
  const roleLabel = (value: AdminRecord['role']) => value === 'owner' ? (fa ? 'مالک اصلی' : 'Owner') : value === 'store' ? (fa ? 'مدیر فروشگاه' : 'Store manager') : (fa ? 'مدیر محتوا' : 'Content manager');

  return (
    <div>
      <div className="admin-page-heading"><div><span className="section-kicker">ACCESS / ADMINISTRATORS</span><h1>{fa ? 'مدیریت ادمین‌ها' : 'Administrator management'}</h1><p>{fa ? 'مدیریت اعضای دارای دسترسی مدیریتی و نقش‌های نمایشی آن‌ها.' : 'Manage administrator accounts and their demo access roles.'}</p></div><button className="button button-dark" onClick={() => { setFormOpen(true); setError(''); }}><UserRoundPlus size={16}/>{fa ? 'افزودن ادمین' : 'Add administrator'}</button></div>
      <div className="metric-grid compact-metrics admin-access-metrics"><div className="metric-card"><span>{fa ? 'ادمین‌های فعال' : 'Active administrators'}</span><strong>{activeCount.toLocaleString(fa ? 'fa-IR' : 'en-US')}</strong></div><div className="metric-card"><span>{fa ? 'دسترسی لغوشده' : 'Revoked access'}</span><strong>{(admins.length - activeCount).toLocaleString(fa ? 'fa-IR' : 'en-US')}</strong></div><div className="metric-card"><span>{fa ? 'مالک اصلی' : 'Primary owner'}</span><strong>{fa ? '۱ حساب محافظت‌شده' : '1 protected account'}</strong></div></div>
      <div className="admin-demo-banner admin-access-note"><span><LockKeyhole size={15}/>{fa ? 'حالت نمایشی مدیریت دسترسی' : 'Demo access management'}</span><p>{fa ? 'این تغییرات فقط در مرورگر فعلی ذخیره می‌شوند. برای اعمال واقعی نقش‌ها و مجوزها، اتصال به Backend و کنترل دسترسی سمت سرور لازم است.' : 'Changes are stored only in this browser. Real role enforcement requires a backend and server-side authorization.'}</p></div>
      <div className="admin-card table-card admin-access-table">
        <div className="table-toolbar"><label className="admin-search"><Search size={15}/><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder={fa ? 'جست‌وجوی نام، ایمیل یا شناسه ادمین' : 'Search name, email or admin ID'}/></label><span className="muted small">{filtered.length.toLocaleString(fa ? 'fa-IR' : 'en-US')} {fa ? 'حساب' : 'accounts'}</span></div>
        <div className="responsive-table"><table className="data-table"><thead><tr><th>{fa ? 'ادمین' : 'Administrator'}</th><th>Email</th><th>{fa ? 'نقش' : 'Role'}</th><th>{fa ? 'وضعیت دسترسی' : 'Access status'}</th><th>{fa ? 'عملیات' : 'Actions'}</th></tr></thead><tbody>
          {visible.map((admin) => <tr key={admin.id}><td><div className="admin-person-cell"><span className="admin-person-avatar">{admin.name.slice(0, 1)}</span><div><strong>{admin.name}</strong><small>{admin.id}</small></div></div></td><td dir="ltr">{admin.email}</td><td>{roleLabel(admin.role)}</td><td><span className={`status-pill ${admin.status === 'active' ? 'status-approved' : 'status-pending'}`}>{admin.status === 'active' ? (fa ? 'فعال' : 'Active') : (fa ? 'لغوشده' : 'Revoked')}</span></td><td><div className="row-actions">{admin.role === 'owner' ? <span className="protected-admin-label"><ShieldCheck size={15}/>{fa ? 'محافظت‌شده' : 'Protected'}</span> : admin.status === 'active' ? <button onClick={() => setRevokeId(admin.id)} title={fa ? 'لغو دسترسی ادمین' : 'Revoke admin access'} aria-label={fa ? `لغو دسترسی ${admin.name}` : `Revoke ${admin.name}`}><ShieldOff size={15}/></button> : <button onClick={() => setAdmins((current) => current.map((item) => item.id === admin.id ? { ...item, status: 'active' } : item))} title={fa ? 'بازگردانی دسترسی' : 'Restore access'} aria-label={fa ? `بازگردانی دسترسی ${admin.name}` : `Restore ${admin.name}`}><RotateCcw size={15}/></button>}</div></td></tr>)}
        </tbody></table></div>
        {filtered.length === 0 && <div className="empty-state"><Search/><p>{fa ? 'ادمینی پیدا نشد.' : 'No administrators found.'}</p></div>}
        <AdminPagination locale={locale} page={page} pageSize={PAGE_SIZE} totalItems={filtered.length} onPageChange={setPage}/>
      </div>
      {formOpen && <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setFormOpen(false); }}><section className="admin-form-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-add-title"><header><h2 id="admin-add-title">{fa ? 'افزودن ادمین جدید' : 'Add administrator'}</h2><button className="icon-button" onClick={() => setFormOpen(false)} aria-label={fa ? 'بستن' : 'Close'}><X size={17}/></button></header>
        <label>{fa ? 'نام و نام خانوادگی' : 'Full name'}<input value={name} onChange={(event) => setName(event.target.value)} autoComplete="off"/></label>
        <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} dir="ltr" autoComplete="off"/></label>
        <div className="editor-select-field"><span>{fa ? 'نوع دسترسی' : 'Access role'}</span><CustomSelect ariaLabel={fa ? 'نوع دسترسی' : 'Access role'} value={role} onChange={(value) => setRole(value as 'store' | 'content')} options={[{ value: 'store', label: fa ? 'مدیر فروشگاه' : 'Store manager' }, { value: 'content', label: fa ? 'مدیر محتوا' : 'Content manager' }]}/></div>
        {error && <div className="error-note" role="alert">{error}</div>}
        <div className="dialog-actions"><button className="button button-outline" onClick={() => setFormOpen(false)}>{fa ? 'انصراف' : 'Cancel'}</button><button className="button button-dark" onClick={addAdmin}><UserRoundPlus size={15}/>{fa ? 'افزودن ادمین' : 'Add administrator'}</button></div>
      </section></div>}
      {revokeId && targetAdmin && <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setRevokeId(null); }}><section className="admin-form-dialog confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-revoke-title"><h2 id="admin-revoke-title">{fa ? 'لغو دسترسی ادمین؟' : 'Revoke administrator access?'}</h2><p>{fa ? `دسترسی مدیریتی ${targetAdmin.name} لغو می‌شود. حساب کاربری حذف نمی‌شود.` : `${targetAdmin.name}'s administrator access will be revoked. The user account itself is not deleted.`}</p><div className="dialog-actions"><button className="button button-outline" onClick={() => setRevokeId(null)}>{fa ? 'انصراف' : 'Cancel'}</button><button className="button button-danger" onClick={confirmRevoke} disabled={activeCount <= 1}><ShieldOff size={15}/>{fa ? 'لغو دسترسی' : 'Revoke access'}</button></div></section></div>}
    </div>
  );
}

export function MediaAdmin({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const [files, setFiles] = useState<string[]>(['Front view · Noir Classic', 'Left view · Noir Classic', 'Right view · Noir Classic', 'Brand editorial', 'Campaign still']);
  return <div><div className="admin-page-heading"><div><span className="section-kicker">MEDIA / ASSETS</span><h1>{fa ? 'کتابخانه رسانه' : 'Media library'}</h1><p>{fa ? 'مدیریت تصاویر محصول، تصاویر سه‌زاویه‌ای و محتوای بصری.' : 'Manage product imagery, three-view assets and visual content.'}</p></div><label className="button button-dark upload-button"><UploadCloud size={16}/>{fa ? 'بارگذاری فایل' : 'Upload files'}<input type="file" multiple onChange={(event) => setFiles((current) => [...Array.from(event.target.files ?? []).map((file) => file.name), ...current])}/></label></div><div className="media-demo-note">{fa ? 'فایل‌های انتخاب‌شده فقط در رابط فعلی نمایش داده می‌شوند و روی سرور ذخیره نمی‌شوند.' : 'Selected files are shown in this interface only and are not uploaded to a server.'}</div><div className="media-grid">{files.map((file, index) => <div className="media-item" key={`${file}-${index}`}><div className="media-placeholder"><Images size={26}/></div><strong>{file}</strong><small>PNG / JPG · Demo asset</small><button onClick={() => setFiles((current) => current.filter((_, itemIndex) => itemIndex !== index))} aria-label={fa ? `حذف ${file}` : `Remove ${file}`}><Trash2 size={14}/></button></div>)}</div></div>;
}

export function SettingsAdmin({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const [name, setName] = useState('NOORÉVA');
  const [email, setEmail] = useState('hello@noreva.example');
  const [currency, setCurrency] = useState('IRT');
  const [defaultLocale, setDefaultLocale] = useState('fa');
  const [saved, setSaved] = useState(false);
  return <div><div className="admin-page-heading"><div><span className="section-kicker">STORE / SETTINGS</span><h1>{fa ? 'تنظیمات فروشگاه' : 'Store settings'}</h1><p>{fa ? 'اطلاعات پایه، زبان، واحد پول و تنظیمات نمایشی.' : 'Store identity, locale, currency and display preferences.'}</p></div></div><div className="settings-grid"><section className="admin-card settings-card"><h2><Settings size={18}/>{fa ? 'هویت فروشگاه' : 'Store identity'}</h2><label>{fa ? 'نام فروشگاه' : 'Store name'}<input value={name} onChange={(event) => setName(event.target.value)}/></label><label>Email<input value={email} onChange={(event) => setEmail(event.target.value)}/></label><div className="editor-select-field"><span>{fa ? 'واحد پول' : 'Currency'}</span><CustomSelect ariaLabel={fa ? 'واحد پول' : 'Currency'} value={currency} onChange={setCurrency} options={[{ value: 'IRT', label: 'تومان (IRT)' }, { value: 'IRR', label: 'ریال (IRR)' }]}/></div><div className="editor-select-field"><span>{fa ? 'زبان پیش‌فرض' : 'Default language'}</span><CustomSelect ariaLabel={fa ? 'زبان پیش‌فرض' : 'Default language'} value={defaultLocale} onChange={setDefaultLocale} options={[{ value: 'fa', label: 'فارسی' }, { value: 'en', label: 'English' }]}/></div><button className="button button-dark" onClick={() => setSaved(true)}><Save size={15}/>{fa ? 'ذخیره تنظیمات نمایشی' : 'Save demo settings'}</button>{saved && <span className="success-text">{fa ? 'تغییرات در این نمونه ثبت شدند.' : 'Demo settings saved.'}</span>}</section><section className="admin-card settings-card"><h2>{fa ? 'تنظیمات سئو' : 'SEO defaults'}</h2><label>{fa ? 'عنوان پیش‌فرض سایت' : 'Default site title'}<input defaultValue="NOORÉVA — Luxury Eyewear"/></label><label>{fa ? 'توضیحات پیش‌فرض' : 'Default description'}<textarea rows={4} defaultValue="A boutique beyond eyewear. Discover considered frames, lenses and essentials."/></label><label>{fa ? 'آدرس canonical' : 'Canonical base URL'}<input defaultValue="https://noreva.example"/></label><div className="media-demo-note">{fa ? 'دامنه نمونه noreva.example باید پیش از انتشار با دامنه واقعی جایگزین شود.' : 'Replace the demo noreva.example domain before production.'}</div></section></div></div>;
}
