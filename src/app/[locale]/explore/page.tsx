import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { mockProducts } from '@/data/mock/products';
import { ProductGrid } from '@/components/storefront/product-grid';
import { localizedMetadata } from '@/lib/metadata';
export async function generateMetadata(): Promise<Metadata> { const locale=(await getLocale()) as 'fa'|'en'; return localizedMetadata({ locale, path:'/explore', title:locale==='fa'?'اکسپلور مجموعه عینک و اکسسوری':'Explore eyewear & essentials', description:locale==='fa'?'عینک‌ها، لنزها و اکسسوری‌های نوروا را بر اساس فرم، رنگ، برند و ویژگی‌ها کشف کن.':'Explore NOORÉVA eyewear, lenses and accessories by frame shape, color, brand and features.' }); }
export default async function ExplorePage() { const locale=(await getLocale()) as 'fa'|'en'; const fa=locale==='fa'; return <div className="page-wrap"><div className="page-hero compact"><span className="section-kicker">THE COLLECTION / 01</span><h1>{fa?'اکسپلور مجموعه':'Explore the collection'}</h1><p>{fa?'از میان فرم‌ها، رنگ‌ها و جزئیات، انتخاب خودت را پیدا کن.':'Explore considered frames, colors and details to find your point of view.'}</p></div><ProductGrid products={mockProducts.filter(p=>p.status==='published')} locale={locale} filterable/></div>; }
