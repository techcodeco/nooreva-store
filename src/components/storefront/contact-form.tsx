'use client';
import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { CustomSelect } from '@/components/ui/custom-select';

export function ContactForm({ locale }: { locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';
  const [sent, setSent] = useState(false);
  const [subject, setSubject] = useState('product');
  return (
    <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
      <span className="section-kicker">WRITE TO US</span>
      <h2>{fa ? 'پیامت را برای ما بنویس' : 'Send us a note'}</h2>
      <label>{fa ? 'نام' : 'Name'}<input required placeholder={fa ? 'نام شما' : 'Your name'}/></label>
      <label>{fa ? 'ایمیل' : 'Email'}<input required type="email" placeholder="name@example.com"/></label>
      <div className="contact-select-field"><span>{fa ? 'موضوع' : 'Subject'}</span><CustomSelect ariaLabel={fa ? 'موضوع پیام' : 'Message subject'} value={subject} onChange={setSubject} options={[{value:'product',label:fa?'پرسش درباره محصول':'Product question'},{value:'order',label:fa?'سفارش':'Order'},{value:'collaboration',label:fa?'همکاری':'Collaboration'}]}/></div>
      <label>{fa ? 'پیام' : 'Message'}<textarea required rows={5} placeholder={fa ? 'چطور می‌توانیم کمک کنیم؟' : 'How can we help?'}/></label>
      {sent && <div className="success-note"><CheckCircle2 size={16}/>{fa ? 'پیام نمایشی ثبت شد؛ ارسال واقعی در این نسخه فعال نیست.' : 'Demo message captured; delivery is not enabled.'}</div>}
      <button className="button button-dark" type="submit"><Send size={16}/>{fa ? 'ثبت پیام' : 'Send message'}</button>
    </form>
  );
}
