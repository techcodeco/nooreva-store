'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { ArrowUpLeft, KeyRound, Mail, ShieldCheck } from 'lucide-react';
import type { Locale } from '@/types';

export function ForgotPasswordPanel({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="forgot-password-page page-wrap" dir={fa ? 'rtl' : 'ltr'}>
      <div className="forgot-password-card">
        <span className="forgot-password-mark"><KeyRound size={22}/></span>
        <span className="section-kicker">NOORÉVA / ACCOUNT RECOVERY</span>
        <h1>{fa ? 'بازیابی رمز عبور' : 'Reset your password'}</h1>
        <p>{fa ? 'ایمیلی که با آن حساب ساخته‌ای وارد کن تا مراحل بازیابی را دنبال کنی.' : 'Enter the email associated with your account to continue the recovery process.'}</p>
        <form onSubmit={submit}>
          <label>{fa ? 'آدرس ایمیل' : 'Email address'}<span className="forgot-password-input"><Mail size={16}/><input required type="email" dir="ltr" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" placeholder="name@example.com"/></span></label>
          <button className="button button-dark full" type="submit">{fa ? 'ارسال درخواست بازیابی' : 'Request password reset'} <ArrowUpLeft size={16}/></button>
        </form>
        {submitted && <p className="forgot-password-demo-note" role="status"><ShieldCheck size={15}/>{fa ? 'درخواست در محیط نمایشی ثبت شد؛ ارسال ایمیل واقعی پس از اتصال سرویس احراز هویت فعال می‌شود.' : 'Demo request recorded. Real email delivery will be available after authentication is connected.'}</p>}
        <Link className="forgot-password-back" href={`/${locale}/login`}>{fa ? 'بازگشت به ورود' : 'Back to sign in'}</Link>
      </div>
    </div>
  );
}
