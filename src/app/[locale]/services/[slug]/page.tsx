import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowUpLeft, Check, ChevronLeft, Sparkles } from 'lucide-react';
import { getLocale } from 'next-intl/server';
import { EyewearBoutiqueEntry } from '@/components/storefront/eyewear-boutique-entry';
import { mockServices } from '@/data/mock/content';
import { getServiceDetailBySlug, serviceDetails } from '@/data/mock/service-details';
import { localizedMetadata } from '@/lib/metadata';
import type { Locale } from '@/types';

export async function generateStaticParams() {
  return serviceDetails
    .filter((detail) => mockServices.some((service) => service.id === detail.id && service.active))
    .map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const detail = getServiceDetailBySlug(slug);
  const service = detail && mockServices.find((item) => item.id === detail.id && item.active);
  if (!detail || !service) return { title: 'Service not found', robots: { index: false, follow: false } };
  const locale = (await getLocale()) as Locale;
  return localizedMetadata({
    locale,
    path: `/services/${detail.slug}`,
    title: `${service.title[locale]} | NOORÉVA`,
    description: detail.lead[locale]
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const detail = getServiceDetailBySlug(slug);
  const service = detail && mockServices.find((item) => item.id === detail.id && item.active);
  if (!detail || !service) notFound();
  const locale = (await getLocale()) as Locale;
  const fa = locale === 'fa';
  const serviceEntrance = {
    eyebrow: detail.eyebrow[locale],
    title: service.title[locale],
    welcome: fa ? 'به تجربهٔ همراهی نوروا خوش آمدی' : 'WELCOME TO THE NOORÉVA SERVICE EXPERIENCE',
    headline: detail.introHeadline[locale],
    description: detail.introDescription[locale]
  };

  return (
    <article className="service-detail-page">
      <EyewearBoutiqueEntry locale={locale} category="service" serviceContent={serviceEntrance}/>

      <div className="service-detail-shell">
        <nav className="service-detail-breadcrumb" aria-label={fa ? 'مسیر صفحه' : 'Breadcrumb'}>
          <Link href={`/${locale}`}>{fa ? 'خانه' : 'Home'}</Link>
          <ChevronLeft size={14}/>
          <Link href={`/${locale}/services`}>{fa ? 'خدمات' : 'Services'}</Link>
          <ChevronLeft size={14}/>
          <span>{service.title[locale]}</span>
        </nav>

        <section className="service-detail-overview">
          <div className="service-detail-overview-copy">
            <span className="section-kicker">{detail.eyebrow[locale]}</span>
            <h1>{service.title[locale]}</h1>
            <p>{detail.lead[locale]}</p>
          </div>
          <div className="service-detail-signature" aria-hidden="true">
            <span className="service-detail-signature-orbit service-detail-signature-orbit-a"/>
            <span className="service-detail-signature-orbit service-detail-signature-orbit-b"/>
            <Sparkles size={25} strokeWidth={1.2}/>
            <b>NOORÉVA</b>
            <small>{fa ? 'با توجه به جزئیات' : 'WITH AN EYE FOR DETAIL'}</small>
          </div>
        </section>

        <section className="service-detail-benefits">
          <div className="service-detail-section-heading">
            <span className="section-kicker">THE VALUE OF A CONSIDERED CHOICE</span>
            <h2>{detail.benefitsTitle[locale]}</h2>
          </div>
          <div className="service-detail-benefit-grid">
            {detail.benefits.map((benefit, index) => (
              <div className="service-detail-benefit-card" key={benefit.title.en}>
                <span className="service-detail-card-number">0{index + 1}</span>
                <span className="service-detail-check"><Check size={16}/></span>
                <h3>{benefit.title[locale]}</h3>
                <p>{benefit.description[locale]}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="service-detail-process">
          <div className="service-detail-section-heading">
            <span className="section-kicker">A SIMPLE JOURNEY</span>
            <h2>{detail.processTitle[locale]}</h2>
          </div>
          <div className="service-detail-step-list">
            {detail.steps.map((step, index) => (
              <div className="service-detail-step" key={step.title.en}>
                <span className="service-detail-step-index">0{index + 1}</span>
                <div><h3>{step.title[locale]}</h3><p>{step.description[locale]}</p></div>
                {index < detail.steps.length - 1 ? <span className="service-detail-step-connector" aria-hidden="true"/> : null}
              </div>
            ))}
          </div>
        </section>

        <section className="service-detail-cta">
          <div>
            <span className="section-kicker">NOORÉVA / LET’S BEGIN</span>
            <h2>{detail.closingTitle[locale]}</h2>
            <p>{detail.closingDescription[locale]}</p>
          </div>
          <Link className="service-detail-cta-link" href={`/${locale}${detail.ctaHref}`}>
            {detail.ctaLabel[locale]} <ArrowUpLeft size={18}/>
          </Link>
        </section>
      </div>
    </article>
  );
}
