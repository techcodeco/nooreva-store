import Link from 'next/link';
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { getLocale } from 'next-intl/server';
import { ArrowUpLeft, Glasses, ScanFace, MessagesSquare, Sparkles } from 'lucide-react';
import { mockServices } from '@/data/mock/content';
import { EyewearBoutiqueEntry } from '@/components/storefront/eyewear-boutique-entry';
import { getServiceDetailById } from '@/data/mock/service-details';
import { localizedMetadata } from '@/lib/metadata';
import type { Locale } from '@/types';

const icons = { glasses: Glasses, 'scan-face': ScanFace, 'messages-square': MessagesSquare };

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  return localizedMetadata({
    locale,
    path: '/services',
    title: locale === 'fa' ? 'خدمات نوروا | همراهی در انتخاب' : 'NOORÉVA Services | Thoughtful Guidance',
    description: locale === 'fa'
      ? 'از راهنمای انتخاب فریم تا پیش‌نمایش تصویری و همراهی خرید؛ خدمات نوروا برای انتخابی آگاهانه‌تر.'
      : 'From frame guidance to visual previews and personal shopping, discover the NOORÉVA services designed around a more considered choice.'
  });
}

export default async function ServicesPage() {
  const locale = (await getLocale()) as Locale;
  const fa = locale === 'fa';
  const services = mockServices
    .filter((service) => service.active)
    .map((service) => ({ service, detail: getServiceDetailById(service.id) }))
    .filter((item): item is { service: (typeof mockServices)[number]; detail: NonNullable<ReturnType<typeof getServiceDetailById>> } => Boolean(item.detail));

  const serviceEntrance = {
    eyebrow: 'THE NOORÉVA EXPERIENCE / PERSONAL GUIDANCE',
    title: fa ? 'خدمات نوروا' : 'NOORÉVA SERVICES',
    welcome: fa ? 'به دنیای خدمات نوروا خوش آمدی' : 'WELCOME TO NOORÉVA SERVICES',
    headline: fa ? 'همراهی در هر قدم از انتخاب.' : 'Thoughtful guidance at every step.',
    description: fa
      ? 'از شناخت فرم فریم تا پیش‌نمایش تصویری و مشاوره خرید، مسیر انتخاب را با اطمینان بیشتری پیش ببر.'
      : 'From frame guidance to visual previews and personal shopping, move through your next choice with more confidence.'
  };

  return (
    <>
      <EyewearBoutiqueEntry locale={locale} category="service" serviceContent={serviceEntrance}/>
      <div className="page-wrap services-page">
        <header className="services-page-heading">
          <span className="section-kicker">CHOOSE YOUR NOORÉVA EXPERIENCE</span>
          <h1>{fa ? 'از کدام همراهی شروع کنیم؟' : 'Choose the guidance that feels right'}</h1>
          <p>{fa
            ? 'هر خدمت برای ساده‌تر شدن مسیر تو طراحی شده؛ جزئیات هرکدام را باز کن و بیشتر بشناس.'
            : 'Each service is designed to make your journey clearer. Explore the details and find the right place to begin.'}</p>
          <span className="services-heading-rule" aria-hidden="true"><i/></span>
        </header>

        <section className="service-grid service-card-grid" aria-label={fa ? 'خدمات نوروا' : 'NOORÉVA services'}>
          {services.map(({ service, detail }, index) => {
            const Icon = icons[service.icon as keyof typeof icons] ?? Sparkles;
            return (
              <Link
                href={`/${locale}/services/${detail.slug}`}
                className="service-card"
                key={service.id}
                style={{ '--service-order': index } as CSSProperties & { '--service-order': number }}
                aria-label={fa ? `جزئیات ${service.title.fa}` : `Discover ${service.title.en}`}
              >
                <div className="service-card-topline">
                  <span className="service-card-index">0{index + 1}</span>
                  <span className="service-card-edition">NOORÉVA / SERVICE</span>
                </div>
                <div className="service-icon"><Icon size={25} strokeWidth={1.45}/></div>
                <h2>{service.title[locale]}</h2>
                <p>{service.description[locale]}</p>
                <span className="service-card-link">
                  {fa ? 'مشاهدهٔ جزئیات خدمت' : 'EXPLORE THIS SERVICE'}
                  <ArrowUpLeft size={17}/>
                </span>
                <span className="service-card-orbit" aria-hidden="true"/>
              </Link>
            );
          })}
        </section>
      </div>
    </>
  );
}
