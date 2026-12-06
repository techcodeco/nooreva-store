import type { MetadataRoute } from 'next';
import { mockProducts } from '@/data/mock/products';
import { mockBrands, mockArticles, mockServices } from '@/data/mock/content';
import { getServiceDetailById } from '@/data/mock/service-details';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://noreva.example';
  const staticPaths = ['', '/brands', '/stands', '/services', '/privacy', '/terms', '/contact-lenses', '/accessories', '/eyewear', '/lens-care', '/journal', '/faq', '/contact', '/find-your-frame', '/virtual-store'];
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of ['fa','en']) {
    staticPaths.forEach((path)=>entries.push({ url: `${base}/${locale}${path}`, lastModified: new Date(), changeFrequency: path===''?'weekly':'monthly', priority: path===''?1:.7 }));
    mockProducts.filter((p)=>p.status==='published').forEach((p)=>entries.push({ url: `${base}/${locale}/product/${p.slug}`, lastModified: new Date(p.createdAt), changeFrequency: 'weekly', priority: .8 }));
    mockBrands.forEach((b)=>entries.push({ url: `${base}/${locale}/brand/${b.slug}`, lastModified: new Date(), changeFrequency: 'monthly', priority: .5 }));
    mockArticles.filter(a=>a.status==='published').forEach((a)=>entries.push({ url: `${base}/${locale}/journal/${a.slug}`, lastModified: new Date(a.date), changeFrequency: 'monthly', priority: .6 }));
    mockServices.filter((service)=>service.active).forEach((service)=>{ const detail=getServiceDetailById(service.id); if(detail) entries.push({ url: `${base}/${locale}/services/${detail.slug}`, lastModified: new Date(), changeFrequency: 'monthly', priority: .65 }); });
  }
  return entries;
}
