'use client';

import Link from 'next/link';
import Image from 'next/image';
import { CustomSelect } from '@/components/ui/custom-select';
import { useEffect, useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import { mockOrders } from '@/data/mock/content';
import { mockProducts } from '@/data/mock/products';
import { formatToman } from '@/lib/format';
import { Heart, Package, Wallet, MapPin, MessageSquare, UserRound, LogOut, Save, Pencil, CheckCircle2 } from 'lucide-react';

export function AccountDashboard({ locale }: { locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';
  const state = useAppSelector((store) => store.shopping);
  const wished = mockProducts.filter((product) => state.wishlist.includes(product.id));
  const [gender, setGender] = useState('');
  useEffect(() => {
    const savedGender = window.localStorage.getItem('nooreva.profile.gender');
    if (savedGender === 'women' || savedGender === 'men' || savedGender === 'other') setGender(savedGender);
  }, []);
  const [profileEditing, setProfileEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [addressLabel, setAddressLabel] = useState('خانه');
  const [address, setAddress] = useState('');
  const [addressOpen, setAddressOpen] = useState(false);

  return <div className="page-wrap account-page">
    <div className="page-hero compact"><span className="section-kicker">MY NOORÉVA</span><h1>{fa ? 'حساب من' : 'My account'}</h1><p>{fa ? 'فضای شخصی تو برای مدیریت انتخاب‌ها و سفارش‌ها.' : 'Your personal space for orders, details and saved pieces.'}</p></div>
    <div className="account-welcome"><div className="account-avatar">N</div><div><span className="muted small">{fa ? 'خوش آمدی' : 'Welcome back'}</span><h2>{fa ? 'کاربر نوروا' : 'NOORÉVA Guest'}</h2><p>{fa ? 'حساب نمایشی · ترجیح جنسیت در همین مرورگر ذخیره می‌شود.' : 'Demo profile · gender preference is saved in this browser.'}</p></div><Link className="button button-outline" href={`/${locale}/login`}><LogOut size={15}/>{fa ? 'خروج نمایشی' : 'Sign out'}</Link></div>
    <div className="account-grid">
      <section className="account-panel account-profile-panel" id="profile">
        <div className="panel-heading"><h3><UserRound size={18}/>{fa ? 'اطلاعات پروفایل' : 'Profile details'}</h3><button className="text-link-button" onClick={() => { setProfileEditing((value) => !value); setSaved(false); }}><Pencil size={14}/>{profileEditing ? (fa ? 'بستن ویرایش' : 'Close editing') : (fa ? 'ویرایش' : 'Edit')}</button></div>
        {profileEditing ? <div className="profile-edit-form"><label>{fa ? 'نام و نام خانوادگی' : 'Full name'}<input defaultValue={fa ? 'کاربر نوروا' : 'NOORÉVA Guest'}/></label><div className="account-select-field"><span>{fa ? 'جنسیت (اختیاری)' : 'Gender (optional)'}</span><CustomSelect ariaLabel={fa ? 'جنسیت' : 'Gender'} value={gender} onChange={setGender} options={[{value:'',label:fa?'انتخاب نشده':'Not selected'},{value:'women',label:fa?'زن':'Woman'},{value:'men',label:fa?'مرد':'Man'},{value:'other',label:fa?'سایر / ترجیح می‌دهم اعلام نکنم':'Other / Prefer not to say'}]}/></div><button className="button button-dark" onClick={() => { if (gender) window.localStorage.setItem('nooreva.profile.gender', gender); else { window.localStorage.removeItem('nooreva.profile.gender'); window.localStorage.removeItem('nooreva.finder.gender'); } setSaved(true); setProfileEditing(false); }}><Save size={15}/>{fa ? 'ذخیره نمایشی' : 'Save demo profile'}</button>{saved && <p className="success-text"><CheckCircle2 size={14}/>{fa ? 'تغییرات نمایشی اعمال شد.' : 'Demo profile updated.'}</p>}</div> : <div className="profile-summary"><div><small>{fa ? 'نام' : 'Name'}</small><strong>{fa ? 'کاربر نوروا' : 'NOORÉVA Guest'}</strong></div><div><small>{fa ? 'جنسیت انتخاب‌شده' : 'Selected gender'}</small><strong>{gender === 'women' ? (fa ? 'زن' : 'Woman') : gender === 'men' ? (fa ? 'مرد' : 'Man') : gender === 'other' ? (fa ? 'سایر' : 'Other') : (fa ? 'هنوز انتخاب نشده' : 'Not selected')}</strong></div><p className="muted small">{fa ? 'این انتخاب برای پیشنهادهای Smart Eyewear Finder استفاده می‌شود.' : 'This preference is used by the Smart Eyewear Finder demo.'}</p></div>}
      </section>
      <section className="account-panel account-orders-panel"><div className="panel-heading"><h3><Package size={18}/>{fa ? 'آخرین سفارش‌ها' : 'Recent orders'}</h3><Link href="#orders">{fa ? 'مشاهده همه' : 'View all'}</Link></div><div className="simple-table"><div className="table-head"><span>{fa ? 'شماره سفارش' : 'Order'}</span><span>{fa ? 'وضعیت' : 'Status'}</span><span>{fa ? 'مبلغ' : 'Total'}</span></div>{mockOrders.slice(0, 4).map((order) => <div className="table-row" key={order.id}><strong>{order.id}</strong><span className="status-pill">{order.status}</span><strong>{formatToman(order.total, locale)}</strong></div>)}</div></section>
      <section className="account-panel account-shortcuts"><h3>{fa ? 'دسترسی سریع' : 'Quick access'}</h3><div className="shortcut-grid"><a href="#profile"><UserRound/>{fa ? 'پروفایل' : 'Profile'}</a><a href="#wallet"><Wallet/>{fa ? 'کیف پول' : 'Wallet'}</a><a href="#addresses"><MapPin/>{fa ? 'آدرس‌ها' : 'Addresses'}</a><a href="#wishlist"><Heart/>{fa ? 'علاقه‌مندی' : 'Wishlist'}</a><a href="#reviews"><MessageSquare/>{fa ? 'نظرات من' : 'My reviews'}</a></div></section>
      <section className="account-panel wishlist-panel" id="wishlist"><div className="panel-heading"><h3><Heart size={18}/>{fa ? 'علاقه‌مندی‌های من' : 'Wishlist'}</h3></div>{wished.length ? <div className="product-grid">{wished.slice(0, 2).map((product) => <div className="wishlist-mini" key={product.id}><Image src={product.images[0]} alt={product.title[locale]} width={65} height={65} sizes="65px"/><div><strong>{product.title[locale]}</strong><span>{formatToman(product.price, locale)}</span></div></div>)}</div> : <p className="muted">{fa ? 'هنوز محصولی ذخیره نکرده‌ای.' : 'No saved products yet.'}</p>}</section>
      <section className="account-panel" id="wallet"><h3><Wallet size={18}/>{fa ? 'کیف پول' : 'Wallet'}</h3><div className="wallet-balance"><span>{fa ? 'موجودی نمایشی' : 'Demo balance'}</span><strong>{formatToman(2500000, locale)}</strong><button className="button button-outline">{fa ? 'افزایش موجودی' : 'Add funds'}</button></div></section>
      <section className="account-panel" id="addresses"><div className="panel-heading"><h3><MapPin size={18}/>{fa ? 'آدرس‌های من' : 'Saved addresses'}</h3><button className="text-link-button" onClick={() => setAddressOpen((value) => !value)}>{fa ? 'افزودن آدرس' : 'Add address'}</button></div>{address && <div className="address-preview"><strong>{addressLabel}</strong><p>{address}</p></div>}{addressOpen && <div className="profile-edit-form"><label>{fa ? 'عنوان آدرس' : 'Address label'}<input value={addressLabel} onChange={(event) => setAddressLabel(event.target.value)}/></label><label>{fa ? 'نشانی' : 'Address'}<textarea rows={3} value={address} onChange={(event) => setAddress(event.target.value)} placeholder={fa ? 'استان، شهر، خیابان، پلاک و واحد' : 'City, street, building and unit'}/></label><button className="button button-dark" onClick={() => setAddressOpen(false)}>{fa ? 'ثبت نمایشی آدرس' : 'Save demo address'}</button></div>}{!address && !addressOpen && <p className="muted small">{fa ? 'هنوز آدرسی اضافه نشده است.' : 'No saved address yet.'}</p>}</section>
    </div>
    <p className="muted small account-demo-note">{fa ? 'تمام اطلاعات حساب، کیف پول، سفارش‌ها و آدرس‌ها در این نسخه صرفاً نمایشی هستند.' : 'Account, wallet, order and address information is demo-only in this frontend version.'}</p>
  </div>;
}
