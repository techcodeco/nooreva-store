'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { Search, Plus, Pencil, Trash2, Eye, MessageSquare, Package, ExternalLink, Boxes, Save, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { productRemoved, productStatusChanged, variantStockChanged, productSelectors } from '@/store/features/products/productsSlice';
import { formatToman } from '@/lib/format';
import type { Locale, Product } from '@/types';
import { CustomSelect } from '@/components/ui/custom-select';
import { AdminPagination } from '@/components/admin/admin-pagination';

export function ProductsTable({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const dispatch = useAppDispatch();
  const products = useAppSelector(productSelectors.selectAll);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const [confirm, setConfirm] = useState<string | null>(null);
  const [pendingStatusChange, setPendingStatusChange] = useState<{ productId: string; productTitle: string; status: Product['status'] } | null>(null);
  const [stockProduct, setStockProduct] = useState<Product | null>(null);
  const [stockDraft, setStockDraft] = useState<Record<string, number>>({});

  const list = useMemo(() => products.filter((product) =>
    `${product.title[locale]} ${product.brandName}`.toLowerCase().includes(query.toLowerCase()) &&
    (filter === 'all' || product.status === filter)
  ), [products, query, filter, locale]);

  const visibleProducts = list.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    if (page > totalPages) setPage(totalPages);
  }, [list.length, page]);

  const openStockEditor = (product: Product) => {
    setStockProduct(product);
    setStockDraft(Object.fromEntries(product.variants.map((variant) => [variant.id, variant.stock])));
  };

  const statusLabel = (status: Product['status']) => ({
    published: fa ? 'منتشرشده' : 'Published',
    draft: fa ? 'پیش‌نویس' : 'Draft',
    'out-of-stock': fa ? 'ناموجود' : 'Out of stock',
  })[status];

  const savePendingStatus = () => {
    if (!pendingStatusChange) return;
    dispatch(productStatusChanged({ id: pendingStatusChange.productId, status: pendingStatusChange.status }));
    setPendingStatusChange(null);
  };

  const saveStock = () => {
    if (!stockProduct) return;
    stockProduct.variants.forEach((variant) => {
      const stock = Math.max(0, Math.floor(Number(stockDraft[variant.id] ?? variant.stock)));
      dispatch(variantStockChanged({ productId: stockProduct.id, variantId: variant.id, stock }));
    });
    setStockProduct(null);
  };

  return (
    <div className="admin-card table-card">
      <div className="table-toolbar">
        <label className="admin-search"><Search size={15}/><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder={fa ? 'جست‌وجوی محصول یا برند' : 'Search products or brands'}/></label>
        <CustomSelect ariaLabel={fa ? 'وضعیت محصولات' : 'Product status'} value={filter} onChange={(value) => { setFilter(value); setPage(1); }} className="admin-table-select" options={[
          { value: 'all', label: fa ? 'همه وضعیت‌ها' : 'All statuses' },
          { value: 'published', label: fa ? 'منتشرشده' : 'Published' },
          { value: 'draft', label: fa ? 'پیش‌نویس' : 'Draft' },
          { value: 'out-of-stock', label: fa ? 'ناموجود' : 'Out of stock' },
        ]}/>
        <Link href={`/${locale}/admin/products/new`} className="button button-dark"><Plus size={16}/>{fa ? 'افزودن محصول' : 'Add product'}</Link>
      </div>
      <div className="responsive-table">
        <table className="data-table">
          <thead><tr><th>{fa ? 'محصول' : 'Product'}</th><th>{fa ? 'قیمت' : 'Price'}</th><th>{fa ? 'موجودی کل' : 'Total stock'}</th><th>{fa ? 'بازدید' : 'Views'}</th><th>{fa ? 'کامنت' : 'Comments'}</th><th>{fa ? 'وضعیت' : 'Status'}</th><th>{fa ? 'عملیات' : 'Actions'}</th></tr></thead>
          <tbody>
            {visibleProducts.map((product) => {
              const totalStock = product.variants.reduce((total, variant) => total + variant.stock, 0);
              return <tr key={product.id}>
                <td><div className="admin-product-cell"><div className="admin-product-thumb"><Image src={product.images[0]} alt={product.title[locale]} fill sizes="56px"/></div><div><strong>{product.title[locale]}</strong><small>{product.brandName} · {product.variants.length} {fa ? 'تنوع' : 'variants'}</small></div></div></td>
                <td><div className="admin-product-price"><strong>{formatToman(product.price, locale)}</strong>{product.compareAtPrice && product.compareAtPrice > product.price && <s>{formatToman(product.compareAtPrice, locale)}</s>}</div></td>
                <td><button className="stock-manage-button" onClick={() => openStockEditor(product)}><Boxes size={14}/><strong>{totalStock.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')}</strong><small>{fa ? 'مدیریت رنگ‌ها' : 'Manage variants'}</small></button></td>
                <td><span className="table-stat"><Eye size={14}/>{product.views.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')}</span></td>
                <td><span className="table-stat"><MessageSquare size={14}/>{product.comments}</span></td>
                <td><CustomSelect ariaLabel={fa ? `تغییر وضعیت ${product.title.fa}` : `Change ${product.title.en} status`} value={product.status} className={`admin-status-select status-${product.status}`} menuMinWidth={152} onChange={(value) => { const nextStatus = value as Product['status']; if (nextStatus !== product.status) setPendingStatusChange({ productId: product.id, productTitle: product.title[locale], status: nextStatus }); }} options={[{value:'published',label:fa?'منتشرشده':'Published'},{value:'draft',label:fa?'پیش‌نویس':'Draft'},{value:'out-of-stock',label:fa?'ناموجود':'Out of stock'}]}/></td>
                <td><div className="row-actions"><Link href={`/${locale}/admin/products/${product.id}/edit`} aria-label={fa ? 'ویرایش' : 'Edit'}><Pencil size={15}/></Link><button onClick={() => setConfirm(product.id)} aria-label={fa ? 'حذف' : 'Delete'}><Trash2 size={15}/></button><Link href={`/${locale}/product/${product.slug}`} target="_blank" aria-label={fa ? 'مشاهده' : 'View'}><ExternalLink size={15}/></Link></div></td>
              </tr>;
            })}
          </tbody>
        </table>
      </div>
      <AdminPagination locale={locale} page={page} pageSize={pageSize} totalItems={list.length} onPageChange={setPage}/>
      {list.length === 0 && <div className="empty-state"><Package/><p>{fa ? 'محصولی پیدا نشد.' : 'No products found.'}</p></div>}

      {stockProduct && <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setStockProduct(null); }}>
        <section className="admin-form-dialog stock-editor-dialog" role="dialog" aria-modal="true" aria-labelledby="stock-editor-title">
          <header className="dialog-title-row"><div><span className="section-kicker">INVENTORY / VARIANTS</span><h2 id="stock-editor-title">{fa ? 'مدیریت موجودی رنگ‌ها' : 'Variant stock management'}</h2><p>{stockProduct.title[locale]}</p></div><button className="icon-button" onClick={() => setStockProduct(null)} aria-label={fa ? 'بستن' : 'Close'}><X size={18}/></button></header>
          <div className="variant-stock-list">{stockProduct.variants.map((variant) => <label className="variant-stock-row" key={variant.id}><span className="variant-stock-swatch" style={{ background: variant.colorHex }}/><span className="variant-stock-name"><strong>{variant.colorName[locale]}</strong><small>{variant.sku}</small></span><span className="variant-stock-input"><input type="number" min="0" step="1" value={stockDraft[variant.id] ?? variant.stock} onChange={(event) => setStockDraft((current) => ({ ...current, [variant.id]: Number(event.target.value) }))}/><small>{fa ? 'عدد' : 'units'}</small></span></label>)}</div>
          <div className="dialog-actions"><button className="button button-outline" onClick={() => setStockProduct(null)}>{fa ? 'انصراف' : 'Cancel'}</button><button className="button button-dark" onClick={saveStock}><Save size={15}/>{fa ? 'ذخیره موجودی نمایشی' : 'Save demo stock'}</button></div>
          <p className="muted small">{fa ? 'تغییرات فقط در وضعیت نمایشی همین نشست Redux اعمال می‌شوند و در سرور ذخیره نمی‌شوند.' : 'Changes update only the in-memory demo Redux state and are not saved to a server.'}</p>
        </section>
      </div>}

      {pendingStatusChange && <div className="dialog-backdrop" role="presentation"><section className="confirm-dialog product-status-confirm" role="alertdialog" aria-modal="true" aria-labelledby="product-status-confirm-title"><h3 id="product-status-confirm-title">{fa ? 'تأیید تغییر وضعیت محصول' : 'Confirm product status change'}</h3><p>{fa ? `آیا می‌خواهید وضعیت «${pendingStatusChange.productTitle}» را به «${statusLabel(pendingStatusChange.status)}» تغییر دهید؟` : `Change “${pendingStatusChange.productTitle}” to “${statusLabel(pendingStatusChange.status)}”?`}</p><div><button className="button button-outline" onClick={() => setPendingStatusChange(null)}>{fa ? 'انصراف' : 'Cancel'}</button><button className="button button-dark" onClick={savePendingStatus}>{fa ? 'بله، تغییر بده' : 'Confirm change'}</button></div></section></div>}
      {confirm && <div className="dialog-backdrop"><div className="confirm-dialog"><h3>{fa ? 'حذف محصول؟' : 'Delete product?'}</h3><p>{fa ? 'این عملیات فقط در داده نمایشی همین نشست انجام می‌شود.' : 'This only affects demo state in this session.'}</p><div><button className="button button-outline" onClick={() => setConfirm(null)}>{fa ? 'انصراف' : 'Cancel'}</button><button className="button button-danger" onClick={() => { dispatch(productRemoved(confirm)); setConfirm(null); }}>{fa ? 'حذف' : 'Delete'}</button></div></div></div>}
    </div>
  );
}
