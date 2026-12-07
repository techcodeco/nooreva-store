'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, CreditCard, MapPin, PackageCheck, Tag, Truck } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import { mockProducts } from '@/data/mock/products';
import { formatToman } from '@/lib/format';
import { CustomSelect } from '@/components/ui/custom-select';

type SavedDeliveryAddress = {
  id: string; title: string; recipient: string; phone: string; province: string; city: string;
  address: string; postalCode: string; coordinates: { lat: number; lng: number } | null; isDefault: boolean;
};
type ProfileContact = { firstName?: string; lastName?: string; phone?: string };
const ADDRESS_KEY = 'nooreva.dashboard.addresses.v1';
const PROFILE_KEY = 'nooreva.dashboard.profile.v1';
const NEW_ADDRESS = '__new_address__';

export function CheckoutView({ locale }: { locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';
  const cart = useAppSelector((state) => state.shopping.cart);
  const lines = useMemo(() => cart.map((line) => ({ line, product: mockProducts.find((product) => product.id === line.productId) })).filter((entry) => entry.product), [cart]);
  const subtotal = lines.reduce((sum, entry) => sum + (entry.product?.price ?? 0) * entry.line.quantity, 0);
  const [addresses, setAddresses] = useState<SavedDeliveryAddress[]>([]);
  const [addressesLoaded, setAddressesLoaded] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState(NEW_ADDRESS);
  const [recipientName, setRecipientName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [manualProvince, setManualProvince] = useState('');
  const [manualCity, setManualCity] = useState('');
  const [manualAddress, setManualAddress] = useState('');
  const [manualPostalCode, setManualPostalCode] = useState('');
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState(false);
  const [message, setMessage] = useState('');
  const [payment, setPayment] = useState('gateway');
  const [placed, setPlaced] = useState(false);

  useEffect(() => {
    try {
      const storedAddresses = window.localStorage.getItem(ADDRESS_KEY);
      const parsedAddresses = storedAddresses ? JSON.parse(storedAddresses) as SavedDeliveryAddress[] : [];
      const validAddresses = Array.isArray(parsedAddresses) ? parsedAddresses : [];
      setAddresses(validAddresses);
      const preferred = validAddresses.find((address) => address.isDefault) ?? validAddresses[0];
      if (preferred) {
        setSelectedAddressId(preferred.id);
        setRecipientName(preferred.recipient);
        setRecipientPhone(preferred.phone);
      } else {
        setSelectedAddressId(NEW_ADDRESS);
        const storedProfile = window.localStorage.getItem(PROFILE_KEY);
        const profile = storedProfile ? JSON.parse(storedProfile) as ProfileContact : {};
        setRecipientName([profile.firstName, profile.lastName].filter(Boolean).join(' '));
        setRecipientPhone(profile.phone ?? '');
      }
    } catch {
      setSelectedAddressId(NEW_ADDRESS);
    } finally {
      setAddressesLoaded(true);
    }
  }, []);

  const selectedAddress = addresses.find((address) => address.id === selectedAddressId);
  const addressOptions = [
    ...addresses.map((address) => ({ value: address.id, label: `${address.title}${address.isDefault ? (fa ? ' · پیش‌فرض' : ' · Default') : ''} — ${address.city}` })),
    { value: NEW_ADDRESS, label: fa ? 'آدرس جدید / وارد کردن دستی' : 'New address / Enter manually' },
  ];
  const manualAddressValid = Boolean(manualProvince.trim() && manualCity.trim() && manualAddress.trim() && manualPostalCode.trim());
  const shippingValid = Boolean(recipientName.trim() && recipientPhone.trim() && (selectedAddress || (selectedAddressId === NEW_ADDRESS && manualAddressValid)));

  const handleAddressChange = (nextId: string) => {
    setSelectedAddressId(nextId);
    setPlaced(false);
    const nextAddress = addresses.find((address) => address.id === nextId);
    if (nextAddress) {
      setRecipientName(nextAddress.recipient);
      setRecipientPhone(nextAddress.phone);
    } else {
      setRecipientName('');
      setRecipientPhone('');
    }
  };

  return <div className="page-wrap checkout-page" dir={fa ? 'rtl' : 'ltr'}>
    <header className="dashboard-page-heading checkout-page-heading">
      <div><span className="section-kicker">NOORÉVA / CHECKOUT</span><h1>{fa ? 'تکمیل سفارش' : 'Complete your order'}</h1><p>{fa ? 'اطلاعات تحویل و روش پرداخت را بررسی کن.' : 'Confirm your delivery details and payment preference.'}</p><p className="page-intro-quote">{fa ? 'رسیدن به انتخاب دلخواه، با یک پایان آرام کامل می‌شود.' : 'A considered choice deserves a calm and thoughtful finish.'}</p></div>
      <div className="checkout-step-mark"><span>02</span><small>{fa ? 'تسویه‌حساب' : 'CHECKOUT'}</small></div>
    </header>

    {lines.length === 0 ? <div className="cart-empty-panel"><span className="cart-empty-icon"><PackageCheck size={25}/></span><h2>{fa ? 'سبد خریدت خالی است' : 'Your bag is empty'}</h2><p>{fa ? 'برای تکمیل سفارش ابتدا محصولی به سبد خرید اضافه کن.' : 'Add a piece to your bag before checking out.'}</p><Link href={`/${locale}/eyewear`} className="button button-dark">{fa ? 'مشاهدهٔ مجموعه' : 'Explore the collection'}<ArrowLeft size={15}/></Link></div> : <div className="checkout-layout">
      <div className="checkout-steps">
        <section className="checkout-card checkout-delivery-card">
          <div className="checkout-card-heading"><span className="checkout-card-symbol"><MapPin size={17}/></span><div><span className="section-kicker">DELIVERY DETAILS</span><h2>{fa ? 'اطلاعات ارسال' : 'Delivery details'}</h2><p>{fa ? 'گیرنده و مقصد سفارش را مشخص کن.' : 'Choose where this order should be delivered.'}</p></div></div>
          <div className="checkout-form-grid">
            <label>{fa ? 'نام گیرنده' : 'Recipient name'}<input required value={recipientName} onChange={(event) => setRecipientName(event.target.value)} placeholder={fa ? 'نام و نام خانوادگی' : 'Full name'} autoComplete="name"/></label>
            <label>{fa ? 'شماره تلفن گیرنده' : 'Recipient phone'}<input required dir="ltr" inputMode="tel" value={recipientPhone} onChange={(event) => setRecipientPhone(event.target.value)} placeholder="09xxxxxxxxx" autoComplete="tel"/></label>
            <div className="checkout-address-select checkout-form-full"><label>{fa ? 'انتخاب نشانی تحویل' : 'Delivery address'}</label>{addressesLoaded ? <CustomSelect ariaLabel={fa ? 'انتخاب نشانی تحویل' : 'Choose delivery address'} value={selectedAddressId} onChange={handleAddressChange} options={addressOptions.length > 1 ? addressOptions : [{ value: NEW_ADDRESS, label: fa ? 'آدرس جدید / وارد کردن دستی' : 'New address / Enter manually' }]}/> : <div className="checkout-select-loading">{fa ? 'در حال خواندن آدرس‌های ذخیره‌شده…' : 'Loading saved addresses…'}</div>}</div>
            {selectedAddress ? <div className="checkout-selected-address checkout-form-full"><div className="checkout-selected-address-top"><span className="checkout-selected-pin"><MapPin size={16}/></span><div><strong>{selectedAddress.title}</strong>{selectedAddress.isDefault && <span className="checkout-default-address">{fa ? 'آدرس منتخب' : 'Preferred address'}</span>}</div><span className="checkout-address-check"><CheckCircle2 size={17}/></span></div><p>{[selectedAddress.province, selectedAddress.city, selectedAddress.address].filter(Boolean).join('، ')}</p><div className="checkout-selected-address-meta"><span>{fa ? 'کد پستی' : 'Postal code'}: <b dir="ltr">{selectedAddress.postalCode}</b></span>{selectedAddress.coordinates && <span dir="ltr">{selectedAddress.coordinates.lat.toFixed(5)}, {selectedAddress.coordinates.lng.toFixed(5)}</span>}</div><Link href={`/${locale}/dashboard#addresses`} className="checkout-edit-address">{fa ? 'مدیریت آدرس‌ها در داشبورد' : 'Manage addresses in dashboard'}<ArrowLeft size={13}/></Link></div> : <div className="checkout-manual-address checkout-form-full"><div className="checkout-manual-address-heading"><strong>{fa ? 'نشانی جدید' : 'New delivery address'}</strong><small>{fa ? 'جزئیات مقصد را وارد کن.' : 'Enter the delivery destination details.'}</small></div><div className="checkout-form-grid"><label>{fa ? 'استان' : 'Province'}<input required value={manualProvince} onChange={(event) => setManualProvince(event.target.value)} placeholder={fa ? 'استان' : 'Province'}/></label><label>{fa ? 'شهر' : 'City'}<input required value={manualCity} onChange={(event) => setManualCity(event.target.value)} placeholder={fa ? 'شهر' : 'City'}/></label><label className="checkout-form-full">{fa ? 'نشانی کامل' : 'Full address'}<textarea required rows={3} value={manualAddress} onChange={(event) => setManualAddress(event.target.value)} placeholder={fa ? 'خیابان، کوچه، پلاک، طبقه و واحد' : 'Street, building, floor and unit'}/></label><label>{fa ? 'کد پستی' : 'Postal code'}<input required dir="ltr" inputMode="numeric" value={manualPostalCode} onChange={(event) => setManualPostalCode(event.target.value.replace(/[^0-9۰-۹-]/g, ''))} placeholder="0000000000"/></label></div><p className="checkout-save-address-note">{fa ? 'برای ذخیره و استفادهٔ مجدد از این نشانی، آن را از بخش آدرس‌های داشبورد ثبت کن.' : 'Save this address from your dashboard address book to reuse it later.'}</p></div>}
          </div>
        </section>

        <section className="checkout-card checkout-discount-card">
          <div className="checkout-card-heading"><span className="checkout-card-symbol"><Tag size={17}/></span><div><span className="section-kicker">A LITTLE EXTRA</span><h2>{fa ? 'کد تخفیف' : 'Discount code'}</h2><p>{fa ? 'کد هدیه یا تخفیف خود را وارد کن.' : 'Enter a gift or discount code.'}</p></div></div>
          <div className="coupon-input coupon-input-refined"><input value={code} onChange={(event) => { setCode(event.target.value); setApplied(false); setMessage(''); }} placeholder={fa ? 'کد تخفیف را وارد کنید' : 'Enter discount code'} aria-label={fa ? 'کد تخفیف' : 'Discount code'}/><button type="button" className="button button-outline" onClick={() => { setApplied(Boolean(code.trim())); setMessage(code.trim() ? (fa ? 'کد در نسخهٔ نمایشی شناسایی شد؛ محاسبهٔ واقعی فعال نیست.' : 'Demo code recognized; no actual discount is applied.') : (fa ? 'ابتدا کد را وارد کنید.' : 'Enter a code first.')); }}>{fa ? 'اعمال کد' : 'Apply code'}</button></div>{message && <p className={applied ? 'success-text' : 'muted'}>{message}</p>}
        </section>

        <section className="checkout-card checkout-payment-card">
          <div className="checkout-card-heading"><span className="checkout-card-symbol"><CreditCard size={17}/></span><div><span className="section-kicker">PAYMENT</span><h2>{fa ? 'روش پرداخت' : 'Payment method'}</h2><p>{fa ? 'روش پرداخت دلخواهت را انتخاب کن.' : 'Choose how you would like to pay.'}</p></div></div>
          <div className="payment-options payment-options-refined">
            <label className={payment === 'gateway' ? 'selected' : ''}>
              <input type="radio" name="payment" checked={payment === 'gateway'} onChange={() => setPayment('gateway')}/>
              <span className="payment-option-copy"><strong>{fa ? 'درگاه پرداخت' : 'Payment gateway'}</strong><small>{fa ? 'پرداخت آنلاین با کارت بانکی' : 'Pay online with a bank card'}</small></span>
            </label>
            <label className={payment === 'wallet' ? 'selected' : ''}>
              <input type="radio" name="payment" checked={payment === 'wallet'} onChange={() => setPayment('wallet')}/>
              <span className="payment-option-copy"><strong>{fa ? 'کیف پول نوروا' : 'NOORÉVA wallet'}</strong><small>{fa ? 'استفاده از موجودی کیف پول حساب کاربری' : 'Use your account wallet balance'}</small></span>
            </label>
          </div>
        </section>
      </div>

      <aside className="cart-summary checkout-summary-refined"><span className="section-kicker">YOUR ORDER</span><h2>{fa ? 'خلاصهٔ سفارش' : 'Order summary'}</h2><div className="checkout-summary-items">{lines.map(({ line, product }) => product && <div className="checkout-summary-item" key={`${line.productId}-${line.variantId}`}><span className="checkout-summary-qty">{line.quantity.toLocaleString(fa ? 'fa-IR' : 'en-US')}×</span><span>{product.title[locale]}</span><strong>{formatToman(product.price * line.quantity, locale)}</strong></div>)}</div><div><span>{fa ? 'جمع محصولات' : 'Subtotal'}</span><strong>{formatToman(subtotal, locale)}</strong></div><div><span>{fa ? 'تخفیف' : 'Discount'}</span><span>{applied ? (fa ? 'نمایشی' : 'Demo') : '—'}</span></div><div className="summary-total"><span>{fa ? 'مبلغ نهایی' : 'Total'}</span><strong>{formatToman(subtotal, locale)}</strong></div><button type="button" className="button button-dark full checkout-place-order" onClick={() => setPlaced(true)} disabled={!lines.length || !shippingValid}><PackageCheck size={16}/>{fa ? 'ثبت نمایشی سفارش' : 'Place demo order'}</button>{placed && <div className="success-note"><CheckCircle2 size={16}/>{fa ? 'سفارش نمایشی تأیید شد؛ هیچ پرداخت یا سفارشی در سرور ثبت نشده است.' : 'Demo order confirmed. No payment or backend order was created.'}</div>}<p className="muted small">{!shippingValid ? (fa ? 'برای ادامه، اطلاعات گیرنده و نشانی تحویل را کامل کن.' : 'Complete recipient and delivery details to continue.') : (fa ? 'این مرحله نمایشی است و پرداخت واقعی انجام نمی‌شود.' : 'This is a frontend demo. No payment is processed.')}</p><Link href={`/${locale}/cart`} className="checkout-back-to-cart"><ArrowLeft size={13}/>{fa ? 'بازگشت به سبد خرید' : 'Back to your bag'}</Link></aside>
    </div>}
  </div>;
}
