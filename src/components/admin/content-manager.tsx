'use client';

import { useEffect, useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Search, X, Save, ToggleRight, FileText, Eye, Globe2 } from 'lucide-react';
import { mockArticles, mockFaqs, mockServices } from '@/data/mock/content';
import { AdminPagination } from '@/components/admin/admin-pagination';

type Kind = 'articles' | 'faqs' | 'services';
type Status = 'published' | 'draft' | 'active' | 'inactive';
type ContentRow = {
  id: string;
  titleFa: string;
  titleEn: string;
  descriptionFa: string;
  descriptionEn: string;
  bodyFa: string;
  bodyEn: string;
  category: string;
  author: string;
  image: string;
  slug: string;
  status: Status;
  meta: string;
  views: number;
};

const EMPTY_ROW: Omit<ContentRow, 'id'> = {
  titleFa: '', titleEn: '', descriptionFa: '', descriptionEn: '', bodyFa: '', bodyEn: '',
  category: '', author: 'NOORÉVA Editorial', image: '', slug: '', status: 'draft', meta: '', views: 0
};

function makeRows(kind: Kind): ContentRow[] {
  if (kind === 'articles') return mockArticles.map((item) => ({
    id: item.id, titleFa: item.title.fa, titleEn: item.title.en,
    descriptionFa: item.excerpt.fa, descriptionEn: item.excerpt.en,
    bodyFa: item.content?.fa ?? '', bodyEn: item.content?.en ?? '',
    category: item.category, author: item.author, image: item.image, slug: item.slug,
    status: item.status, meta: `${item.readTime} دقیقه مطالعه`, views: item.views
  }));
  if (kind === 'faqs') return mockFaqs.map((item) => ({
    ...EMPTY_ROW, id: item.id, titleFa: item.question.fa, titleEn: item.question.en,
    descriptionFa: item.answer.fa, descriptionEn: item.answer.en,
    category: item.category, status: item.published ? 'published' : 'draft', meta: item.category
  }));
  return mockServices.map((item) => ({
    ...EMPTY_ROW, id: item.id, titleFa: item.title.fa, titleEn: item.title.en,
    descriptionFa: item.description.fa, descriptionEn: item.description.en,
    category: item.icon, status: item.active ? 'active' : 'inactive', meta: item.icon
  }));
}

export function ContentManager({ kind, locale }: { kind: Kind; locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';
  const [rows, setRows] = useState<ContentRow[]>(() => makeRows(kind));
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Omit<ContentRow, 'id'>>(EMPTY_ROW);
  const [formOpen, setFormOpen] = useState(false);
  const [activeLanguage, setActiveLanguage] = useState<'fa' | 'en'>('fa');
  const [error, setError] = useState('');

  const config = {
    articles: { title: fa ? 'مقالات و مجله' : 'Articles & journal', description: fa ? 'مقالات، راهنماها و روایت‌های برند را با محتوای دوزبانه مدیریت کن.' : 'Manage editorial stories, guides and bilingual brand content.', create: fa ? 'مقاله جدید' : 'New article', noun: fa ? 'مقاله' : 'article' },
    faqs: { title: fa ? 'سؤالات متداول' : 'Frequently asked questions', description: fa ? 'پرسش‌ها و پاسخ‌های مرکز راهنمای مشتریان را مدیریت کن.' : 'Manage customer care questions and answers.', create: fa ? 'سؤال جدید' : 'New question', noun: fa ? 'سؤال' : 'question' },
    services: { title: fa ? 'خدمات وب‌سایت' : 'Website services', description: fa ? 'خدمات و مزیت‌های فروشگاه را مدیریت کن.' : 'Manage storefront services and experience highlights.', create: fa ? 'خدمت جدید' : 'New service', noun: fa ? 'خدمت' : 'service' }
  }[kind];

  const filtered = useMemo(() => rows.filter((row) =>
    `${row.titleFa} ${row.titleEn} ${row.descriptionFa} ${row.descriptionEn}`.toLowerCase().includes(query.toLowerCase())
  ), [rows, query]);

  const visibleRows = filtered.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (page > totalPages) setPage(totalPages);
  }, [filtered.length, page]);

  const openEditor = (row?: ContentRow) => {
    setEditingId(row?.id ?? null);
    setDraft(row ? { ...row } : { ...EMPTY_ROW, status: kind === 'services' ? 'active' : 'draft' });
    setActiveLanguage('fa');
    setError('');
    setFormOpen(true);
  };

  const updateDraft = <K extends keyof Omit<ContentRow, 'id'>>(key: K, value: Omit<ContentRow, 'id'>[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const save = () => {
    const faComplete = Boolean(draft.titleFa.trim() && draft.descriptionFa.trim());
    const enComplete = Boolean(draft.titleEn.trim() && draft.descriptionEn.trim());
    if (!faComplete && !enComplete) {
      setError(fa ? 'عنوان و توضیحات را حداقل به یکی از زبان‌ها وارد کن.' : 'Complete the title and description in at least one language.');
      return;
    }
    if (kind === 'articles' && !draft.bodyFa.trim() && !draft.bodyEn.trim()) {
      setError(fa ? 'متن اصلی مقاله را حداقل به یکی از زبان‌ها وارد کن.' : 'Add article body content in at least one language.');
      return;
    }
    const saved: ContentRow = { ...draft, id: editingId ?? `${kind}-${Date.now()}`, slug: draft.slug || `${kind}-${Date.now()}` };
    setRows((current) => editingId ? current.map((row) => row.id === editingId ? saved : row) : [saved, ...current]);
    setPage(1);
    setFormOpen(false);
  };

  const toggleStatus = (id: string) => setRows((current) => current.map((row) => {
    if (row.id !== id) return row;
    const active = row.status === 'published' || row.status === 'active';
    const next: Status = kind === 'services' ? (active ? 'inactive' : 'active') : (active ? 'draft' : 'published');
    return { ...row, status: next };
  }));

  const statusLabel = (status: Status) => {
    if (kind === 'services') return status === 'active' ? (fa ? 'فعال' : 'Active') : (fa ? 'غیرفعال' : 'Inactive');
    return status === 'published' ? (fa ? 'منتشرشده' : 'Published') : (fa ? 'پیش‌نویس' : 'Draft');
  };

  const titleField = kind === 'faqs' ? (fa ? 'متن سؤال' : 'Question') : (fa ? 'عنوان' : 'Title');
  const descriptionField = kind === 'faqs' ? (fa ? 'متن پاسخ' : 'Answer') : (fa ? 'خلاصه / توضیحات' : 'Excerpt / description');

  return (
    <div className="admin-content-manager">
      <div className="admin-page-heading">
        <div><span className="section-kicker">CONTENT / {kind.toUpperCase()}</span><h1>{config.title}</h1><p>{config.description}</p></div>
        <button className="button button-dark" onClick={() => openEditor()}><Plus size={16}/>{config.create}</button>
      </div>
      <div className="admin-card table-card">
        <div className="table-toolbar">
          <label className="admin-search"><Search size={15}/><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder={fa ? 'جست‌وجو در محتوا...' : 'Search content...'}/></label>
          <span className="muted small">{rows.length} {fa ? 'مورد' : 'items'}</span>
        </div>
        <div className="resource-list">
          {visibleRows.map((row) => (
            <div className="resource-row" key={row.id}>
              <div className="resource-index">{kind === 'articles' ? <FileText size={17}/> : kind === 'faqs' ? '?' : <Globe2 size={17}/>}</div>
              <div className="resource-copy">
                <strong>{row.titleFa || row.titleEn}</strong>
                <p>{row.descriptionFa || row.descriptionEn}</p>
                <small>{kind === 'articles' ? `${row.views.toLocaleString()} ${fa ? 'بازدید' : 'views'} · ${row.author}` : row.category || row.meta}</small>
              </div>
              <span className="status-pill">{statusLabel(row.status)}</span>
              <div className="row-actions">
                {kind === 'articles' && <span className="table-stat"><Eye size={14}/>{row.views.toLocaleString()}</span>}
                <button onClick={() => openEditor(row)} aria-label={fa ? 'ویرایش' : 'Edit'}><Pencil size={15}/></button>
                <button onClick={() => toggleStatus(row.id)} aria-label={fa ? 'تغییر وضعیت' : 'Toggle status'}><ToggleRight size={16}/></button>
                <button onClick={() => setRows((current) => current.filter((item) => item.id !== row.id))} aria-label={fa ? 'حذف' : 'Delete'}><Trash2 size={15}/></button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <div className="empty-state"><Search/><p>{fa ? 'محتوایی پیدا نشد.' : 'No content found.'}</p></div>}
        </div>
        <AdminPagination locale={locale} page={page} pageSize={pageSize} totalItems={filtered.length} onPageChange={setPage}/>
      </div>

      {formOpen && (
        <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setFormOpen(false); }}>
          <section className="admin-form-dialog content-editor-dialog" role="dialog" aria-modal="true" aria-label={config.noun}>
            <header><div><span className="section-kicker">NOORÉVA / CONTENT STUDIO</span><h2>{editingId ? (fa ? 'ویرایش' : 'Edit') : (fa ? 'افزودن' : 'Create')} {config.noun}</h2></div><button className="icon-button" onClick={() => setFormOpen(false)} aria-label={fa ? 'بستن' : 'Close'}><X size={17}/></button></header>
            <div className="language-tabs"><button className={activeLanguage === 'fa' ? 'active' : ''} onClick={() => setActiveLanguage('fa')}>فارسی {draft.titleFa && draft.descriptionFa ? '✓' : ''}</button><button className={activeLanguage === 'en' ? 'active' : ''} onClick={() => setActiveLanguage('en')}>English {draft.titleEn && draft.descriptionEn ? '✓' : ''}</button></div>
            <div className="form-grid">
              {activeLanguage === 'fa' ? <>
                <label className="span-2">{titleField}<input value={draft.titleFa} onChange={(event) => updateDraft('titleFa', event.target.value)} /></label>
                <label className="span-2">{descriptionField}<textarea rows={3} value={draft.descriptionFa} onChange={(event) => updateDraft('descriptionFa', event.target.value)}/></label>
                {kind === 'articles' && <label className="span-2">متن کامل مقاله<textarea rows={8} value={draft.bodyFa} onChange={(event) => updateDraft('bodyFa', event.target.value)} placeholder="متن مقاله را بنویسید..."/></label>}
              </> : <>
                <label className="span-2">{kind === 'faqs' ? 'Question' : 'Title'}<input value={draft.titleEn} onChange={(event) => updateDraft('titleEn', event.target.value)}/></label>
                <label className="span-2">{kind === 'faqs' ? 'Answer' : 'Excerpt / description'}<textarea rows={3} value={draft.descriptionEn} onChange={(event) => updateDraft('descriptionEn', event.target.value)}/></label>
                {kind === 'articles' && <label className="span-2">Article body<textarea rows={8} value={draft.bodyEn} onChange={(event) => updateDraft('bodyEn', event.target.value)}/></label>}
              </>}
              {kind === 'articles' && <>
                <label>{fa ? 'دسته مقاله' : 'Article category'}<input value={draft.category} onChange={(event) => updateDraft('category', event.target.value)} placeholder="Style guide"/></label>
                <label>{fa ? 'نویسنده' : 'Author'}<input value={draft.author} onChange={(event) => updateDraft('author', event.target.value)}/></label>
                <label className="span-2">{fa ? 'مسیر تصویر محلی' : 'Local image path'}<input value={draft.image} onChange={(event) => updateDraft('image', event.target.value)} placeholder="/images/products/nooreva-studio.webp"/></label>
                <label className="span-2">{fa ? 'نشانی مقاله (Slug)' : 'Article slug'}<input value={draft.slug} onChange={(event) => updateDraft('slug', event.target.value)} placeholder="how-to-choose-frames"/></label>
              </>}
              {kind !== 'articles' && <label className="span-2">{fa ? 'دسته‌بندی' : 'Category'}<input value={draft.category} onChange={(event) => updateDraft('category', event.target.value)} placeholder={kind === 'faqs' ? 'Orders / Products' : 'Customer care'}/></label>}
            </div>
            {kind !== 'services' && <label className="switch-line"><input type="checkbox" checked={draft.status === 'published'} onChange={(event) => updateDraft('status', event.target.checked ? 'published' : 'draft')}/><span className="switch-ui"/><span>{fa ? 'انتشار محتوا' : 'Publish content'}</span></label>}
            {kind === 'services' && <label className="switch-line"><input type="checkbox" checked={draft.status === 'active'} onChange={(event) => updateDraft('status', event.target.checked ? 'active' : 'inactive')}/><span className="switch-ui"/><span>{fa ? 'نمایش خدمت در سایت' : 'Show service on storefront'}</span></label>}
            {error && <div className="error-note">{error}</div>}
            <div className="dialog-actions"><button className="button button-outline" onClick={() => setFormOpen(false)}>{fa ? 'انصراف' : 'Cancel'}</button><button className="button button-dark" onClick={save}><Save size={15}/>{fa ? 'ذخیره نمایشی' : 'Save demo content'}</button></div>
            <small className="muted">{fa ? 'اطلاعات این نسخه فقط در وضعیت رابط کاربری نگهداری می‌شود و به سرور ارسال نمی‌شود.' : 'This frontend demo does not persist content to a server.'}</small>
          </section>
        </div>
      )}
    </div>
  );
}
