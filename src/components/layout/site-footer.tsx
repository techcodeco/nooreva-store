'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Instagram, ArrowUpRight, Mail } from 'lucide-react';
export function SiteFooter({ locale }: { locale: 'fa'|'en' }) {
  const pathname = usePathname();
  if (pathname.includes('/admin')) return null;
  const fa = locale === 'fa';
  return <footer className="site-footer">
    <div className="footer-top">
      <div className="footer-brand"><div className="brand-word">N<span className="brand-glasses"><i/><i/></span>RÉVA</div><span className="brand-caption">LUXURY EYEWEAR</span><p>{fa ? 'انتخابی سنجیده از دنیای عینک، لنز و اکسسوری؛ با نگاهی به جزئیات.' : 'A considered edit of eyewear, lenses and essentials — with an eye for detail.'}</p></div>
      <div><h4>{fa ? 'کشف نوروا' : 'Discover'}</h4><Link href={`/${locale}/explore`}>{fa?'اکسپلور':'Explore'}</Link><Link href={`/${locale}/eyewear`}>{fa?'عینک':'Eyewear'}</Link><Link href={`/${locale}/contact-lenses`}>{fa?'لنز تماسی':'Contact lenses'}</Link><Link href={`/${locale}/accessories`}>{fa?'لوازم جانبی':'Accessories'}</Link><Link href={`/${locale}/lens-care`}>{fa?'مراقبت از لنز':'Lens care'}</Link><Link href={`/${locale}/brands`}>{fa?'برندها':'Brands'}</Link><Link href={`/${locale}/stands`}>{fa?'استندها':'Stands'}</Link><Link href={`/${locale}/services`}>{fa?'خدمات':'Services'}</Link><Link href={`/${locale}/virtual-store`}>{fa?'بوتیک مجازی':'Virtual boutique'}</Link><Link href={`/${locale}/find-your-frame`}>{fa?'پیدا کردن فریم':'Find your frame'}</Link></div>
      <div><h4>{fa ? 'خدمات مشتریان' : 'Client care'}</h4><Link href={`/${locale}/faq`}>FAQ</Link><Link href={`/${locale}/contact`}>{fa?'ارتباط با ما':'Contact us'}</Link><Link href={`/${locale}/privacy`}>{fa?'حریم خصوصی':'Privacy'}</Link><Link href={`/${locale}/terms`}>{fa?'قوانین':'Terms'}</Link><Link href={`/${locale}/account`}>{fa?'پیگیری سفارش':'Orders'}</Link><Link href={`/${locale}/journal`}>{fa?'مجله':'Journal'}</Link></div>
      <div className="newsletter-block"><h4>{fa ? 'نامه‌های نوروا' : 'Notes from NOORÉVA'}</h4><p>{fa ? 'برای دریافت گزیده‌ای از تازه‌ها و روایت‌های ما عضو شوید.' : 'A considered note on new arrivals, stories and eyewear.'}</p><form className="newsletter-form" onSubmit={(e)=>e.preventDefault()}><label className="sr-only" htmlFor="newsletter-email">{fa ? 'نشانی ایمیل' : 'Email address'}</label><input id="newsletter-email" type="email" autoComplete="email" placeholder={fa?'ایمیل شما':'Your email'} aria-label={fa ? 'ایمیل شما' : 'Your email'} dir="ltr"/><button type="submit" aria-label={fa ? 'عضویت' : 'Subscribe'}><ArrowUpRight size={17}/></button></form></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} NOORÉVA. {fa?'تمام حقوق محفوظ است.':'All rights reserved.'}</span><span className="footer-social"><Instagram size={16}/> <Mail size={16}/></span><span>{fa?'ساخته‌شده با توجه به جزئیات':'Made with an eye for detail'}</span></div>
  </footer>;
}
