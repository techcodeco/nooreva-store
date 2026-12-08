'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  AlertTriangle, ArrowRight, ArrowUpRight, CalendarDays, CheckCircle2, Clock3, CreditCard, FileText,
  Mail, MapPin, MessageSquare, Package, Phone, Plus, Save, ShoppingBag, Truck,
  UserRound, Wallet
} from 'lucide-react';
import type { Locale, Order } from '@/types';
import type { AdminOrderDetail, AdminOrderTimelineEntry } from '@/data/mock/admin-orders';
import { formatToman } from '@/lib/format';
import { ADMIN_ORDER_UPDATED_EVENT, readAdminOrderOverrides, writeAdminOrderOverride } from '@/lib/admin-orders';
import { CustomSelect } from '@/components/ui/custom-select';

const ORDER_STATUSES: Order['status'][] = [
  'در انتظار پرداخت', 'در حال پردازش', 'ارسال شده', 'تکمیل شده', 'لغو شده', 'مرجوع شده'
];
const ORDER_STATUS_EN = ['Awaiting payment', 'Processing', 'Shipped', 'Completed', 'Cancelled', 'Returned'];

function localizedStatus(status: Order['status'], locale: Locale) {
  if (locale === 'fa') return status;
  return ORDER_STATUS_EN[ORDER_STATUSES.indexOf(status)] ?? status;
}

function dateLabel(value: string, locale: Locale) {
  if (!value.includes('T')) return value;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(locale === 'fa' ? 'fa-IR' : 'en-US', {
    dateStyle: 'medium', timeStyle: 'short'
  }).format(date);
}

function contactPhoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export function OrderDetailsAdmin({ order, locale }: { order: AdminOrderDetail; locale: Locale }) {
  const fa = locale === 'fa';
  const baseStatus = order.timeline[order.timeline.length - 1]?.status ?? 'در انتظار پرداخت';
  const [status, setStatus] = useState<Order['status']>(baseStatus);
  const [draftStatus, setDraftStatus] = useState<Order['status']>(baseStatus);
  const [showSaveConfirmation, setShowSaveConfirmation] = useState(false);
  const [timeline, setTimeline] = useState<AdminOrderTimelineEntry[]>(order.timeline);
  const [notes, setNotes] = useState<Array<{ id: string; text: string; date: string }>>([]);
  const [noteDraft, setNoteDraft] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => {
      const override = readAdminOrderOverrides()[order.id];
      if (!override) return;
      if (override.status) { setStatus(override.status); setDraftStatus(override.status); }
      if (override.timeline) setTimeline(override.timeline);
      if (override.notes) setNotes(override.notes);
    };
    sync();
    window.addEventListener(ADMIN_ORDER_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(ADMIN_ORDER_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [order.id]);

  const totalQuantity = useMemo(() => order.items.reduce((sum, item) => sum + item.quantity, 0), [order.items]);

  const updateStatus = (nextStatus: string) => {
    setDraftStatus(nextStatus as Order['status']);
    setSaved(false);
    setShowSaveConfirmation(false);
  };

  const commitStatus = (nextStatus: Order['status']) => {
    if (nextStatus === status) return;
    const now = new Date().toISOString();
    const event: AdminOrderTimelineEntry = {
      id: `${order.id}-admin-${Date.now()}`,
      status: nextStatus,
      date: now,
      description: {
        fa: nextStatus === 'لغو شده'
          ? 'سفارش توسط مدیریت لغو شد؛ این سفارش در حساب خریدار با وضعیت لغوشده باقی می‌ماند.'
          : `وضعیت سفارش توسط مدیریت به «${nextStatus}» تغییر کرد.`,
        en: nextStatus === 'لغو شده'
          ? 'The order was cancelled by an administrator and remains visible in the customer account as cancelled.'
          : `Order status was updated by an administrator to “${localizedStatus(nextStatus, 'en')}”.`
      }
    };
    const nextTimeline = [...timeline, event];
    setStatus(nextStatus);
    setDraftStatus(nextStatus);
    setTimeline(nextTimeline);
    writeAdminOrderOverride(order.id, { status: nextStatus, timeline: nextTimeline });
    setSaved(true);
    setShowSaveConfirmation(false);
  };

  const saveStatusDraft = () => {
    if (draftStatus === status) return;
    setShowSaveConfirmation(true);
  };

  const addNote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = noteDraft.trim();
    if (!text) return;
    const nextNotes = [...notes, { id: `${order.id}-note-${Date.now()}`, text, date: new Date().toISOString() }];
    setNotes(nextNotes);
    setNoteDraft('');
    writeAdminOrderOverride(order.id, { notes: nextNotes });
  };

  return (
    <div className="admin-order-detail">
      <div className="admin-order-detail-heading">
        <div className="admin-order-heading-copy">
          <Link href={`/${locale}/admin/orders`} className="admin-order-back"><ArrowRight size={16}/>{fa ? 'بازگشت به سفارش‌ها' : 'Back to orders'}</Link>
          <span className="section-kicker">COMMERCE / ORDER DETAILS</span>
          <h1>{fa ? 'مدیریت سفارش' : 'Order management'} <b dir="ltr">{order.id}</b></h1>
          <p>{fa ? 'اطلاعات کامل خریدار، گیرنده، ارسال، پرداخت و اقلام سفارش.' : 'Full buyer, recipient, shipping, payment and line-item information.'}</p>
        </div>
        <div className="admin-order-status-control">
          <span className="admin-order-status-caption">{fa ? 'وضعیت ثبت‌شده' : 'Saved status'}</span>
          <strong className="admin-order-status-current">{localizedStatus(status, locale)}</strong>
          <span className="admin-order-status-caption">{fa ? (draftStatus === status ? 'وضعیت جدید را انتخاب کن' : 'وضعیت جدید · ذخیره‌نشده') : (draftStatus === status ? 'Choose a new status' : 'New status · Not saved')}</span>
          <div className="admin-order-select-row">
            <CustomSelect
              ariaLabel={fa ? 'انتخاب وضعیت جدید سفارش' : 'Choose a new order status'}
              value={draftStatus}
              onChange={updateStatus}
              options={ORDER_STATUSES.map((value, index) => ({ value, label: fa ? value : ORDER_STATUS_EN[index] }))}
            />
            <div className="admin-order-status-actions">
              <button type="button" className="button button-dark" onClick={saveStatusDraft} disabled={draftStatus === status}><Save size={14}/>{fa ? 'ذخیره تغییرات' : 'Save changes'}</button>
              {draftStatus !== status && <button type="button" className="button button-outline" onClick={() => { setDraftStatus(status); setShowSaveConfirmation(false); setSaved(false); }}>{fa ? 'لغو تغییر' : 'Discard'}</button>}
            </div>
          </div>
          {saved && <span className="admin-order-saved"><CheckCircle2 size={13}/>{fa ? 'تغییرات ذخیره شد' : 'Changes saved'}</span>}
        </div>
      </div>
      {showSaveConfirmation && <div className={`admin-order-save-confirm${draftStatus === 'لغو شده' ? ' is-danger' : ''}`} role="alertdialog" aria-modal="false" aria-labelledby="admin-order-save-confirm-title">
        <span className="admin-order-cancel-icon"><AlertTriangle size={18}/></span>
        <div className="admin-order-cancel-copy"><strong id="admin-order-save-confirm-title">{draftStatus === 'لغو شده' ? (fa ? 'لغو این سفارش را تأیید می‌کنی؟' : 'Confirm order cancellation?') : (fa ? 'ثبت وضعیت جدید سفارش؟' : 'Confirm this order status update?')}</strong><p>{draftStatus === 'لغو شده' ? (fa ? 'پس از تأیید، سفارش حذف نمی‌شود و در حساب خریدار با وضعیت لغوشده باقی می‌ماند.' : 'The order will not be deleted and remains visible in the customer account as cancelled.') : (fa ? `وضعیت سفارش به «${localizedStatus(draftStatus, locale)}» تغییر می‌کند. این تغییر در تاریخچه سفارش ثبت می‌شود.` : `The order status will change to “${localizedStatus(draftStatus, locale)}” and this update will be added to its timeline.`)}</p></div>
        <div className="admin-order-cancel-actions"><button type="button" className={draftStatus === 'لغو شده' ? 'button button-danger' : 'button button-dark'} onClick={() => commitStatus(draftStatus)}>{fa ? 'بله، تأیید و ذخیره کن' : 'Confirm and save'}</button><button type="button" className="button button-outline" onClick={() => setShowSaveConfirmation(false)}>{fa ? 'بازگشت' : 'Go back'}</button></div>
      </div>}

      <section className="admin-order-summary-grid" aria-label={fa ? 'خلاصه سفارش' : 'Order summary'}>
        <article className="admin-order-summary-card"><span><CalendarDays size={16}/>{fa ? 'تاریخ و ساعت ثبت سفارش' : 'Order date & time'}</span><strong>{order.placedAt}</strong><small>{fa ? 'آخرین بروزرسانی' : 'Last updated'} · {order.updatedAt}</small></article>
        <article className="admin-order-summary-card"><span><ShoppingBag size={16}/>{fa ? 'اقلام سفارش' : 'Order items'}</span><strong>{totalQuantity.toLocaleString(fa ? 'fa-IR' : 'en-US')} {fa ? 'عدد' : 'items'}</strong><small>{order.items.length.toLocaleString(fa ? 'fa-IR' : 'en-US')} {fa ? 'ردیف محصول' : 'product lines'}</small></article>
        <article className="admin-order-summary-card is-total"><span><Wallet size={16}/>{fa ? 'مبلغ نهایی' : 'Order total'}</span><strong>{formatToman(order.total, locale)}</strong><small>{fa ? 'پس از تخفیف و هزینه ارسال' : 'After discount and shipping'}</small></article>
      </section>

      <div className="admin-order-contact-grid">
        <section className="admin-card admin-order-info-card">
          <div className="admin-order-card-heading"><span className="admin-order-card-icon"><UserRound size={17}/></span><div><h2>{fa ? 'اطلاعات خریدار' : 'Buyer information'}</h2><p>{fa ? 'حسابی که سفارش را ثبت کرده است.' : 'Account that placed this order.'}</p></div></div>
          <strong className="admin-order-person-name">{order.buyer.name}</strong>
          <a className="admin-order-contact-line" href={contactPhoneHref(order.buyer.phone)}><Phone size={15}/><span dir="ltr">{order.buyer.phone}</span></a>
          <a className="admin-order-contact-line" href={`mailto:${order.buyer.email}`}><Mail size={15}/><span dir="ltr">{order.buyer.email}</span></a>
        </section>

        <section className="admin-card admin-order-info-card">
          <div className="admin-order-card-heading"><span className="admin-order-card-icon"><Package size={17}/></span><div><h2>{fa ? 'اطلاعات گیرنده' : 'Recipient information'}</h2><p>{fa ? 'شخصی که بسته باید به او تحویل شود.' : 'Person who should receive the parcel.'}</p></div></div>
          <strong className="admin-order-person-name">{order.recipient.name}</strong>
          <a className="admin-order-contact-line" href={contactPhoneHref(order.recipient.phone)}><Phone size={15}/><span dir="ltr">{order.recipient.phone}</span></a>
          {order.recipient.email ? <a className="admin-order-contact-line" href={`mailto:${order.recipient.email}`}><Mail size={15}/><span dir="ltr">{order.recipient.email}</span></a> : <span className="admin-order-muted-line">{fa ? 'ایمیل جداگانه ثبت نشده است.' : 'No separate recipient email.'}</span>}
        </section>
      </div>

      <section className="admin-card admin-order-shipping-card">
        <div className="admin-order-card-heading"><span className="admin-order-card-icon"><MapPin size={17}/></span><div><h2>{fa ? 'نشانی و اطلاعات ارسال' : 'Shipping address & delivery'}</h2><p>{fa ? 'مقصد دقیق سفارش و اطلاعات تحویل.' : 'Delivery destination and fulfilment details.'}</p></div></div>
        <div className="admin-order-address-grid">
          <div className="admin-order-address-main"><span>{fa ? 'نشانی گیرنده' : 'Recipient address'}</span><strong>{order.recipient.name}</strong><p>{[order.shipping.province, order.shipping.city, order.shipping.address, order.shipping.unit].filter(Boolean).join('، ')}</p></div>
          <div className="admin-order-address-meta"><div><span>{fa ? 'کد پستی' : 'Postal code'}</span><strong dir="ltr">{order.shipping.postalCode}</strong></div><div><span>{fa ? 'روش ارسال' : 'Shipping method'}</span><strong>{order.shipping.method[locale]}</strong></div>{order.shipping.trackingCode && <div><span>{fa ? 'کد رهگیری' : 'Tracking code'}</span><strong dir="ltr">{order.shipping.trackingCode}</strong></div>}</div>
        </div>
      </section>

      <section className="admin-card admin-order-items-card">
        <div className="admin-order-section-title"><div className="admin-order-card-heading"><span className="admin-order-card-icon"><ShoppingBag size={17}/></span><div><h2>{fa ? 'اقلام سفارش' : 'Ordered items'}</h2><p>{fa ? 'محصولات، تنوع انتخاب‌شده و تعداد هر ردیف.' : 'Products, selected variants and quantities.'}</p></div></div><span className="admin-order-item-count">{totalQuantity.toLocaleString(fa ? 'fa-IR' : 'en-US')} {fa ? 'عدد' : 'items'}</span></div>
        <div className="responsive-table admin-order-lines-table"><table className="data-table"><thead><tr><th>{fa ? 'محصول' : 'Product'}</th><th>SKU</th><th>{fa ? 'دسته' : 'Category'}</th><th>{fa ? 'تنوع' : 'Variant'}</th><th>{fa ? 'تعداد' : 'Qty'}</th><th>{fa ? 'قیمت واحد' : 'Unit price'}</th><th>{fa ? 'جمع' : 'Line total'}</th></tr></thead><tbody>{order.items.map((item) => <tr key={item.id}><td><Link href={`/${locale}/product/${item.productSlug}`} className="admin-order-product-link"><strong>{item.name[locale]}</strong><ArrowUpRight size={13}/></Link></td><td dir="ltr">{item.sku}</td><td>{item.category[locale]}</td><td><div className="admin-order-variant-cell">{item.variantSwatches?.length ? <span className="admin-order-variant-swatches" role="img" aria-label={item.variant[locale]}>{item.variantSwatches.map((color, index) => <i key={`${item.id}-swatch-${index}`} style={{ backgroundColor: color }} />)}</span> : null}<span>{item.variant[locale]}</span></div></td><td>{item.quantity.toLocaleString(fa ? 'fa-IR' : 'en-US')}</td><td>{formatToman(item.unitPrice, locale)}</td><td><strong>{formatToman(item.lineTotal, locale)}</strong></td></tr>)}</tbody></table></div>
      </section>

      <div className="admin-order-bottom-grid">
        <section className="admin-card admin-order-payment-card">
          <div className="admin-order-card-heading"><span className="admin-order-card-icon"><CreditCard size={17}/></span><div><h2>{fa ? 'پرداخت و جمع‌بندی مالی' : 'Payment & totals'}</h2><p>{fa ? 'جزئیات پرداخت و محاسبه مبلغ سفارش.' : 'Payment information and order calculation.'}</p></div></div>
          <div className="admin-order-payment-meta"><span>{fa ? 'روش پرداخت' : 'Payment method'}</span><strong>{order.payment.method[locale]}</strong></div>
          <div className="admin-order-payment-meta"><span>{fa ? 'وضعیت پرداخت' : 'Payment status'}</span><strong>{order.payment.status[locale]}</strong></div>
          <div className="admin-order-payment-meta"><span>{fa ? 'شناسه تراکنش' : 'Transaction reference'}</span><strong dir="ltr">{order.payment.reference}</strong></div>
          <div className="admin-order-total-lines"><div><span>{fa ? 'جمع محصولات' : 'Subtotal'}</span><strong>{formatToman(order.subtotal, locale)}</strong></div><div><span>{fa ? 'تخفیف' : 'Discount'}</span><strong>{order.discount ? `− ${formatToman(order.discount, locale)}` : '—'}</strong></div><div><span>{fa ? 'هزینه ارسال' : 'Shipping'}</span><strong>{order.shippingCost ? formatToman(order.shippingCost, locale) : (fa ? 'رایگان' : 'Free')}</strong></div><div className="admin-order-grand-total"><span>{fa ? 'مبلغ نهایی' : 'Grand total'}</span><strong>{formatToman(order.total, locale)}</strong></div></div>
        </section>

        <section className="admin-card admin-order-timeline-card">
          <div className="admin-order-card-heading"><span className="admin-order-card-icon"><Clock3 size={17}/></span><div><h2>{fa ? 'تاریخچه سفارش' : 'Order timeline'}</h2><p>{fa ? 'مراحل ثبت‌شده برای پیگیری سفارش.' : 'Recorded steps for fulfilment tracking.'}</p></div></div>
          <ol className="admin-order-timeline">{[...timeline].reverse().map((entry, index) => <li key={entry.id} className={index === 0 ? 'is-latest' : ''}><span className="admin-order-timeline-dot">{index === 0 ? <CheckCircle2 size={13}/> : <span/>}</span><div><strong>{localizedStatus(entry.status, locale)}</strong><p>{entry.description[locale]}</p><time>{dateLabel(entry.date, locale)}</time></div></li>)}</ol>
        </section>
      </div>

      <section className="admin-card admin-order-notes-card">
        <div className="admin-order-card-heading"><span className="admin-order-card-icon"><MessageSquare size={17}/></span><div><h2>{fa ? 'یادداشت‌های مدیریت' : 'Internal admin notes'}</h2><p>{fa ? 'یادداشت‌هایی برای پیگیری و هماهنگی داخلی این سفارش.' : 'Internal notes for fulfilment and follow-up.'}</p></div></div>
        <form className="admin-order-note-form" onSubmit={addNote}><textarea value={noteDraft} onChange={(event) => setNoteDraft(event.target.value)} rows={3} placeholder={fa ? 'مثلاً: برای هماهنگی زمان تحویل با گیرنده تماس گرفته شود…' : 'e.g. Contact the recipient to arrange a delivery time…'}/><button type="submit" className="button button-dark" disabled={!noteDraft.trim()}><Plus size={15}/>{fa ? 'ثبت یادداشت' : 'Add note'}</button></form>
        {notes.length > 0 ? <div className="admin-order-notes-list">{[...notes].reverse().map((note) => <article key={note.id}><FileText size={14}/><div><p>{note.text}</p><time>{dateLabel(note.date, locale)}</time></div></article>)}</div> : <p className="admin-order-empty-notes">{fa ? 'هنوز یادداشتی برای این سفارش ثبت نشده است.' : 'No internal notes have been added yet.'}</p>}
      </section>

      <div className="admin-order-detail-footer"><Link href={`/${locale}/admin/orders`} className="button button-outline"><ArrowRight size={15}/>{fa ? 'بازگشت به فهرست سفارش‌ها' : 'Back to orders'}</Link><span><Truck size={14}/>{fa ? 'اطلاعات این صفحه نمونه و نمایشی است.' : 'This order record contains demo data.'}</span></div>
    </div>
  );
}
