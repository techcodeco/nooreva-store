'use client';
import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import type { Product, ProductCategory } from '@/types';
import { ProductCard } from './product-card';

export function ProductGrid({ products, locale, filterable = false }: { products: Product[]; locale: 'fa'|'en'; filterable?: boolean }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProductCategory | 'all'>('all');
  const [shape, setShape] = useState('all');
  const [frame, setFrame] = useState('all');
  const [lensColor, setLensColor] = useState('all');
  const [lensFeature, setLensFeature] = useState('all');
  const [brand, setBrand] = useState('all');
  const [audience, setAudience] = useState('all');
  const [maxPrice, setMaxPrice] = useState('all');
  const [sort, setSort] = useState('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const fa = locale === 'fa';

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const categoryParam = params.get('category');
    if (categoryParam && ['eyewear', 'contact-lens', 'accessory', 'lens-care'].includes(categoryParam)) {
      setCategory(categoryParam as ProductCategory);
    }
    setShape(params.get('shape') || 'all');
    setFrame(params.get('frame') || 'all');
    setLensFeature(params.get('feature') || 'all');
  }, []);
  const brands = Array.from(new Set(products.map((p) => p.brandName)));
  const visible = useMemo(() => {
    const filtered = products.filter((product) => {
    const haystack = `${product.title[locale]} ${product.brandName} ${product.subtitle[locale]}`.toLowerCase();
    return haystack.includes(query.toLowerCase()) &&
      (category === 'all' || product.category === category) &&
      (shape === 'all' || product.suitableFaceShapes.includes(shape as never)) &&
      (frame === 'all' || product.frameShape === frame) &&
      (lensColor === 'all' || (product.lensColors ?? []).some((c) => c.toLowerCase() === lensColor.toLowerCase())) &&
      (lensFeature === 'all' || (product.specs.lensFeatures ?? []).some((f) => f.toLowerCase() === lensFeature.toLowerCase())) &&
      (brand === 'all' || product.brandName === brand) &&
      (audience === 'all' || product.audience === audience || product.audience === 'unisex') &&
      (maxPrice === 'all' || product.price <= Number(maxPrice));
    });
    return filtered.sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'newest') return b.createdAt.localeCompare(a.createdAt);
      return Number(b.featured) - Number(a.featured) || b.views - a.views;
    });
  }, [products, query, category, shape, frame, lensColor, lensFeature, brand, audience, maxPrice, locale, sort]);
  const clear = () => { setCategory('all');setShape('all');setFrame('all');setLensColor('all');setLensFeature('all');setBrand('all');setAudience('all');setMaxPrice('all');setQuery('');setSort('featured'); };
  return <>
    {filterable && <div className="explore-toolbar">
      <label className="search-field"><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={fa ? 'جست‌وجوی محصول یا برند...' : 'Search products or brands...'}/>{query && <button onClick={() => setQuery('')} aria-label="Clear"><X size={15}/></button>}</label>
      <button className="button button-outline filter-mobile-trigger" onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={16}/>{fa?'فیلترها':'Filters'}</button>
      <div className="sort-select"><select aria-label={fa?'مرتب‌سازی':'Sort products'} value={sort} onChange={(event)=>setSort(event.target.value)}><option value="featured">{fa?'مرتب‌سازی: پیشنهادی':'Sort: Featured'}</option><option value="price-asc">{fa?'قیمت: کم به زیاد':'Price: low to high'}</option><option value="price-desc">{fa?'قیمت: زیاد به کم':'Price: high to low'}</option><option value="rating">{fa?'بالاترین امتیاز':'Top rated'}</option><option value="newest">{fa?'جدیدترین':'Newest'}</option></select></div>
    </div>}
    <div className={`catalog-layout ${filterable && filtersOpen ? 'filters-open' : ''}`}>
      {filterable && <aside className="filter-sidebar"><div className="filter-heading"><strong>{fa?'فیلتر محصولات':'Filter products'}</strong><button onClick={clear}>{fa?'پاک‌کردن':'Clear all'}</button></div>
        <div className="filter-group"><h4>{fa?'دسته‌بندی':'Category'}</h4>{([['all',fa?'همه محصولات':'All products'],['eyewear',fa?'عینک':'Eyewear'],['contact-lens',fa?'لنز تماسی':'Contact lenses'],['accessory',fa?'لوازم جانبی':'Accessories'],['lens-care',fa?'مراقبت از لنز':'Lens care']] as const).map(([value,label]) => <label className="radio-line" key={value}><input type="radio" name="category" checked={category===value} onChange={() => setCategory(value)}/>{label}</label>)}</div>
        <div className="filter-group"><h4>{fa?'برند':'Brand'}</h4><select value={brand} onChange={e=>setBrand(e.target.value)}><option value="all">{fa?'همه برندها':'All brands'}</option>{brands.map(b=><option key={b} value={b}>{b}</option>)}</select></div>
        <div className="filter-group"><h4>{fa?'نوع فریم':'Frame shape'}</h4><select value={frame} onChange={e=>setFrame(e.target.value)}><option value="all">{fa?'همه فرم‌ها':'All shapes'}</option>{['Aviator','Round','Square','Rectangle','Cat-eye','Rimless'].map(f=><option key={f}>{f}</option>)}</select></div>
        <div className="filter-group"><h4>{fa?'فرم صورت مناسب':'Suitable face shape'}</h4><select value={shape} onChange={e=>setShape(e.target.value)}><option value="all">{fa?'همه فرم‌ها':'All face shapes'}</option><option value="rounded-rectangle">Rounded rectangle / مستطیلی گردگوشه</option><option value="rectangle">Rectangle / مستطیلی</option><option value="round">Round / گرد</option><option value="square">Square / مربعی</option><option value="inverted-triangle">Inverted triangle / مثلث وارون</option><option value="heart">Heart / قلبی</option><option value="diamond">Diamond / لوزی</option><option value="triangle">Triangle / مثلثی</option><option value="oval">Oval / بیضی</option></select></div>
        <div className="filter-group"><h4>{fa?'رنگ لنز':'Lens color'}</h4><select value={lensColor} onChange={e=>setLensColor(e.target.value)}><option value="all">{fa?'همه رنگ‌ها':'All colors'}</option>{['Smoke','Brown','Olive','Hazel','Black','Yellow','Blue','Purple'].map(c=><option key={c}>{c}</option>)}</select></div>
        <div className="filter-group"><h4>{fa?'ویژگی لنز':'Lens feature'}</h4><select value={lensFeature} onChange={e=>setLensFeature(e.target.value)}><option value="all">{fa?'همه ویژگی‌ها':'All features'}</option>{['Polarized','Gradient','Photochromic','Mirror','UV400','Prescription ready'].map(c=><option key={c}>{c}</option>)}</select></div>
        <div className="filter-group"><h4>{fa?'گروه مخاطب':'Audience'}</h4><select value={audience} onChange={e=>setAudience(e.target.value)}><option value="all">{fa?'همه':'All'}</option><option value="women">{fa?'زنانه':'Women'}</option><option value="men">{fa?'مردانه':'Men'}</option><option value="unisex">Unisex</option></select></div>
        <div className="filter-group"><h4>{fa?'حداکثر قیمت (تومان)':'Maximum price (Toman)'}</h4><select value={maxPrice} onChange={(e)=>setMaxPrice(e.target.value)}><option value="all">{fa?'بدون محدودیت':'No limit'}</option><option value="3000000">۳,۰۰۰,۰۰۰</option><option value="7000000">۷,۰۰۰,۰۰۰</option><option value="10000000">۱۰,۰۰۰,۰۰۰</option><option value="15000000">۱۵,۰۰۰,۰۰۰</option></select></div>
        <div className="filter-note">{fa?'فیلترها در این نسخه با داده‌های آزمایشی کار می‌کنند.':'Filters currently use demo data.'}</div>
      </aside>}
      <div className="product-grid">{visible.map((product) => <ProductCard key={product.id} product={product} locale={locale}/>)}</div>
    </div>
    {visible.length === 0 && <div className="empty-state"><Search size={24}/><h3>{fa?'محصولی پیدا نشد':'No products found'}</h3><p>{fa?'فیلترها یا عبارت جست‌وجو را تغییر دهید.':'Try changing your search or filters.'}</p></div>}
  </>;
}
