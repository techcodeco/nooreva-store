'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Check, CircleHelp, KeyRound, LockKeyhole, Save, ShieldCheck, UserRound } from 'lucide-react';
import type { Locale } from '@/types';

type AdminProfileDraft = { name: string; email: string; phone: string };
const PROFILE_STORAGE_KEY = 'nooreva.admin.profile';
const defaultProfile = (fa: boolean): AdminProfileDraft => ({
  name: fa ? 'مدیر فروشگاه' : 'Store owner',
  email: 'admin@noreva.example',
  phone: ''
});

export function AdminProfile({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const [profile, setProfile] = useState<AdminProfileDraft>(() => defaultProfile(fa));
  const [profileSaved, setProfileSaved] = useState(false);
  const [profileError, setProfileError] = useState('');
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [passwordNotice, setPasswordNotice] = useState('');
  const [passwordError, setPasswordError] = useState('');

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as Partial<AdminProfileDraft>;
      setProfile({
        name: typeof saved.name === 'string' ? saved.name : defaultProfile(fa).name,
        email: typeof saved.email === 'string' ? saved.email : defaultProfile(fa).email,
        phone: typeof saved.phone === 'string' ? saved.phone : defaultProfile(fa).phone
      });
    } catch {
      setProfileError(fa ? 'اطلاعات ذخیره‌شدهٔ پروفایل قابل خواندن نیست.' : 'Saved profile details could not be read.');
    }
  }, [fa]);

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProfileError('');
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
      setProfileSaved(true);
    } catch {
      setProfileError(fa ? 'ذخیرهٔ اطلاعات در این مرورگر انجام نشد.' : 'The profile could not be saved in this browser.');
    }
  };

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

  return (
    <div className="admin-profile-page">
      <div className="admin-page-heading">
        <div><span className="section-kicker">ACCOUNT / PROFILE</span><h1>{fa ? 'پروفایل کاربری' : 'My profile'}</h1><p>{fa ? 'اطلاعات حساب مالک فروشگاه و تنظیمات امنیتی را مدیریت کن.' : 'Manage the store owner profile and account security.'}</p></div>
        <span className="admin-profile-owner-tag"><ShieldCheck size={15}/>{fa ? 'مالک فروشگاه' : 'Store owner'}</span>
      </div>

      <div className="admin-profile-grid">
        <section className="admin-card admin-profile-card">
          <div className="admin-profile-card-heading"><span className="admin-profile-section-icon"><UserRound size={19}/></span><div><h2>{fa ? 'اطلاعات حساب' : 'Account details'}</h2><p>{fa ? 'مشخصات نمایشی حساب مدیریت.' : 'Administrator account details.'}</p></div></div>
          <form className="admin-profile-form" onSubmit={saveProfile}>
            <label>{fa ? 'نام و نام خانوادگی' : 'Full name'}<input required value={profile.name} onChange={(event) => { setProfile({ ...profile, name: event.target.value }); setProfileSaved(false); }} autoComplete="name"/></label>
            <label>Email<input required type="email" dir="ltr" value={profile.email} onChange={(event) => { setProfile({ ...profile, email: event.target.value }); setProfileSaved(false); }} autoComplete="email"/></label>
            <label>{fa ? 'شماره موبایل' : 'Mobile number'}<input type="tel" dir="ltr" value={profile.phone} onChange={(event) => { setProfile({ ...profile, phone: event.target.value }); setProfileSaved(false); }} autoComplete="tel" placeholder={fa ? 'اختیاری' : 'Optional'}/></label>
            {profileError && <p className="admin-profile-error" role="alert">{profileError}</p>}
            <div className="admin-profile-form-actions"><button type="submit" className="button button-dark"><Save size={15}/>{fa ? 'ذخیره اطلاعات' : 'Save profile'}</button>{profileSaved && <span className="admin-profile-success"><Check size={15}/>{fa ? 'ذخیره شد' : 'Saved'}</span>}</div>
          </form>
        </section>

        <section className="admin-card admin-security-card">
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
        </section>
      </div>
      <p className="admin-profile-footnote"><ShieldCheck size={14}/>{fa ? 'این پروفایل در نسخهٔ فعلی نمایشی است؛ اطلاعات پروفایل در همین مرورگر ذخیره می‌شود و تغییر واقعی رمز پس از اتصال Backend و سرویس احراز هویت فعال خواهد شد.' : 'This profile is currently a demo. Profile details are stored in this browser; real password updates require the backend and authentication service.'}</p>
    </div>
  );
}
