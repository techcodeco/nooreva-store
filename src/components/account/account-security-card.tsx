'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { CircleHelp, KeyRound, LockKeyhole, ShieldCheck } from 'lucide-react';
import type { Locale } from '@/types';

export function AccountSecurityCard({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [passwordNotice, setPasswordNotice] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const updatePassword = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPasswordNotice('');
    setPasswordError('');
    if (!passwords.current || !passwords.next || !passwords.confirm) {
      setPasswordError(fa ? 'هر سه فیلد رمز عبور را تکمیل کن.' : 'Complete all three password fields.');
      return;
    }
    if (passwords.next.length < 8) {
      setPasswordError(fa ? 'رمز عبور جدید باید حداقل ۸ کاراکتر داشته باشد.' : 'The new password must contain at least 8 characters.');
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setPasswordError(fa ? 'تکرار رمز عبور با رمز جدید یکسان نیست.' : 'The new password and confirmation do not match.');
      return;
    }
    setPasswords({ current: '', next: '', confirm: '' });
    setPasswordNotice(fa
      ? 'فرم تغییر رمز بررسی شد؛ ثبت رمز واقعی پس از اتصال سرویس احراز هویت انجام می‌شود.'
      : 'The password form is valid. A real password change will be available after authentication is connected.');
  };

  return <section className="dashboard-panel admin-security-card account-security-card">
    <div className="admin-profile-card-heading"><span className="admin-profile-section-icon"><LockKeyhole size={19}/></span><div><h2>{fa ? 'امنیت حساب' : 'Account security'}</h2><p>{fa ? 'برای تغییر رمز عبور، هر سه فیلد را وارد کن.' : 'Fill in all three fields to change your password.'}</p></div></div>
    <form className="admin-profile-form" onSubmit={updatePassword}>
      <label>{fa ? 'رمز عبور فعلی' : 'Current password'}<input required type="password" autoComplete="current-password" value={passwords.current} onChange={(event) => setPasswords({ ...passwords, current: event.target.value })} placeholder="••••••••"/></label>
      <label>{fa ? 'رمز عبور جدید' : 'New password'}<input required type="password" minLength={8} autoComplete="new-password" value={passwords.next} onChange={(event) => setPasswords({ ...passwords, next: event.target.value })} placeholder={fa ? 'حداقل ۸ کاراکتر' : 'At least 8 characters'}/></label>
      <label>{fa ? 'تکرار رمز عبور جدید' : 'Confirm new password'}<input required type="password" minLength={8} autoComplete="new-password" value={passwords.confirm} onChange={(event) => setPasswords({ ...passwords, confirm: event.target.value })} placeholder="••••••••"/></label>
      <div className="admin-forgot-password-row"><Link href={`/${locale}/forgot-password`}><CircleHelp size={14}/>{fa ? 'رمز عبورت را فراموش کرده‌ای؟' : 'Forgot your password?'}</Link><span><KeyRound size={13}/>{fa ? 'حداقل ۸ کاراکتر' : '8+ characters'}</span></div>
      {passwordError && <p className="admin-profile-error" role="alert">{passwordError}</p>}
      {passwordNotice && <p className="admin-profile-demo-note" role="status">{passwordNotice}</p>}
      <div className="admin-profile-form-actions"><button type="submit" className="button button-dark"><ShieldCheck size={15}/>{fa ? 'بررسی و تغییر رمز' : 'Validate password change'}</button></div>
    </form>
    <p className="admin-profile-footnote"><ShieldCheck size={14}/>{fa ? 'رمز عبور در این نسخه ذخیره نمی‌شود؛ تغییر واقعی رمز پس از اتصال سرویس احراز هویت فعال خواهد شد.' : 'Passwords are not stored in this demo. Real password changes require the authentication service.'}</p>
  </section>;
}
