import Link from 'next/link';
import { ArrowDownLeft, ArrowUpLeft, ArrowUpRight, Eye, Users, ShoppingBag, Wallet, Clock3, TrendingUp, Package, MessageSquare, CalendarDays } from 'lucide-react';
import { mockOrders } from '@/data/mock/content';
import { formatToman } from '@/lib/format';
import type { Locale } from '@/types';

const traffic = [
  { fa: 'هفته ۱', en: 'Week 1', visitors: 1280, height: 38 },
  { fa: 'هفته ۲', en: 'Week 2', visitors: 1740, height: 52 },
  { fa: 'هفته ۳', en: 'Week 3', visitors: 1490, height: 44 },
  { fa: 'هفته ۴', en: 'Week 4', visitors: 2310, height: 69 },
  { fa: 'هفته ۵', en: 'Week 5', visitors: 1940, height: 58 },
  { fa: 'هفته ۶', en: 'Week 6', visitors: 2760, height: 82 },
  { fa: 'هفته ۷', en: 'Week 7', visitors: 2110, height: 62 },
  { fa: 'هفته ۸', en: 'Week 8', visitors: 2580, height: 77 },
  { fa: 'هفته ۹', en: 'Week 9', visitors: 3040, height: 91 },
  { fa: 'هفته ۱۰', en: 'Week 10', visitors: 2410, height: 72 },
  { fa: 'هفته ۱۱', en: 'Week 11', visitors: 2890, height: 86 },
  { fa: 'هفته ۱۲', en: 'Week 12', visitors: 3360, height: 100 }
];

export function AdminDashboard({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const metrics = [
    { label: fa ? 'بازدیدکنندگان' : 'Visitors', value: '۲۴,۸۶۰', enValue: '24,860', change: '+۱۸.۴٪', icon: Users },
    { label: fa ? 'بازدید صفحات' : 'Page views', value: '۶۸,۴۲۰', enValue: '68,420', change: '+۱۲.۸٪', icon: Eye },
    { label: fa ? 'سفارش‌ها' : 'Orders', value: '۱,۲۸۴', enValue: '1,284', change: '+۹.۲٪', icon: ShoppingBag },
    { label: fa ? 'درآمد نمایشی' : 'Demo revenue', value: '۱,۸۴۰,۰۰۰,۰۰۰', enValue: '1,840,000,000', change: '+۲۱.۶٪', icon: Wallet }
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-page-heading"><div><span className="section-kicker">OVERVIEW / NOORÉVA</span><h1>{fa ? 'داشبورد مدیریت' : 'Dashboard overview'}</h1><p>{fa ? 'نمایی از عملکرد فروشگاه و فعالیت‌های اخیر.' : 'A snapshot of store performance and recent activity.'}</p></div><button className="admin-date-button"><CalendarDays size={15}/>{fa ? '۳۰ روز گذشته' : 'Last 30 days'}</button></div>
      <div className="metric-grid">{metrics.map((metric) => <article className="metric-card" key={metric.label}><div className="metric-top"><span>{metric.label}</span><i><metric.icon size={18}/></i></div><strong>{fa ? metric.value : metric.enValue}</strong><div className="metric-foot"><span className="positive-change"><ArrowUpLeft size={13}/>{metric.change}</span><small>{fa ? 'در مقایسه با دوره قبل' : 'vs previous period'}</small></div></article>)}</div>
      <div className="analytics-grid">
        <section className="admin-card traffic-card">
          <div className="admin-card-heading"><div><h2>{fa ? 'نمای کلی بازدید' : 'Traffic overview'}</h2><p>{fa ? 'روند بازدیدکنندگان در ۱۲ بازه اخیر · برای مشاهده مقدار روی ستون‌ها بروید.' : 'Visitor trend across 12 periods · hover or focus a bar for details.'}</p></div><span className="chart-period-pill">{fa ? '۱۲ هفته' : '12 weeks'}</span></div>
          <div className="chart-summary"><strong>24,860</strong><span className="positive-change"><TrendingUp size={14}/> 18.4%</span><small>{fa ? 'بازدیدکننده' : 'visitors'}</small></div>
          <div className="bar-chart" role="group" aria-label={fa ? 'نمودار تعاملی بازدیدکنندگان' : 'Interactive visitor chart'}>
            {traffic.map((item, index) => {
              const tooltip = `${fa ? item.fa : item.en}: ${item.visitors.toLocaleString(fa ? 'fa-IR' : 'en-US')} ${fa ? 'بازدید' : 'visitors'}`;
              return <button type="button" key={item.en} className={`bar-column${index === traffic.length - 1 ? ' is-current' : ''}`} data-tooltip={tooltip} title={tooltip} aria-label={tooltip}>
                <span style={{ height: `${item.height}%` }}/><small>{(index + 1).toLocaleString(fa ? 'fa-IR' : 'en-US')}</small>
              </button>;
            })}
          </div>
          <div className="chart-foot"><span>{fa ? 'ابتدای دوره' : 'Start'}</span><span>{fa ? 'پایان دوره' : 'Current'}</span></div>
        </section>
        <section className="admin-card engagement-card"><div className="admin-card-heading"><div><h2>{fa ? 'تعامل کاربران' : 'Audience engagement'}</h2><p>{fa ? 'شاخص‌های تجربه کاربری' : 'Experience metrics'}</p></div></div><div className="engagement-row"><div><span>{fa ? 'میانگین زمان حضور' : 'Avg. session duration'}</span><strong>۰۴:۳۸</strong></div><Clock3 size={18}/></div><div className="engagement-row"><div><span>{fa ? 'نرخ تعامل' : 'Engagement rate'}</span><strong>۶۸.۴٪</strong></div><TrendingUp size={18}/></div><div className="engagement-row"><div><span>{fa ? 'نرخ خروج' : 'Bounce rate'}</span><strong>۳۱.۶٪</strong></div><ArrowDownLeft size={18}/></div><div className="engagement-row"><div><span>{fa ? 'نرخ تبدیل نمونه' : 'Demo conversion rate'}</span><strong>۳.۸٪</strong></div><ArrowUpRight size={18}/></div></section>
      </div>
      <div className="admin-bottom-grid">
        <section className="admin-card"><div className="admin-card-heading"><div><h2>{fa ? 'آخرین سفارش‌ها' : 'Recent orders'}</h2><p>{fa ? 'آخرین فعالیت‌های ثبت‌شده در داده نمونه' : 'Latest demo order activity'}</p></div><Link href={`/${locale}/admin/orders`} className="admin-link">{fa ? 'مشاهده همه' : 'View all'} <ArrowUpLeft size={14}/></Link></div><div className="simple-table admin-table"><div className="table-head"><span>{fa ? 'شناسه' : 'Order'}</span><span>{fa ? 'مشتری' : 'Customer'}</span><span>{fa ? 'وضعیت' : 'Status'}</span><span>{fa ? 'مبلغ' : 'Total'}</span></div>{mockOrders.slice(0, 4).map((order) => <div className="table-row" key={order.id}><strong>{order.id}</strong><span>{order.customer}</span><span className="status-pill">{order.status}</span><strong>{formatToman(order.total, locale)}</strong></div>)}</div></section>
        <section className="admin-card quick-stats"><div className="admin-card-heading"><div><h2>{fa ? 'خلاصه کاتالوگ' : 'Catalog snapshot'}</h2><p>{fa ? 'وضعیت محتوای فروشگاه' : 'Store content status'}</p></div></div><div className="quick-stat"><Package size={17}/><span>{fa ? 'محصولات منتشرشده' : 'Published products'}</span><strong>۸</strong></div><div className="quick-stat"><MessageSquare size={17}/><span>{fa ? 'نظرات در انتظار بررسی' : 'Reviews to moderate'}</span><strong>۶</strong></div><div className="quick-stat"><Eye size={17}/><span>{fa ? 'محصولات پربازدید' : 'Top viewed product'}</span><strong>{fa ? 'سولستیس' : 'Solstice'}</strong></div><Link href={`/${locale}/admin/products`} className="button button-outline full">{fa ? 'مدیریت محصولات' : 'Manage products'}</Link></section>
      </div>
      <div className="admin-demo-banner"><span><i/> {fa ? 'حالت نمایشی' : 'Demo mode'}</span><p>{fa ? 'تمام آمارهای این داشبورد نمونه هستند و از Analytics واقعی دریافت نمی‌شوند.' : 'All dashboard metrics are sample values and are not connected to real analytics.'}</p></div>
    </div>
  );
}
