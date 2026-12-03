import { localizedMetadata } from '@/lib/metadata';
import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { mockServices } from '@/data/mock/content';
import { Glasses, ScanFace, MessagesSquare, Sparkles } from 'lucide-react';
const icons={glasses:Glasses,'scan-face':ScanFace,'messages-square':MessagesSquare};
export async function generateMetadata(): Promise<Metadata> { const locale=(await getLocale()) as 'fa'|'en'; return localizedMetadata({ locale, path:'/services', title:locale==='fa'?'خدمات نوروا':'NOORÉVA services', description:locale==='fa'?'با خدمات راهنمای انتخاب فریم و تجربه خرید نوروا آشنا شو.':'Discover frame guidance and the considered services at NOORÉVA.' }); }
export default async function ServicesPage(){const locale=(await getLocale()) as 'fa'|'en';const fa=locale==='fa';return <div className="page-wrap"><div className="page-hero"><span className="section-kicker">THE NOORÉVA EXPERIENCE</span><h1>{fa?'خدمات نوروا':'The NOORÉVA experience'}</h1><p>{fa?'جزئیاتی فراتر از انتخاب محصول؛ همراهی در مسیر کشف فریم مناسب.':'Thoughtful details beyond the product — a considered journey to the right frame.'}</p></div><div className="service-grid">{mockServices.filter(s=>s.active).map(s=>{const Icon=icons[s.icon as keyof typeof icons]??Sparkles;return <article className="service-card" key={s.id}><div className="service-icon"><Icon size={24}/></div><h2>{s.title[locale]}</h2><p>{s.description[locale]}</p></article>})}</div></div>}
