import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

type AdminPaginationProps = {
  locale: 'fa' | 'en';
  page: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
};

export function AdminPagination({ locale, page, pageSize, totalItems, onPageChange }: AdminPaginationProps) {
  const fa = locale === 'fa';
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);
  const pageSet = new Set<number>([1, totalPages]);
  for (let candidate = Math.max(1, currentPage - 1); candidate <= Math.min(totalPages, currentPage + 1); candidate += 1) pageSet.add(candidate);
  const visiblePages = [...pageSet].sort((a, b) => a - b);

  return (
    <nav className="admin-pagination" aria-label={fa ? 'صفحه‌بندی فهرست' : 'List pagination'}>
      <span className="admin-pagination-info">
        {fa
          ? `نمایش ${start.toLocaleString('fa-IR')} تا ${end.toLocaleString('fa-IR')} از ${totalItems.toLocaleString('fa-IR')} مورد`
          : `Showing ${start}–${end} of ${totalItems} items`}
      </span>
      <div className="admin-pagination-controls">
        <button type="button" onClick={() => onPageChange(1)} disabled={currentPage === 1} aria-label={fa ? 'صفحه اول' : 'First page'}>
          {fa ? <ChevronsRight size={15}/> : <ChevronsLeft size={15}/>}
        </button>
        <button type="button" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} aria-label={fa ? 'صفحه قبلی' : 'Previous page'}>
          {fa ? <ChevronRight size={15}/> : <ChevronLeft size={15}/>}
        </button>
        {visiblePages.map((item, index) => {
          const previous = visiblePages[index - 1];
          return (
            <span className="admin-pagination-page-group" key={item}>
              {previous && item - previous > 1 && <span className="admin-pagination-ellipsis">…</span>}
              <button type="button" className={item === currentPage ? 'active' : ''} onClick={() => onPageChange(item)} aria-current={item === currentPage ? 'page' : undefined}>
                {item.toLocaleString(fa ? 'fa-IR' : 'en-US')}
              </button>
            </span>
          );
        })}
        <button type="button" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} aria-label={fa ? 'صفحه بعدی' : 'Next page'}>
          {fa ? <ChevronLeft size={15}/> : <ChevronRight size={15}/>}
        </button>
        <button type="button" onClick={() => onPageChange(totalPages)} disabled={currentPage === totalPages} aria-label={fa ? 'صفحه آخر' : 'Last page'}>
          {fa ? <ChevronsLeft size={15}/> : <ChevronsRight size={15}/>}
        </button>
      </div>
    </nav>
  );
}
