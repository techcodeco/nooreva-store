'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import type { AccessoryType, Product, ProductCategory } from '@/types';
import { ProductCard } from './product-card';
import { CustomSelect, type CustomSelectOption } from '@/components/ui/custom-select';
import { localizeColor, localizeFaceShape, localizeFrameShape, localizeLensFeature } from '@/lib/product-localization';

const PRICE_CEILING = 15_000_000;
const PRICE_STEP = 250_000;

const faceShapeValues = ['rounded-rectangle', 'rectangle', 'round', 'square', 'inverted-triangle', 'heart', 'diamond', 'triangle', 'oval'];

type ProductFilterProfile = 'eyewear' | 'contact-lenses' | 'accessories' | 'generic';

export function ProductGrid({ products, locale, filterable = false, animateOnScroll = false, paginate = false, showSinglePagePagination = false, pageSize = 20, currentPage = 1, paginationBaseHref = '', paginationQuery = '', filterProfile = 'generic' }: { products: Product[]; locale: 'fa' | 'en'; filterable?: boolean; animateOnScroll?: boolean; paginate?: boolean; showSinglePagePagination?: boolean; pageSize?: number; currentPage?: number; paginationBaseHref?: string; paginationQuery?: string; filterProfile?: ProductFilterProfile }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProductCategory | 'all'>('all');
  const [accessoryType, setAccessoryType] = useState<AccessoryType | 'all'>('all');
  const [shape, setShape] = useState('all');
  const [frame, setFrame] = useState('all');
  const [lensColor, setLensColor] = useState('all');
  const [lensFeature, setLensFeature] = useState('all');
  const [brand, setBrand] = useState('all');
  const [audience, setAudience] = useState('all');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(PRICE_CEILING);
  const [sort, setSort] = useState('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [isGridRevealed, setIsGridRevealed] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const fa = locale === 'fa';

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const categoryParam = params.get('category');
    if (filterProfile === 'accessories') {
      const typeParam = params.get('type');
      if (typeParam && ['frame-case', 'eyewear-cleaning', 'lens-storage'].includes(typeParam)) {
        setAccessoryType(typeParam as AccessoryType);
      }
    } else if (filterProfile === 'generic' && categoryParam && ['eyewear', 'contact-lens', 'accessory', 'lens-care'].includes(categoryParam)) {
      setCategory(categoryParam as ProductCategory);
    }
    setShape(params.get('shape') || 'all');
    setFrame(params.get('frame') || 'all');
    setLensFeature(params.get('feature') || 'all');
  }, [filterProfile]);

  const brands = useMemo(() => Array.from(new Set(products.map((product) => product.brandName))).sort(), [products]);
  const frames = useMemo(() => Array.from(new Set(products.map((product) => product.frameShape).filter((value): value is string => Boolean(value && value !== '—')))), [products]);
  const lensColors = useMemo(() => Array.from(new Set(products.flatMap((product) => product.lensColors ?? []))), [products]);
  const lensFeatures = useMemo(() => Array.from(new Set(products.flatMap((product) => product.specs.lensFeatures ?? []))), [products]);

  const visible = useMemo(() => {
    const filtered = products.filter((product) => {
      const haystack = `${product.title[locale]} ${product.brandName} ${product.subtitle[locale]}`.toLowerCase();
      return haystack.includes(query.toLowerCase()) &&
        (filterProfile === 'generic' ? (category === 'all' || product.category === category) : true) &&
        (filterProfile !== 'accessories' || accessoryType === 'all' || product.accessoryType === accessoryType) &&
        (filterProfile !== 'eyewear' || shape === 'all' || product.suitableFaceShapes.includes(shape as never)) &&
        (filterProfile !== 'eyewear' || frame === 'all' || product.frameShape === frame) &&
        (!['eyewear', 'contact-lenses'].includes(filterProfile) || lensColor === 'all' || (product.lensColors ?? []).some((color) => color.toLowerCase() === lensColor.toLowerCase())) &&
        (!['eyewear', 'contact-lenses'].includes(filterProfile) || lensFeature === 'all' || (product.specs.lensFeatures ?? []).some((feature) => feature.toLowerCase() === lensFeature.toLowerCase())) &&
        (filterProfile !== 'eyewear' && filterProfile !== 'contact-lenses' || brand === 'all' || product.brandName === brand) &&
        (audience === 'all' || product.audience === audience || product.audience === 'unisex') &&
        product.price >= minPrice && product.price <= maxPrice;
    });
    return filtered.sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'newest') return b.createdAt.localeCompare(a.createdAt);
      const discountRate = (product: Product) => product.compareAtPrice && product.compareAtPrice > product.price
        ? (product.compareAtPrice - product.price) / product.compareAtPrice
        : 0;
      if (sort === 'discount-desc') return discountRate(b) - discountRate(a) || Number(b.featured) - Number(a.featured);
      if (sort === 'discount-asc') return discountRate(a) - discountRate(b) || Number(b.featured) - Number(a.featured);
      return Number(b.featured) - Number(a.featured) || b.views - a.views;
    });
  }, [products, query, category, accessoryType, filterProfile, shape, frame, lensColor, lensFeature, brand, audience, minPrice, maxPrice, locale, sort]);

  const totalPages = paginate ? Math.max(1, Math.ceil(visible.length / pageSize)) : 1;
  const safePage = Math.min(Math.max(1, Number.isFinite(currentPage) ? currentPage : 1), totalPages);
  const pageProducts = paginate
    ? visible.slice((safePage - 1) * pageSize, safePage * pageSize)
    : visible;
  const pageProductKey = pageProducts.map((product) => product.id).join('|');


  useEffect(() => {
    setIsGridRevealed(false);
    if (!animateOnScroll) return;
    const node = gridRef.current;
    if (!node) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      setIsGridRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setIsGridRevealed(Boolean(entry?.isIntersecting));
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [animateOnScroll, pageProductKey]);

  const pageHref = (page: number) => {
    const params = new URLSearchParams(paginationQuery);
    params.set('page', String(Math.min(totalPages, Math.max(1, page))));
    const base = paginationBaseHref || (typeof window !== 'undefined' ? window.location.pathname : '');
    return `${base}?${params.toString()}`;
  };
  const previousPageRef = useRef(safePage);
  useEffect(() => {
    if (previousPageRef.current === safePage) return;
    previousPageRef.current = safePage;
    const frame = window.requestAnimationFrame(() => {
      const target = gridRef.current;
      if (!target) return;
      const top = target.getBoundingClientRect().top + window.scrollY - 118;
      window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [safePage]);

  const numberFormat = new Intl.NumberFormat(fa ? 'fa-IR' : 'en-US');
  const formatPrice = (price: number) => `${numberFormat.format(price)} ${fa ? 'تومان' : 'Toman'}`;
  const pageSizeOptions: CustomSelectOption[] = [20, 50, 100, 150, 200].map((count) => ({
    value: String(count),
    label: fa ? `${numberFormat.format(count)} تایی` : `${count} per page`,
  }));
  const changePageSize = (value: string) => {
    const params = new URLSearchParams(paginationQuery);
    params.set('limit', value);
    params.set('page', '1');
    const base = paginationBaseHref || window.location.pathname;
    router.push(`${base}?${params.toString()}`, { scroll: false });
  };
  const changeAccessoryType = (value: string) => {
    setAccessoryType(value as AccessoryType | 'all');
    const params = new URLSearchParams(paginationQuery);
    if (value === 'all') params.delete('type');
    else params.set('type', value);
    params.set('page', '1');
    const base = paginationBaseHref || window.location.pathname;
    router.push(`${base}?${params.toString()}`, { scroll: false });
  };
  const categoryOptions: CustomSelectOption[] = [
    { value: 'all', label: fa ? 'همه محصولات' : 'All products' },
    { value: 'eyewear', label: fa ? 'عینک' : 'Eyewear' },
    { value: 'contact-lens', label: fa ? 'لنز تماسی' : 'Contact lenses' },
    { value: 'accessory', label: fa ? 'لوازم جانبی' : 'Accessories' },
    { value: 'lens-care', label: fa ? 'مراقبت از لنز' : 'Lens care' },
  ];
  const accessoryTypeOptions: CustomSelectOption[] = [
    { value: 'all', label: fa ? 'همه دسته‌ها' : 'All accessory types' },
    { value: 'frame-case', label: fa ? 'قاب عینک' : 'Eyewear cases' },
    { value: 'eyewear-cleaning', label: fa ? 'نظافت عینک' : 'Eyewear cleaning' },
    { value: 'lens-storage', label: fa ? 'نگهداری لنز' : 'Lens storage' },
  ];
  const audienceOptions: CustomSelectOption[] = [
    { value: 'all', label: fa ? 'همه' : 'All' },
    { value: 'women', label: fa ? 'زنانه' : 'Women' },
    { value: 'men', label: fa ? 'مردانه' : 'Men' },
  ];
  const sortOptions: CustomSelectOption[] = [
    { value: 'featured', label: fa ? 'پیشنهادی' : 'Featured' },
    { value: 'price-asc', label: fa ? 'قیمت: کم به زیاد' : 'Price: low to high' },
    { value: 'price-desc', label: fa ? 'قیمت: زیاد به کم' : 'Price: high to low' },
    { value: 'rating', label: fa ? 'بالاترین امتیاز' : 'Top rated' },
    { value: 'newest', label: fa ? 'جدیدترین' : 'Newest' },
    { value: 'discount-desc', label: fa ? 'بیشترین تخفیف' : 'Biggest discount' },
    { value: 'discount-asc', label: fa ? 'کمترین تخفیف' : 'Smallest discount' },
  ];
  const filterCount = [
    filterProfile === 'generic' && category !== 'all',
    filterProfile === 'accessories' && accessoryType !== 'all',
    filterProfile === 'eyewear' && shape !== 'all',
    filterProfile === 'eyewear' && frame !== 'all',
    ['eyewear', 'contact-lenses'].includes(filterProfile) && lensColor !== 'all',
    ['eyewear', 'contact-lenses'].includes(filterProfile) && lensFeature !== 'all',
    ['eyewear', 'contact-lenses'].includes(filterProfile) && brand !== 'all',
    audience !== 'all', minPrice > 0, maxPrice < PRICE_CEILING,
  ].filter(Boolean).length;
  const clear = () => {
    setCategory('all'); setAccessoryType('all'); setShape('all'); setFrame('all'); setLensColor('all'); setLensFeature('all');
    setBrand('all'); setAudience('all'); setMinPrice(0); setMaxPrice(PRICE_CEILING); setQuery(''); setSort('featured');
  };

  return <>
    {filterable && <section className="catalog-control-panel" aria-label={fa ? 'جست‌وجو و فیلتر محصولات' : 'Product search and filters'}>
      <div className="catalog-filter-heading">
        <div className="catalog-filter-title">
          <SlidersHorizontal size={16} aria-hidden="true" />
          <strong>{fa ? 'انتخاب دقیق‌تر' : 'Refine your selection'}</strong>
          <span>{fa ? `${numberFormat.format(visible.length)} محصول` : `${visible.length} products`}</span>
        </div>
        <div className="catalog-filter-actions">
          {filterCount > 0 && <button type="button" className="catalog-clear-filters" onClick={clear}><RotateCcw size={13}/>{fa ? 'پاک کردن فیلترها' : 'Clear filters'}</button>}
          <button type="button" className="filter-mobile-trigger" onClick={() => setFiltersOpen((open) => !open)} aria-expanded={filtersOpen}>
            <SlidersHorizontal size={15}/>{fa ? 'فیلترها' : 'Filters'}{filterCount > 0 && <span>{numberFormat.format(filterCount)}</span>}
          </button>
        </div>
      </div>

      <div className={`catalog-filter-grid${filtersOpen ? ' is-open' : ''}`}>
        {filterProfile === 'generic' && <div className="catalog-filter-field"><span>{fa ? 'دسته‌بندی' : 'Category'}</span>
          <CustomSelect ariaLabel={fa ? 'دسته‌بندی محصولات' : 'Product category'} value={category} onChange={(value) => setCategory(value as ProductCategory | 'all')} options={categoryOptions}/>
        </div>}
        {filterProfile === 'accessories' && <div className="catalog-filter-field"><span>{fa ? 'دسته‌بندی' : 'Accessory type'}</span>
          <CustomSelect ariaLabel={fa ? 'دسته‌بندی اکسسوری‌ها' : 'Accessory type'} value={accessoryType} onChange={changeAccessoryType} options={accessoryTypeOptions}/>
        </div>}
        {['eyewear', 'contact-lenses'].includes(filterProfile) && <div className="catalog-filter-field"><span>{fa ? 'برند' : 'Brand'}</span>
          <CustomSelect ariaLabel={fa ? 'برند' : 'Brand'} value={brand} onChange={setBrand} options={[{value:'all',label:fa?'همه برندها':'All brands'},...brands.map((item)=>({value:item,label:item}))]}/>
        </div>}
        {filterProfile === 'eyewear' && <div className="catalog-filter-field"><span>{fa ? 'نوع فریم' : 'Frame shape'}</span>
          <CustomSelect ariaLabel={fa ? 'نوع فریم' : 'Frame shape'} value={frame} onChange={setFrame} options={[{value:'all',label:fa?'همه فرم‌ها':'All shapes'},...frames.map((item)=>({value:item,label:localizeFrameShape(item,locale)}))]}/>
        </div>}
        {filterProfile === 'eyewear' && <div className="catalog-filter-field"><span>{fa ? 'فرم صورت مناسب' : 'Suitable face shape'}</span>
          <CustomSelect ariaLabel={fa ? 'فرم صورت مناسب' : 'Suitable face shape'} value={shape} onChange={setShape} options={[{value:'all',label:fa?'همه فرم‌ها':'All face shapes'},...faceShapeValues.map((item)=>({value:item,label:localizeFaceShape(item,locale)}))]}/>
        </div>}
        {['eyewear', 'contact-lenses'].includes(filterProfile) && <div className="catalog-filter-field"><span>{fa ? 'رنگ لنز' : 'Lens color'}</span>
          <CustomSelect ariaLabel={fa ? 'رنگ لنز' : 'Lens color'} value={lensColor} onChange={setLensColor} options={[{value:'all',label:fa?'همه رنگ‌ها':'All colors'},...lensColors.map((item)=>({value:item,label:localizeColor(item,locale)}))]}/>
        </div>}
        {['eyewear', 'contact-lenses'].includes(filterProfile) && <div className="catalog-filter-field"><span>{fa ? 'ویژگی لنز' : 'Lens feature'}</span>
          <CustomSelect ariaLabel={fa ? 'ویژگی لنز' : 'Lens feature'} value={lensFeature} onChange={setLensFeature} options={[{value:'all',label:fa?'همه ویژگی‌ها':'All features'},...lensFeatures.map((item)=>({value:item,label:localizeLensFeature(item,locale)}))]}/>
        </div>}
        <div className="catalog-filter-field"><span>{fa ? 'گروه مخاطب' : 'Audience'}</span>
          <CustomSelect ariaLabel={fa ? 'گروه مخاطب' : 'Audience'} value={audience} onChange={setAudience} options={audienceOptions}/>
        </div>
        {paginate && <div className="catalog-filter-field catalog-page-size-field"><span>{fa ? 'تعداد نمایش' : 'Items per page'}</span>
          <CustomSelect ariaLabel={fa ? 'تعداد نمایش محصولات در هر صفحه' : 'Products per page'} value={String(pageSize)} onChange={changePageSize} options={pageSizeOptions}/>
        </div>}
        <div className="catalog-filter-field price-range-field">
          <div className="price-range-heading"><span>{fa ? 'بازه قیمت' : 'Price range'}</span><strong>{formatPrice(minPrice)} – {formatPrice(maxPrice)}</strong></div>
          <div className="price-range-sliders" style={{ '--range-start': `${(minPrice / PRICE_CEILING) * 100}%`, '--range-end': `${(maxPrice / PRICE_CEILING) * 100}%` } as CSSProperties}>
            <div className="price-range-track"/>
            <input aria-label={fa ? 'کمترین قیمت' : 'Minimum price'} type="range" min="0" max={PRICE_CEILING} step={PRICE_STEP} value={minPrice} onChange={(event) => setMinPrice(Math.min(Number(event.target.value), maxPrice - PRICE_STEP))}/>
            <input aria-label={fa ? 'بیشترین قیمت' : 'Maximum price'} type="range" min="0" max={PRICE_CEILING} step={PRICE_STEP} value={maxPrice} onChange={(event) => setMaxPrice(Math.max(Number(event.target.value), minPrice + PRICE_STEP))}/>
          </div>
        </div>
      </div>

      <div className="explore-toolbar">
        <label className="search-field"><Search size={17}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={fa ? 'جست‌وجوی محصول یا برند...' : 'Search products or brands...'}/>{query && <button type="button" onClick={() => setQuery('')} aria-label={fa ? 'پاک کردن جست‌وجو' : 'Clear search'}><X size={15}/></button>}</label>
        <div className="sort-select"><CustomSelect ariaLabel={fa ? 'مرتب‌سازی محصولات' : 'Sort products'} value={sort} onChange={setSort} options={sortOptions}/></div>
      </div>
    </section>}

    <div className="catalog-layout">
      <div
        ref={gridRef}
        className={`product-grid${animateOnScroll ? ` eyewear-product-grid${isGridRevealed ? ' is-revealed' : ''}` : ''}`}
        data-eyewear-products={animateOnScroll ? 'true' : undefined}
      >
        {pageProducts.map((product, index) => (
          <div className={animateOnScroll ? 'eyewear-product-entry' : undefined} key={product.id} style={animateOnScroll ? ({ '--eyewear-order': index } as CSSProperties & { '--eyewear-order': number }) : undefined}>
            <ProductCard product={product} locale={locale}/>
          </div>
        ))}
      </div>
    </div>
    {visible.length === 0 && <div className="empty-state"><Search size={24}/><h3>{fa ? 'محصولی پیدا نشد' : 'No products found'}</h3><p>{fa ? 'فیلترها یا عبارت جست‌وجو را تغییر دهید.' : 'Try changing your search or filters.'}</p></div>}
    {paginate && visible.length > 0 && (totalPages > 1 || showSinglePagePagination) && <nav className="catalog-pagination" aria-label={fa ? 'صفحه‌بندی محصولات' : 'Product pagination'}>
      {safePage === 1
        ? <span className="catalog-page-arrow is-disabled" aria-disabled="true"><span aria-hidden="true">{fa ? '→' : '←'}</span><span>{fa ? 'قبلی' : 'Previous'}</span></span>
        : <Link href={pageHref(safePage - 1)} scroll={false} className="catalog-page-arrow" aria-label={fa ? 'صفحه قبلی' : 'Previous page'}><span aria-hidden="true">{fa ? '→' : '←'}</span><span>{fa ? 'قبلی' : 'Previous'}</span></Link>}
      <div className="catalog-page-numbers">
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => <Link key={page} href={pageHref(page)} scroll={false} className={`catalog-page-number${safePage === page ? ' is-active' : ''}`} aria-current={safePage === page ? 'page' : undefined} aria-label={fa ? `صفحه ${numberFormat.format(page)}` : `Page ${page}`}>{numberFormat.format(page)}</Link>)}
      </div>
      {safePage === totalPages
        ? <span className="catalog-page-arrow is-disabled" aria-disabled="true"><span>{fa ? 'بعدی' : 'Next'}</span><span aria-hidden="true">{fa ? '←' : '→'}</span></span>
        : <Link href={pageHref(safePage + 1)} scroll={false} className="catalog-page-arrow" aria-label={fa ? 'صفحه بعدی' : 'Next page'}><span>{fa ? 'بعدی' : 'Next'}</span><span aria-hidden="true">{fa ? '←' : '→'}</span></Link>}
    </nav>}
  </>;
}
