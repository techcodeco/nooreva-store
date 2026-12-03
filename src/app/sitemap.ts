import type { MetadataRoute } from 'next';
import { mockProducts } from '@/data/mock/products';
import { mockBrands, mockArticles } from '@/data/mock/content';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://noreva.example';
  const staticPaths = ['', '/explore', '/brands', '/stands', '/services', '/privacy', '/terms', '/contact-lenses', '/accessories', '/eyewear', '/lens-care', '/journal', '/faq', '/contact', '/find-your-frame', '/virtual-store'];
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of ['fa','en']) {
    staticPaths.forEach((path)=>entries.push({ url: `${base}/${locale}${path}`, lastModified: new Date(), changeFrequency: path===''?'weekly':'monthly', priority: path===''?1:.7 }));
    mockProducts.filter((p)=>p.status==='published').forEach((p)=>entries.push({ url: `${base}/${locale}/product/${p.slug}`, lastModified: new Date(p.createdAt), changeFrequency: 'weekly', priority: .8 }));
    mockBrands.forEach((b)=>entries.push({ url: `${base}/${locale}/brand/${b.slug}`, lastModified: new Date(), changeFrequency: 'monthly', priority: .5 }));
    mockArticles.filter(a=>a.status==='published').forEach((a)=>entries.push({ url: `${base}/${locale}/journal/${a.slug}`, lastModified: new Date(a.date), changeFrequency: 'monthly', priority: .6 }));
  }
  return entries;
}
