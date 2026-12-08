'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowDownLeft, ArrowUpLeft, ArrowUpRight, Eye, Users, ShoppingBag, Wallet, Clock3, TrendingUp, Package, MessageSquare, CalendarDays } from 'lucide-react';
import { mockOrders } from '@/data/mock/content';
import { formatToman } from '@/lib/format';
import type { Locale } from '@/types';
import { CustomSelect } from '@/components/ui/custom-select';

type DashboardPeriod = 'week' | 'month' | 'quarter' | 'year';
type TrafficPoint = { fa: string; en: string; visitors: number };

type DashboardPeriodData = {
  periodFa: string;
  periodEn: string;
  visitors: number;
  pageViews: number;
  orders: number;
  revenue: number;
  change: [string, string, string, string];
  traffic: TrafficPoint[];
};

const dashboardPeriods: Record<DashboardPeriod, DashboardPeriodData> = {
  week: {
    periodFa: '۷ روز', periodEn: '7 days', visitors: 6420, pageViews: 17820, orders: 326, revenue: 282400000,
    change: ['+۸.۶٪', '+۶.۲٪', '+۴.۸٪', '+۹.۱٪'],
    traffic: [
      { fa: 'شنبه', en: 'Sat', visitors: 720 }, { fa: 'یکشنبه', en: 'Sun', visitors: 810 },
      { fa: 'دوشنبه', en: 'Mon', visitors: 760 }, { fa: 'سه‌شنبه', en: 'Tue', visitors: 940 },
      { fa: 'چهارشنبه', en: 'Wed', visitors: 880 }, { fa: 'پنجشنبه', en: 'Thu', visitors: 1060 },
      { fa: 'جمعه', en: 'Fri', visitors: 1250 },
    ],
  },
  month: {
    periodFa: 'ماه', periodEn: 'month', visitors: 24860, pageViews: 68420, orders: 1284, revenue: 1840000000,
    change: ['+۱۸.۴٪', '+۱۲.۸٪', '+۹.۲٪', '+۲۱.۶٪'],
    traffic: [
      { fa: 'روز ۱–۵', en: 'Days 1–5', visitors: 3900 },
      { fa: 'روز ۶–۱۰', en: 'Days 6–10', visitors: 4050 },
      { fa: 'روز ۱۱–۱۵', en: 'Days 11–15', visitors: 4210 },
      { fa: 'روز ۱۶–۲۰', en: 'Days 16–20', visitors: 3980 },
      { fa: 'روز ۲۱–۲۵', en: 'Days 21–25', visitors: 4350 },
      { fa: 'روز ۲۶–۳۰', en: 'Days 26–30', visitors: 4370 },
    ],
  },
  quarter: {
    periodFa: '۳ ماه', periodEn: '3 months', visitors: 73860, pageViews: 201420, orders: 3728, revenue: 5520000000,
    change: ['+۲۲.۱٪', '+۱۷.۳٪', '+۱۴.۵٪', '+۲۵.۲٪'],
    traffic: [
      { fa: 'روز ۱–۱۵', en: 'Days 1–15', visitors: 10800 },
      { fa: 'روز ۱۶–۳۰', en: 'Days 16–30', visitors: 11640 },
      { fa: 'روز ۳۱–۴۵', en: 'Days 31–45', visitors: 12020 },
      { fa: 'روز ۴۶–۶۰', en: 'Days 46–60', visitors: 12400 },
      { fa: 'روز ۶۱–۷۵', en: 'Days 61–75', visitors: 13100 },
      { fa: 'روز ۷۶–۹۰', en: 'Days 76–90', visitors: 13900 },
    ],
  },
  year: {
    periodFa: '۱۲ ماه', periodEn: '12 months', visitors: 286400, pageViews: 792600, orders: 14280, revenue: 21840000000,
    change: ['+۳۱.۸٪', '+۲۷.۴٪', '+۲۲.۶٪', '+۳۶.۲٪'],
    traffic: [
      { fa: 'فروردین', en: 'Jan', visitors: 17400 }, { fa: 'اردیبهشت', en: 'Feb', visitors: 18900 },
      { fa: 'خرداد', en: 'Mar', visitors: 20600 }, { fa: 'تیر', en: 'Apr', visitors: 21800 },
      { fa: 'مرداد', en: 'May', visitors: 22800 }, { fa: 'شهریور', en: 'Jun', visitors: 23900 },
      { fa: 'مهر', en: 'Jul', visitors: 23000 }, { fa: 'آبان', en: 'Aug', visitors: 24200 },
      { fa: 'آذر', en: 'Sep', visitors: 24900 }, { fa: 'دی', en: 'Oct', visitors: 26000 },
      { fa: 'بهمن', en: 'Nov', visitors: 27300 }, { fa: 'اسفند', en: 'Dec', visitors: 35600 },
    ],
  },
};

const periodOptions = (fa: boolean) => [
  { value: 'week', label: fa ? 'هفته گذشته' : 'Last week' },
  { value: 'month', label: fa ? 'ماه گذشته' : 'Last month' },
  { value: 'quarter', label: fa ? 'سه ماه گذشته' : 'Last 3 months' },
  { value: 'year', label: fa ? 'سال گذشته' : 'Last year' },
];

export function AdminDashboard({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const [period, setPeriod] = useState<DashboardPeriod>('month');
  const data = dashboardPeriods[period];
  const maxVisitors = Math.max(...data.traffic.map((item) => item.visitors));
  const metrics = useMemo(() => [
    { label: fa ? 'بازدیدکنندگان' : 'Visitors', value: data.visitors, change: data.change[0], icon: Users },
    { label: fa ? 'بازدید صفحات' : 'Page views', value: data.pageViews, change: data.change[1], icon: Eye },
    { label: fa ? 'سفارش‌ها' : 'Orders', value: data.orders, change: data.change[2], icon: ShoppingBag },
    { label: fa ? 'درآمد نمایشی' : 'Demo revenue', value: data.revenue, change: data.change[3], icon: Wallet, revenue: true },
  ], [data, fa]);

  return (
    <div className="admin-dashboard">
      <div className="admin-page-heading">
        <div><span className="section-kicker">OVERVIEW / NOORÉVA</span><h1>{fa ? 'داشبورد مدیریت' : 'Dashboard overview'}</h1><p>{fa ? 'نمایی از عملکرد فروشگاه و فعالیت‌های اخیر.' : 'A snapshot of store performance and recent activity.'}</p></div>
        <div className="admin-date-button admin-dashboard-period-control"><CalendarDays size={15}/><CustomSelect className="admin-dashboard-period-select" ariaLabel={fa ? 'بازه زمانی آمار داشبورد' : 'Dashboard statistics period'} value={period} onChange={(value) => setPeriod(value as DashboardPeriod)} options={periodOptions(fa)}/></div>
      </div>
      <div className="metric-grid">{metrics.map((metric) => <article className="metric-card" key={metric.label}><div className="metric-top"><span>{metric.label}</span><i><metric.icon size={18}/></i></div><strong>{metric.revenue ? formatToman(metric.value, locale) : metric.value.toLocaleString(fa ? 'fa-IR' : 'en-US')}</strong><div className="metric-foot"><span className="positive-change"><ArrowUpLeft size={13}/>{metric.change}</span><small>{fa ? 'در مقایسه با دوره قبل' : 'vs previous period'}</small></div></article>)}</div>
      <div className="analytics-grid">
        <section className="admin-card traffic-card">
          <div className="admin-card-heading"><div><h2>{fa ? 'نمای کلی بازدید' : 'Traffic overview'}</h2><p>{fa ? `روند بازدیدکنندگان در ${data.periodFa} اخیر · برای مشاهده مقدار روی ستون‌ها بروید.` : `Visitor trend across the last ${data.periodEn} · hover or focus a bar for details.`}</p></div><span className="chart-period-pill">{fa ? data.periodFa : data.periodEn}</span></div>
          <div className="chart-summary"><strong>{data.visitors.toLocaleString(fa ? 'fa-IR' : 'en-US')}</strong><span className="positive-change"><TrendingUp size={14}/> {data.change[0]}</span><small>{fa ? 'بازدیدکننده' : 'visitors'}</small></div>
          <div className="bar-chart" role="group" aria-label={fa ? 'نمودار تعاملی بازدیدکنندگان' : 'Interactive visitor chart'}>
            {data.traffic.map((item, index) => {
              const tooltip = `${fa ? item.fa : item.en}: ${item.visitors.toLocaleString(fa ? 'fa-IR' : 'en-US')} ${fa ? 'بازدید' : 'visitors'}`;
              const height = Math.max(12, Math.round(item.visitors / maxVisitors * 100));
              return <button type="button" key={`${period}-${item.en}`} className={`bar-column${index === data.traffic.length - 1 ? ' is-current' : ''}`} data-tooltip={tooltip} title={tooltip} aria-label={tooltip}>
                <span style={{ height: `${height}%` }}/><small>{fa ? item.fa : item.en}</small>
              </button>;
            })}
          </div>
          <div className="chart-foot"><span>{fa ? 'ابتدای دوره' : 'Start of period'}</span><span>{fa ? 'پایان دوره' : 'End of period'}</span></div>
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
