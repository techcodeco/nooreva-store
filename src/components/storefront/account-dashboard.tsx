'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState, type FormEvent, type PointerEvent } from 'react';
import {
  ArrowUpRight, BadgeCheck, Bookmark, CalendarDays, Check, CheckCircle2,
  ChevronLeft, ChevronRight, CircleHelp, Edit3, Heart, LayoutDashboard,
  LogOut, MapPin, Package, Pencil, Plus, RefreshCw, Save, ShieldCheck,
  ShoppingBag, Trash2, UserRound, Wallet, X, LocateFixed,
} from 'lucide-react';
import { CustomSelect } from '@/components/ui/custom-select';
import { AccountSecurityCard } from '@/components/account/account-security-card';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addToCart } from '@/store/features/shopping/shoppingSlice';
import { mockOrders } from '@/data/mock/content';
import type { AdminOrderOverrides } from '@/data/mock/admin-orders';
import { ADMIN_ORDER_UPDATED_EVENT, readAdminOrderOverrides } from '@/lib/admin-orders';
import { mockProducts } from '@/data/mock/products';
import { formatToman } from '@/lib/format';

 type DashboardTab = 'overview' | 'orders' | 'later' | 'wishlist' | 'addresses' | 'profile';
 type Profile = { firstName: string; lastName: string; phone: string; email: string; gender: string };
 type Coordinates = { lat: number; lng: number };
 type SavedAddress = { id: string; title: string; recipient: string; phone: string; province: string; city: string; address: string; postalCode: string; coordinates: Coordinates | null; isDefault: boolean };
 type AddressDraft = Omit<SavedAddress, 'id' | 'isDefault'>;

const PROFILE_KEY = 'nooreva.dashboard.profile.v1';
const ADDRESS_KEY = 'nooreva.dashboard.addresses.v1';
const LATER_KEY = 'nooreva.dashboard.saved-later.v1';
const WALLET_KEY = 'nooreva.dashboard.wallet.v1';
const DEFAULT_MAP_CENTER = { lat: 35.6892, lng: 51.389 };
const INITIAL_PROFILE: Profile = { firstName: 'کاربر', lastName: 'نوروا', phone: '', email: '', gender: '' };
const EMPTY_ADDRESS: AddressDraft = { title: '', recipient: '', phone: '', province: '', city: '', address: '', postalCode: '', coordinates: null };

const readStorage = <T,>(key: string, fallback: T): T => {
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch { return fallback; }
};

function MoveMapIcon() { return <span aria-hidden="true" className="account-map-move-icon">↔</span>; }

function MapLocationPicker({ value, onChange, fa }: { value: Coordinates | null; onChange: (coords: Coordinates) => void; fa: boolean }) {
  const [center, setCenter] = useState<Coordinates>(value ?? DEFAULT_MAP_CENTER);
  const [zoom, setZoom] = useState(14);
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [geoMessage, setGeoMessage] = useState('');
  const selected = Boolean(value);

  useEffect(() => { if (value) setCenter(value); }, [value?.lat, value?.lng]);

  const latLngToWorld = (coords: Coordinates, level: number) => {
    const scale = 2 ** level;
    const latitude = Math.max(-85.05112878, Math.min(85.05112878, coords.lat));
    const sin = Math.sin(latitude * Math.PI / 180);
    return { x: ((coords.lng + 180) / 360) * scale, y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * scale };
  };
  const worldToLatLng = (x: number, y: number, level: number): Coordinates => {
    const scale = 2 ** level;
    const lng = (x / scale) * 360 - 180;
    const n = Math.PI - (2 * Math.PI * y) / scale;
    const lat = (180 / Math.PI) * Math.atan(Math.sinh(n));
    return { lat, lng };
  };
  const world = latLngToWorld(center, zoom);
  const baseX = Math.floor(world.x);
  const baseY = Math.floor(world.y);
  const tileCount = 2 ** zoom;
  const tileCells = [] as Array<{ x: number; y: number; left: number; top: number }>;
  for (let row = -2; row <= 2; row += 1) {
    for (let col = -2; col <= 2; col += 1) {
      const rawX = baseX + col;
      const tileX = ((rawX % tileCount) + tileCount) % tileCount;
      const tileY = baseY + row;
      if (tileY < 0 || tileY >= tileCount) continue;
      tileCells.push({ x: tileX, y: tileY, left: (rawX - world.x) * 256, top: (tileY - world.y) * 256 });
    }
  }

  const finishPan = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const nextOffset = { x: event.clientX - origin.x, y: event.clientY - origin.y };
    setDragging(false);
    if (Math.abs(nextOffset.x) > 3 || Math.abs(nextOffset.y) > 3) {
      const shifted = worldToLatLng(world.x - nextOffset.x / 256, world.y - nextOffset.y / 256, zoom);
      setCenter(shifted);
      onChange(shifted);
    }
    setDrag({ x: 0, y: 0 });
  };

  const locateMe = () => {
    setGeoMessage('');
    if (!navigator.geolocation) { setGeoMessage(fa ? 'مرورگر از موقعیت‌یابی پشتیبانی نمی‌کند.' : 'Geolocation is not supported by this browser.'); return; }
    navigator.geolocation.getCurrentPosition((position) => {
      const coords = { lat: position.coords.latitude, lng: position.coords.longitude };
      setCenter(coords); onChange(coords); setGeoMessage(fa ? 'موقعیت فعلی انتخاب شد.' : 'Current location selected.');
    }, () => setGeoMessage(fa ? 'دسترسی به موقعیت ممکن نشد؛ مجوز مرورگر را بررسی کن.' : 'Could not access your location. Check browser permissions.'), { enableHighAccuracy: true, timeout: 10000 });
  };

  const changeZoom = (nextZoom: number) => {
    const bounded = Math.max(3, Math.min(18, nextZoom));
    setZoom(bounded); setDrag({ x: 0, y: 0 });
  };

  return <section className="account-map-picker" aria-label={fa ? 'انتخاب موقعیت تحویل' : 'Delivery location picker'}>
    <div className="account-map-toolbar">
      <div className="account-map-toolbar-copy"><span className="account-map-eyebrow">{fa ? 'DELIVERY LOCATION' : 'DELIVERY LOCATION'}</span><strong>{fa ? 'موقعیت دقیق روی نقشه' : 'Pin an exact location'}</strong><small>{fa ? 'نقشه را جابه‌جا کن تا نشانگر روی نقطهٔ تحویل قرار بگیرد.' : 'Move the map beneath the pin to set your delivery point.'}</small></div>
      <button type="button" className="map-locate-button" onClick={locateMe}><LocateFixed size={16}/>{fa ? 'موقعیت من' : 'Use my location'}<ArrowUpRight size={13}/></button>
    </div>
    <div className={`account-map-canvas ${dragging ? 'is-dragging' : ''}`} onPointerDown={(event) => { setDragging(true); setOrigin({ x: event.clientX, y: event.clientY }); event.currentTarget.setPointerCapture(event.pointerId); }} onPointerMove={(event) => { if (dragging) setDrag({ x: event.clientX - origin.x, y: event.clientY - origin.y }); }} onPointerUp={finishPan} onPointerCancel={finishPan} role="application" aria-label={fa ? 'نقشهٔ انتخاب موقعیت' : 'Location selection map'}>
      <div className="account-map-tiles" style={{ transform: `translate(${drag.x}px, ${drag.y}px)` }}>
        {tileCells.map((tile) => <img key={`${zoom}-${tile.x}-${tile.y}`} draggable={false} alt="" src={`https://basemaps.cartocdn.com/rastertiles/voyager/${zoom}/${tile.x}/${tile.y}.png`} style={{ left: `calc(50% + ${tile.left}px - 128px)`, top: `calc(50% + ${tile.top}px - 128px)` }}/>) }
      </div>
      <div className="account-map-map-label"><MapPin size={12}/>{fa ? 'نقطهٔ تحویل' : 'DELIVERY PIN'}</div>
      <div className="account-map-crosshair" aria-hidden="true"><span><MapPin size={34}/></span><i/></div>
      <div className="account-map-zoom"><button type="button" onPointerDown={(event) => event.stopPropagation()} onClick={(event) => { event.stopPropagation(); changeZoom(zoom + 1); }} aria-label={fa ? 'بزرگ‌نمایی' : 'Zoom in'}>+</button><button type="button" onPointerDown={(event) => event.stopPropagation()} onClick={(event) => { event.stopPropagation(); changeZoom(zoom - 1); }} aria-label={fa ? 'کوچک‌نمایی' : 'Zoom out'}>−</button></div>
      <span className="account-map-drag-hint"><MoveMapIcon/>{fa ? 'برای تنظیم موقعیت، نقشه را بکش' : 'Drag the map to adjust the pin'}</span>
      <a className="account-map-attribution" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors · © CARTO</a>
    </div>
    <div className="account-map-coordinate-row"><span className={selected ? 'is-selected' : ''}><MapPin size={14}/>{selected ? (fa ? 'موقعیت انتخاب شد' : 'Location selected') : (fa ? 'هنوز موقعیتی انتخاب نشده' : 'No location selected')}</span>{selected ? <code dir="ltr">{value!.lat.toFixed(5)}, {value!.lng.toFixed(5)}</code> : <small>{fa ? 'پس از انتخاب، مختصات اینجا ثبت می‌شود.' : 'Coordinates appear here after selecting a point.'}</small>}</div>
    {geoMessage && <p className="account-map-message">{geoMessage}</p>}
  </section>;
}

function ProductMiniCard({ product, locale, action, actionLabel, secondary, onSecondary }: { product: (typeof mockProducts)[number]; locale: 'fa' | 'en'; action: () => void; actionLabel: string; secondary?: string; onSecondary?: () => void }) {
  const firstVariant = product.variants[0];
  return <article className="dashboard-product-card">
    <Link href={`/${locale}/product/${product.slug}`} className="dashboard-product-image"><Image src={product.images[0]} alt={product.title[locale]} fill sizes="(max-width: 650px) 42vw, 180px"/></Link>
    <div className="dashboard-product-copy"><small>{product.brandName}</small><Link href={`/${locale}/product/${product.slug}`}><strong>{product.title[locale]}</strong></Link><b>{formatToman(product.price, locale)}</b><div className="dashboard-product-actions"><button type="button" onClick={action}>{actionLabel}</button>{secondary && onSecondary && <button type="button" className="secondary" onClick={onSecondary}>{secondary}</button>}</div></div>
    <span className="dashboard-product-sku">{firstVariant?.sku ?? 'NOORÉVA'}</span>
  </article>;
}

export function AccountDashboard({ locale }: { locale: 'fa' | 'en' }) {
  const fa = locale === 'fa';
  const dispatch = useAppDispatch();
  const shopping = useAppSelector((store) => store.shopping);
  const wished = useMemo(() => mockProducts.filter((product) => shopping.wishlist.includes(product.id)), [shopping.wishlist]);
  const [tab, setTab] = useState<DashboardTab>('overview');
  const localizedProfileSeed: Profile = { ...INITIAL_PROFILE, firstName: fa ? 'کاربر' : 'NOORÉVA', lastName: fa ? 'نوروا' : 'Guest' };
  const [profile, setProfile] = useState<Profile>(localizedProfileSeed);
  const [profileDraft, setProfileDraft] = useState<Profile>(localizedProfileSeed);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [addressDraft, setAddressDraft] = useState<AddressDraft>(EMPTY_ADDRESS);
  const [addressEditorOpen, setAddressEditorOpen] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [savedForLater, setSavedForLater] = useState<string[]>([]);
  const [walletBalance, setWalletBalance] = useState(2500000);
  const [topUpOpen, setTopUpOpen] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState('1000000');
  const [walletMessage, setWalletMessage] = useState('');
  const [profileMessage, setProfileMessage] = useState('');
  const [orderFilter, setOrderFilter] = useState<'all' | 'active' | 'delivered' | 'returned' | 'cancelled'>('all');
  const [orderPage, setOrderPage] = useState(0);
  const [notice, setNotice] = useState('');
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [adminOrderOverrides, setAdminOrderOverrides] = useState<AdminOrderOverrides>({});

  useEffect(() => {
    const localizedInitial: Profile = { ...INITIAL_PROFILE, firstName: fa ? 'کاربر' : 'NOORÉVA', lastName: fa ? 'نوروا' : 'Guest' };
    const loadedProfile = readStorage<Profile>(PROFILE_KEY, localizedInitial);
    const oldGender = window.localStorage.getItem('nooreva.profile.gender') ?? '';
    const profileWithGender = { ...loadedProfile, gender: loadedProfile.gender || oldGender };
    setProfile(profileWithGender); setProfileDraft(profileWithGender);
    setAddresses(readStorage<SavedAddress[]>(ADDRESS_KEY, []));
    setSavedForLater(readStorage<string[]>(LATER_KEY, []));
    setWalletBalance(readStorage<number>(WALLET_KEY, 2500000));
    const syncOrderOverrides = () => setAdminOrderOverrides(readAdminOrderOverrides());
    syncOrderOverrides();
    window.addEventListener(ADMIN_ORDER_UPDATED_EVENT, syncOrderOverrides);
    window.addEventListener('storage', syncOrderOverrides);
    const hash = window.location.hash.replace('#', '') as DashboardTab;
    if (['overview', 'orders', 'later', 'wishlist', 'addresses', 'profile'].includes(hash)) setTab(hash);
    return () => {
      window.removeEventListener(ADMIN_ORDER_UPDATED_EVENT, syncOrderOverrides);
      window.removeEventListener('storage', syncOrderOverrides);
    };
  }, []);

  useEffect(() => {
    if (!logoutConfirmOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLogoutConfirmOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [logoutConfirmOpen]);

  const confirmSignOut = () => {
    setLogoutConfirmOpen(false);
    window.location.assign(`/${locale}/login`);
  };

  const setSavedIds = (next: string[]) => { setSavedForLater(next); window.localStorage.setItem(LATER_KEY, JSON.stringify(next)); };
  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProfile(profileDraft); window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profileDraft));
    if (profileDraft.gender) { window.localStorage.setItem('nooreva.profile.gender', profileDraft.gender); window.localStorage.setItem('nooreva.finder.gender', profileDraft.gender); }
    else { window.localStorage.removeItem('nooreva.profile.gender'); window.localStorage.removeItem('nooreva.finder.gender'); }
    setProfileMessage(fa ? 'اطلاعات پروفایل در این مرورگر ذخیره شد.' : 'Profile details saved in this browser.');
    setTab('overview'); window.history.replaceState(null, '', `${window.location.pathname}#overview`);
  };

  const startAddressEdit = (address?: SavedAddress) => {
    setEditingAddressId(address?.id ?? null);
    setAddressDraft(address ? { title: address.title, recipient: address.recipient, phone: address.phone, province: address.province, city: address.city, address: address.address, postalCode: address.postalCode, coordinates: address.coordinates } : EMPTY_ADDRESS);
    setAddressEditorOpen(true);
  };
  const saveAddress = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const entry: SavedAddress = { ...addressDraft, id: editingAddressId ?? `addr-${Date.now()}`, isDefault: addresses.length === 0 || Boolean(addresses.find((item) => item.id === editingAddressId)?.isDefault) };
    const next = editingAddressId ? addresses.map((item) => item.id === editingAddressId ? entry : item) : [...addresses, entry];
    setAddresses(next); window.localStorage.setItem(ADDRESS_KEY, JSON.stringify(next)); setAddressEditorOpen(false); setEditingAddressId(null); setAddressDraft(EMPTY_ADDRESS);
  };
  const deleteAddress = (id: string) => {
    const next = addresses.filter((item) => item.id !== id);
    if (addresses.find((item) => item.id === id)?.isDefault && next[0]) next[0] = { ...next[0], isDefault: true };
    setAddresses(next); window.localStorage.setItem(ADDRESS_KEY, JSON.stringify(next));
  };
  const setDefaultAddress = (id: string) => {
    const next = addresses.map((item) => ({ ...item, isDefault: item.id === id }));
    setAddresses(next); window.localStorage.setItem(ADDRESS_KEY, JSON.stringify(next));
  };
  const addWalletFunds = () => {
    const amount = Number(topUpAmount);
    if (!Number.isFinite(amount) || amount < 100000) { setWalletMessage(fa ? 'مبلغ انتخاب‌شده معتبر نیست.' : 'Choose a valid amount.'); return; }
    const next = walletBalance + amount; setWalletBalance(next); window.localStorage.setItem(WALLET_KEY, JSON.stringify(next));
    setWalletMessage(fa ? 'موجودی نمایشی به‌روزرسانی شد؛ پرداخت واقعی انجام نشده است.' : 'Demo balance updated. No real payment was processed.'); setTopUpOpen(false);
  };

  const accountOrders = useMemo(() => mockOrders.map((order) => ({
    ...order,
    status: adminOrderOverrides[order.id]?.status ?? order.status
  })), [adminOrderOverrides]);
  const activeOrders = accountOrders.filter((order) => order.status === 'در انتظار پرداخت' || order.status === 'در حال پردازش' || order.status === 'ارسال شده');
  const deliveredOrders = accountOrders.filter((order) => order.status === 'تکمیل شده');
  const returnedOrders = accountOrders.filter((order) => order.status === 'مرجوع شده');
  const cancelledOrders = accountOrders.filter((order) => order.status === 'لغو شده');
  const filteredOrders = orderFilter === 'active' ? activeOrders : orderFilter === 'delivered' ? deliveredOrders : orderFilter === 'returned' ? returnedOrders : orderFilter === 'cancelled' ? cancelledOrders : accountOrders;
  const ordersPerPage = 4;
  const visibleOrders = filteredOrders.slice(orderPage * ordersPerPage, (orderPage + 1) * ordersPerPage);
  const fullName = `${profile.firstName} ${profile.lastName}`.trim() || (fa ? 'کاربر نوروا' : 'NOORÉVA Guest');
  const laterProducts = mockProducts.filter((product) => savedForLater.includes(product.id));
  const navItems: Array<{ id: DashboardTab; label: string; en: string; icon: typeof LayoutDashboard }> = [
    { id: 'overview', label: 'نمای کلی', en: 'Overview', icon: LayoutDashboard },
    { id: 'orders', label: 'سفارش‌های من', en: 'My orders', icon: Package },
    { id: 'later', label: 'برای خرید بعدی', en: 'Saved for later', icon: Bookmark },
    { id: 'wishlist', label: 'علاقه‌مندی‌های من', en: 'My wishlist', icon: Heart },
    { id: 'addresses', label: 'آدرس‌های من', en: 'My addresses', icon: MapPin },
    { id: 'profile', label: 'اطلاعات حساب', en: 'Account details', icon: UserRound },
  ];
  const tabTitle: Record<DashboardTab, string> = { overview: fa ? 'نمای کلی حساب' : 'Account overview', orders: fa ? 'سفارش‌های من' : 'My orders', later: fa ? 'برای خرید بعدی' : 'Saved for later', wishlist: fa ? 'علاقه‌مندی‌های من' : 'My wishlist', addresses: fa ? 'آدرس‌های من' : 'My addresses', profile: fa ? 'اطلاعات حساب کاربری' : 'Account details' };
  const formatStatus = (status: string) => {
    if (status === 'تکمیل شده') return fa ? 'تحویل شده' : 'Delivered';
    if (status === 'ارسال شده') return fa ? 'ارسال شده' : 'Shipped';
    if (status === 'در انتظار پرداخت') return fa ? 'در انتظار پرداخت' : 'Awaiting payment';
    if (status === 'لغو شده') return fa ? 'لغو شده' : 'Cancelled';
    if (status === 'مرجوع شده') return fa ? 'مرجوع شده' : 'Returned';
    return fa ? 'در حال پردازش' : 'Processing';
  };
  const orderStatusClass = (status: string) => status === 'تکمیل شده' ? 'is-complete' : status === 'لغو شده' ? 'is-cancelled' : status === 'مرجوع شده' ? 'is-returned' : 'is-progress';
  const openTab = (next: DashboardTab) => { setTab(next); setOrderPage(0); setNotice(''); window.history.replaceState(null, '', `${window.location.pathname}#${next}`); };

  return <div className="page-wrap account-page dashboard-page" dir={fa ? 'rtl' : 'ltr'}>
    <header className="dashboard-page-heading"><div><span className="section-kicker">NOORÉVA / PRIVATE CLIENT</span><h1>{fa ? 'داشبورد من' : 'My dashboard'}</h1><p>{fa ? 'همه‌چیز برای مدیریت انتخاب‌ها و تجربهٔ خریدت، در یک فضای شخصی.' : 'A considered space to manage your details, orders and saved pieces.'}</p><p className="page-intro-quote">{fa ? 'تجربه‌ای شخصی، از توجه به انتخاب‌های کوچک تو ساخته می‌شود.' : 'A personal experience is shaped by the details that matter to you.'}</p></div><div className="dashboard-heading-mark"><span>NV</span><small>{fa ? 'فضای شخصی نوروا' : 'YOUR PRIVATE SPACE'}</small></div></header>

    <div className="dashboard-layout">
      <aside className="dashboard-sidebar" aria-label={fa ? 'منوی حساب کاربری' : 'Account navigation'}>
        <section className="dashboard-identity-card">
          <div className="dashboard-identity-top"><div className="dashboard-avatar">{(profile.firstName.trim()[0] || 'N').toUpperCase()}</div><span className="dashboard-member-tag"><BadgeCheck size={13}/>{fa ? 'عضو نوروا' : 'NOORÉVA member'}</span><button type="button" className="dashboard-edit-icon" onClick={() => { setProfileDraft(profile); openTab('profile'); }} aria-label={fa ? 'ویرایش پروفایل' : 'Edit profile'}><Pencil size={15}/></button></div>
          <h2>{fullName}</h2><p className="dashboard-identity-contact" dir="ltr">{profile.phone || profile.email || (fa ? 'اطلاعات تماس ثبت نشده' : 'No contact details added')}</p>
          <button type="button" className="dashboard-profile-edit-link" onClick={() => { setProfileDraft(profile); openTab('profile'); }}><Edit3 size={13}/>{fa ? 'ویرایش اطلاعات پروفایل' : 'Edit profile details'}<ChevronLeft size={14}/></button>
        </section>
        <section className="dashboard-wallet-card">
          <div className="dashboard-wallet-heading"><span><Wallet size={16}/>{fa ? 'کیف پول من' : 'My wallet'}</span><span className="dashboard-wallet-state"><i/> {fa ? 'فعال' : 'Active'}</span></div>
          <strong>{formatToman(walletBalance, locale)}</strong><small>{fa ? 'موجودی نمایشی' : 'Demo balance'}</small>
          <button type="button" onClick={() => { setTopUpOpen((value) => !value); setWalletMessage(''); }}><Plus size={14}/>{fa ? 'افزایش موجودی' : 'Add funds'}</button>
          {topUpOpen && <div className="dashboard-wallet-topup"><label>{fa ? 'مبلغ افزایش موجودی' : 'Top-up amount'}<input dir="ltr" inputMode="numeric" value={topUpAmount} onChange={(event) => setTopUpAmount(event.target.value.replace(/[^0-9]/g, ''))}/></label><button type="button" onClick={addWalletFunds}>{fa ? 'ثبت نمایشی' : 'Confirm demo top-up'}</button></div>}
          {walletMessage && <p className="dashboard-wallet-message">{walletMessage}</p>}
        </section>
        <nav className="dashboard-nav-list">
          <span className="dashboard-nav-caption">{fa ? 'حساب و خرید' : 'ACCOUNT & SHOPPING'}</span>
          {navItems.map((item) => { const Icon = item.icon; return <button key={item.id} type="button" className={tab === item.id ? 'is-active' : ''} onClick={() => openTab(item.id)}><Icon size={17}/><span>{fa ? item.label : item.en}</span>{item.id === 'orders' && <small>{accountOrders.length.toLocaleString(fa ? 'fa-IR' : 'en-US')}</small>}{item.id === 'wishlist' && wished.length > 0 && <small>{wished.length.toLocaleString(fa ? 'fa-IR' : 'en-US')}</small>}<ChevronLeft size={14} className="dashboard-nav-arrow"/></button>; })}
        </nav>
        <div className="dashboard-sidebar-bottom"><div><ShieldCheck size={15}/><span>{fa ? 'اطلاعاتت فقط در این نسخهٔ نمایشی نگهداری می‌شود.' : 'Your data is stored locally in this demo.'}</span></div><button type="button" className="account-logout-trigger" onClick={() => setLogoutConfirmOpen(true)}><LogOut size={16}/>{fa ? 'خروج از حساب' : 'Sign out'}<ChevronLeft size={14}/></button></div>
      </aside>

      <section className="dashboard-main" aria-live="polite">
        <div className="dashboard-content-heading"><div><span className="section-kicker">{tab === 'overview' ? 'PERSONAL OVERVIEW' : 'MY NOORÉVA'}</span><h2>{tabTitle[tab]}</h2><p>{tab === 'overview' ? (fa ? `${fullName} عزیز، به فضای شخصی نوروا خوش آمدی.` : `Welcome to your NOORÉVA space, ${fullName}.`) : (fa ? 'اطلاعات و انتخاب‌هایت را به‌سادگی مدیریت کن.' : 'Manage your details and saved selections in one place.')}</p></div><span className="dashboard-content-symbol"><span>✳</span></span></div>

        {tab === 'overview' && <div className="dashboard-tab-content">
          {profileMessage && <div className="dashboard-inline-success"><CheckCircle2 size={16}/>{profileMessage}<button onClick={() => setProfileMessage('')} aria-label="Close"><X size={14}/></button></div>}
          <div className="dashboard-order-stats">
            <button type="button" onClick={() => { setOrderFilter('active'); openTab('orders'); }} className="dashboard-stat-card stat-active"><span><ShoppingBag size={18}/>{fa ? 'در حال انجام' : 'In progress'}</span><strong>{activeOrders.length.toLocaleString(fa ? 'fa-IR' : 'en-US')}</strong><small>{fa ? 'سفارش فعال' : 'Active orders'}</small></button>
            <button type="button" onClick={() => { setOrderFilter('delivered'); openTab('orders'); }} className="dashboard-stat-card stat-delivered"><span><CheckCircle2 size={18}/>{fa ? 'تحویل‌شده' : 'Delivered'}</span><strong>{deliveredOrders.length.toLocaleString(fa ? 'fa-IR' : 'en-US')}</strong><small>{fa ? 'سفارش تکمیل‌شده' : 'Completed orders'}</small></button>
            <button type="button" onClick={() => { setOrderFilter('returned'); openTab('orders'); }} className="dashboard-stat-card stat-returned"><span><RefreshCw size={18}/>{fa ? 'مرجوع‌شده' : 'Returned'}</span><strong>{returnedOrders.length.toLocaleString(fa ? 'fa-IR' : 'en-US')}</strong><small>{fa ? 'سفارش مرجوع‌شده' : 'Returned orders'}</small></button>
          </div>
          <section className="dashboard-panel dashboard-orders-preview"><div className="dashboard-panel-heading"><div><span className="dashboard-panel-index">01 / ORDERS</span><h3>{fa ? 'آخرین سفارش‌ها' : 'Recent orders'}</h3><p>{fa ? 'آخرین تغییرات وضعیت سفارش‌هایت' : 'A quick look at your latest order updates'}</p></div><button type="button" onClick={() => openTab('orders')}>{fa ? 'مدیریت همه سفارش‌ها' : 'Manage all orders'}<ArrowUpRight size={15}/></button></div>
            <div className="dashboard-orders-list">{accountOrders.slice(0, 3).map((order) => <div className="dashboard-order-row" key={order.id}><div className="dashboard-order-icon"><Package size={18}/></div><div className="dashboard-order-primary"><strong>{fa ? `سفارش ${order.id}` : `Order ${order.id}`}</strong><small><CalendarDays size={12}/>{order.date} <i/> {order.items.toLocaleString(fa ? 'fa-IR' : 'en-US')} {fa ? 'قلم' : 'items'}</small></div><span className={`dashboard-status ${orderStatusClass(order.status)}`}>{formatStatus(order.status)}</span><strong className="dashboard-order-total">{formatToman(order.total, locale)}</strong><button type="button" className="dashboard-row-arrow" onClick={() => openTab('orders')} aria-label={fa ? 'جزئیات سفارش' : 'Order details'}><ChevronLeft size={17}/></button></div>)}</div>
          </section>
          <section className="dashboard-panel dashboard-later-preview"><div className="dashboard-panel-heading"><div><span className="dashboard-panel-index">02 / SAVED FOR LATER</span><h3>{fa ? 'خریدهایی برای بعداً' : 'Saved for later'}</h3><p>{fa ? 'قطعه‌هایی که دوست داری در فرصت مناسب به آن‌ها برگردی.' : 'Pieces you would like to come back to when the time is right.'}</p></div><button type="button" onClick={() => openTab('later')}>{fa ? 'مشاهده فهرست' : 'Open list'}<ArrowUpRight size={15}/></button></div>
            {laterProducts.length ? <div className="dashboard-mini-products">{laterProducts.slice(0, 3).map((product) => <ProductMiniCard key={product.id} product={product} locale={locale} action={() => { if (product.variants[0]) dispatch(addToCart({ productId: product.id, variantId: product.variants[0].id, quantity: 1 })); setNotice(fa ? 'محصول به سبد خرید اضافه شد.' : 'Added to your bag.'); }} actionLabel={fa ? 'افزودن به سبد' : 'Add to bag'} secondary={fa ? 'حذف' : 'Remove'} onSecondary={() => setSavedIds(savedForLater.filter((id) => id !== product.id))}/>)}</div> : <div className="dashboard-empty-inline"><Bookmark size={22}/><span>{fa ? 'هنوز محصولی برای خرید بعدی ذخیره نکرده‌ای.' : 'You have not saved any pieces for later yet.'}</span><button type="button" onClick={() => openTab('wishlist')}>{fa ? 'انتخاب از علاقه‌مندی‌ها' : 'Choose from wishlist'}<ChevronLeft size={14}/></button></div>}
          </section>
          {notice && <div className="dashboard-inline-success"><CheckCircle2 size={15}/>{notice}<button onClick={() => setNotice('')}><X size={14}/></button></div>}
        </div>}

        {tab === 'orders' && <div className="dashboard-tab-content"><div className="dashboard-filter-tabs">{([{ id: 'all', fa: 'همه سفارش‌ها', en: 'All orders' }, { id: 'active', fa: 'در حال انجام', en: 'In progress' }, { id: 'delivered', fa: 'تحویل‌شده', en: 'Delivered' }, { id: 'returned', fa: 'مرجوع‌شده', en: 'Returned' }, { id: 'cancelled', fa: 'لغوشده', en: 'Cancelled' }] as const).map((filter) => <button type="button" key={filter.id} className={orderFilter === filter.id ? 'is-active' : ''} onClick={() => { setOrderFilter(filter.id); setOrderPage(0); }}>{fa ? filter.fa : filter.en}<span>{(filter.id === 'all' ? accountOrders : filter.id === 'active' ? activeOrders : filter.id === 'delivered' ? deliveredOrders : filter.id === 'returned' ? returnedOrders : cancelledOrders).length}</span></button>)}</div>
          <div className="dashboard-panel dashboard-full-orders">{visibleOrders.length ? visibleOrders.map((order) => <article className="dashboard-order-detail" key={order.id}><div className="dashboard-order-detail-head"><div className="dashboard-order-icon"><Package size={18}/></div><div><strong>{fa ? `سفارش ${order.id}` : `Order ${order.id}`}</strong><small>{fa ? 'ثبت در' : 'Placed on'} {order.date} · {order.items} {fa ? 'قلم' : 'items'}</small></div><span className={`dashboard-status ${orderStatusClass(order.status)}`}>{formatStatus(order.status)}</span></div><div className="dashboard-order-detail-foot"><span>{fa ? 'مبلغ سفارش' : 'Order total'} <strong>{formatToman(order.total, locale)}</strong></span><span className="dashboard-order-ref">NOORÉVA / {order.id}</span></div></article>) : <div className="dashboard-empty-state"><Package size={28}/><strong>{fa ? 'سفارشی در این دسته وجود ندارد.' : 'No orders in this category yet.'}</strong></div>}
            {filteredOrders.length > ordersPerPage && <div className="dashboard-pagination"><button type="button" disabled={orderPage === 0} onClick={() => setOrderPage((page) => Math.max(0, page - 1))}><ChevronRight size={15}/>{fa ? 'قبلی' : 'Previous'}</button><span>{(orderPage + 1).toLocaleString(fa ? 'fa-IR' : 'en-US')} / {Math.ceil(filteredOrders.length / ordersPerPage).toLocaleString(fa ? 'fa-IR' : 'en-US')}</span><button type="button" disabled={(orderPage + 1) * ordersPerPage >= filteredOrders.length} onClick={() => setOrderPage((page) => page + 1)}>{fa ? 'بعدی' : 'Next'}<ChevronLeft size={15}/></button></div>}
          </div><p className="dashboard-demo-note"><CircleHelp size={14}/>{fa ? 'سفارش‌ها در این نسخه داده‌های نمونه‌اند و به حساب واقعی متصل نیستند.' : 'Orders shown here are sample data and are not connected to a live account.'}</p></div>}

        {tab === 'later' && <div className="dashboard-tab-content"><div className="dashboard-panel"><div className="dashboard-panel-heading"><div><span className="dashboard-panel-index">PERSONAL COLLECTION / 01</span><h3>{fa ? 'برای خرید بعدی' : 'Saved for later'}</h3><p>{fa ? 'محصول‌هایی را که فعلاً قصد خریدشان را نداری اینجا نگه دار.' : 'Keep products here until you are ready to make them yours.'}</p></div><span className="dashboard-count-pill">{laterProducts.length.toLocaleString(fa ? 'fa-IR' : 'en-US')} {fa ? 'محصول' : 'items'}</span></div>{laterProducts.length ? <div className="dashboard-product-grid">{laterProducts.map((product) => <ProductMiniCard key={product.id} product={product} locale={locale} action={() => { if (product.variants[0]) dispatch(addToCart({ productId: product.id, variantId: product.variants[0].id, quantity: 1 })); setNotice(fa ? 'به سبد خرید اضافه شد.' : 'Added to bag.'); }} actionLabel={fa ? 'افزودن به سبد' : 'Add to bag'} secondary={fa ? 'حذف از فهرست' : 'Remove'} onSecondary={() => setSavedIds(savedForLater.filter((id) => id !== product.id))}/>)}</div> : <div className="dashboard-empty-state"><Bookmark size={30}/><strong>{fa ? 'فهرست خرید بعدی هنوز خالی است.' : 'Your saved-for-later list is empty.'}</strong><p>{fa ? 'از علاقه‌مندی‌ها می‌توانی محصولات را به این فهرست اضافه کنی.' : 'Move pieces from your wishlist into this list whenever you like.'}</p><button type="button" className="button button-outline" onClick={() => openTab('wishlist')}>{fa ? 'رفتن به علاقه‌مندی‌ها' : 'Open wishlist'}</button></div>}</div>{notice && <div className="dashboard-inline-success"><CheckCircle2 size={15}/>{notice}<button onClick={() => setNotice('')}><X size={14}/></button></div>}</div>}

        {tab === 'wishlist' && <div className="dashboard-tab-content"><div className="dashboard-panel"><div className="dashboard-panel-heading"><div><span className="dashboard-panel-index">PERSONAL COLLECTION / 02</span><h3>{fa ? 'علاقه‌مندی‌های تو' : 'Your wishlist'}</h3><p>{fa ? 'انتخاب‌هایی که می‌خواهی دوباره به آن‌ها سر بزنی.' : 'The pieces you have kept close for another look.'}</p></div><span className="dashboard-count-pill">{wished.length.toLocaleString(fa ? 'fa-IR' : 'en-US')} {fa ? 'محصول' : 'items'}</span></div>{wished.length ? <div className="dashboard-product-grid">{wished.map((product) => <ProductMiniCard key={product.id} product={product} locale={locale} action={() => { if (product.variants[0]) dispatch(addToCart({ productId: product.id, variantId: product.variants[0].id, quantity: 1 })); setNotice(fa ? 'به سبد خرید اضافه شد.' : 'Added to bag.'); }} actionLabel={fa ? 'افزودن به سبد' : 'Add to bag'} secondary={fa ? 'برای خرید بعدی' : 'Save for later'} onSecondary={() => { if (!savedForLater.includes(product.id)) setSavedIds([...savedForLater, product.id]); setNotice(fa ? 'به فهرست خرید بعدی اضافه شد.' : 'Saved for later.'); }}/>)}</div> : <div className="dashboard-empty-state"><Heart size={30}/><strong>{fa ? 'هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌ای.' : 'Your wishlist is waiting for its first piece.'}</strong><p>{fa ? 'در صفحات محصولات، نشان قلب را انتخاب کن تا محصولات اینجا نمایش داده شوند.' : 'Tap the heart on any product to keep it here.'}</p><Link href={`/${locale}/eyewear`} className="button button-outline">{fa ? 'دیدن مجموعه عینک' : 'Explore eyewear'}</Link></div>}</div>{notice && <div className="dashboard-inline-success"><CheckCircle2 size={15}/>{notice}<button onClick={() => setNotice('')}><X size={14}/></button></div>}</div>}

        {tab === 'profile' && <div className="dashboard-tab-content"><div className="dashboard-panel dashboard-profile-form-panel"><div className="dashboard-panel-heading"><div><span className="dashboard-panel-index">PERSONAL DETAILS / PRIVATE CLIENT</span><h3>{fa ? 'اطلاعات شخصی' : 'Personal details'}</h3><p>{fa ? 'اطلاعات تماس و مشخصات حساب خود را مدیریت کن.' : 'Manage the details and contact information linked to your account.'}</p></div><span className="dashboard-secure-mark"><ShieldCheck size={19}/></span></div>
          <form className="dashboard-form-grid" onSubmit={saveProfile}>
            <label>{fa ? 'نام' : 'First name'}<input required value={profileDraft.firstName} onChange={(event) => setProfileDraft({ ...profileDraft, firstName: event.target.value })} placeholder={fa ? 'نام' : 'First name'}/></label>
            <label>{fa ? 'نام خانوادگی' : 'Last name'}<input required value={profileDraft.lastName} onChange={(event) => setProfileDraft({ ...profileDraft, lastName: event.target.value })} placeholder={fa ? 'نام خانوادگی' : 'Last name'}/></label>
            <label>{fa ? 'شماره تلفن همراه' : 'Phone number'}<input dir="ltr" inputMode="tel" autoComplete="tel" value={profileDraft.phone} onChange={(event) => setProfileDraft({ ...profileDraft, phone: event.target.value })} placeholder={fa ? '۰۹۱۲۱۲۳۴۵۶۷' : '+1 555 000 0000'}/></label>
            <label>{fa ? 'نشانی ایمیل' : 'Email address'}<input dir="ltr" type="email" autoComplete="email" value={profileDraft.email} onChange={(event) => setProfileDraft({ ...profileDraft, email: event.target.value })} placeholder="name@example.com"/></label>
            <div className="account-select-field"><span>{fa ? 'جنسیت (اختیاری)' : 'Gender (optional)'}</span><CustomSelect ariaLabel={fa ? 'جنسیت' : 'Gender'} value={profileDraft.gender} onChange={(value) => setProfileDraft({ ...profileDraft, gender: value })} options={[{ value: '', label: fa ? 'انتخاب نشده' : 'Not selected' }, { value: 'women', label: fa ? 'زن' : 'Woman' }, { value: 'men', label: fa ? 'مرد' : 'Man' }, { value: 'other', label: fa ? 'سایر / ترجیح می‌دهم اعلام نکنم' : 'Other / Prefer not to say' }]}/></div>
            <div className="dashboard-form-hint"><ShieldCheck size={16}/><span>{fa ? 'این اطلاعات در نسخهٔ فعلی فقط در مرورگر ذخیره می‌شود و هنوز به سرور ارسال نمی‌شود.' : 'In this version, these details are stored in this browser and are not sent to a server.'}</span></div>
            <div className="dashboard-form-actions"><button className="button button-dark" type="submit"><Save size={15}/>{fa ? 'ذخیره تغییرات' : 'Save changes'}</button><button className="button button-outline" type="button" onClick={() => setProfileDraft(profile)}>{fa ? 'بازنشانی فرم' : 'Reset form'}</button></div>
          </form></div><AccountSecurityCard locale={locale}/></div>}

        {tab === 'addresses' && <div className="dashboard-tab-content"><div className="dashboard-panel"><div className="dashboard-panel-heading"><div><span className="dashboard-panel-index">DELIVERY / DESTINATIONS</span><h3>{fa ? 'دفترچه آدرس‌ها' : 'Address book'}</h3><p>{fa ? 'چند نشانی مختلف ذخیره کن و یکی را برای ارسال پیش‌فرض قرار بده.' : 'Save multiple destinations and choose a default delivery address.'}</p></div><button type="button" className="dashboard-primary-soft" onClick={() => startAddressEdit()}><Plus size={15}/>{fa ? 'افزودن آدرس' : 'Add address'}</button></div>
          {addresses.length ? <div className="dashboard-address-list">{addresses.map((item) => <article className={`dashboard-address-card ${item.isDefault ? 'is-default' : ''}`} key={item.id}><div className="dashboard-address-card-head"><span className="dashboard-address-icon"><MapPin size={17}/></span><div><strong>{item.title}</strong>{item.isDefault && <span className="dashboard-default-tag"><Check size={11}/>{fa ? 'آدرس پیش‌فرض' : 'Default address'}</span>}</div><div className="dashboard-address-actions"><button type="button" onClick={() => startAddressEdit(item)} aria-label={fa ? 'ویرایش آدرس' : 'Edit address'}><Pencil size={15}/></button><button type="button" onClick={() => deleteAddress(item.id)} aria-label={fa ? 'حذف آدرس' : 'Delete address'}><Trash2 size={15}/></button></div></div><p>{item.recipient} · <span dir="ltr">{item.phone}</span></p><p>{[item.province, item.city, item.address].filter(Boolean).join('، ')}</p><div className="dashboard-address-meta"><span>{fa ? 'کد پستی:' : 'Postal code:'} <b dir="ltr">{item.postalCode}</b></span>{item.coordinates && <span><MapPin size={12}/><code dir="ltr">{item.coordinates.lat.toFixed(4)}, {item.coordinates.lng.toFixed(4)}</code></span>}</div>{!item.isDefault && <button type="button" className="dashboard-set-default" onClick={() => setDefaultAddress(item.id)}>{fa ? 'تنظیم به‌عنوان پیش‌فرض' : 'Set as default'}</button>}</article>)}</div> : !addressEditorOpen && <div className="dashboard-empty-state"><MapPin size={30}/><strong>{fa ? 'هنوز نشانی ذخیره‌شده‌ای نداری.' : 'Your address book is empty.'}</strong><p>{fa ? 'برای ثبت سریع‌تر سفارش‌ها، اولین آدرس را اضافه کن.' : 'Add your first address for a smoother checkout.'}</p><button type="button" className="button button-outline" onClick={() => startAddressEdit()}><Plus size={15}/>{fa ? 'ثبت اولین آدرس' : 'Add your first address'}</button></div>}
          {addressEditorOpen && <form className="dashboard-address-editor" onSubmit={saveAddress}><div className="dashboard-editor-heading"><div><span className="dashboard-panel-index">NEW DESTINATION</span><h3>{editingAddressId ? (fa ? 'ویرایش نشانی' : 'Edit address') : (fa ? 'افزودن نشانی جدید' : 'Add a new address')}</h3></div><button type="button" onClick={() => { setAddressEditorOpen(false); setEditingAddressId(null); }} aria-label="Close"><X size={17}/></button></div>
            <div className="dashboard-form-grid"><label>{fa ? 'عنوان آدرس' : 'Address label'}<input required value={addressDraft.title} onChange={(event) => setAddressDraft({ ...addressDraft, title: event.target.value })} placeholder={fa ? 'مثلاً خانه، محل کار' : 'e.g. Home, Office'}/></label><label>{fa ? 'نام تحویل‌گیرنده' : 'Recipient name'}<input required value={addressDraft.recipient} onChange={(event) => setAddressDraft({ ...addressDraft, recipient: event.target.value })} placeholder={fa ? 'نام و نام خانوادگی' : 'Full name'}/></label><label>{fa ? 'شماره تماس' : 'Phone number'}<input required dir="ltr" inputMode="tel" value={addressDraft.phone} onChange={(event) => setAddressDraft({ ...addressDraft, phone: event.target.value })} placeholder="09xxxxxxxxx"/></label><label>{fa ? 'استان / منطقه' : 'Province / Region'}<input required value={addressDraft.province} onChange={(event) => setAddressDraft({ ...addressDraft, province: event.target.value })}/></label><label>{fa ? 'شهر' : 'City'}<input required value={addressDraft.city} onChange={(event) => setAddressDraft({ ...addressDraft, city: event.target.value })}/></label><label>{fa ? 'کد پستی' : 'Postal code'}<input required dir="ltr" inputMode="numeric" maxLength={16} value={addressDraft.postalCode} onChange={(event) => setAddressDraft({ ...addressDraft, postalCode: event.target.value.replace(/[^0-9۰-۹-]/g, '') })} placeholder={fa ? 'کد پستی' : 'Postal / ZIP code'}/></label><label className="dashboard-form-full">{fa ? 'نشانی کامل' : 'Full address'}<textarea required rows={3} value={addressDraft.address} onChange={(event) => setAddressDraft({ ...addressDraft, address: event.target.value })} placeholder={fa ? 'خیابان، کوچه، پلاک، طبقه و واحد' : 'Street, building, floor and unit'}/></label></div>
            <MapLocationPicker key={editingAddressId ?? 'new-address'} value={addressDraft.coordinates} onChange={(coordinates) => setAddressDraft((draft) => ({ ...draft, coordinates }))} fa={fa}/>
            <div className="dashboard-form-actions"><button type="submit" className="button button-dark"><Save size={15}/>{fa ? 'ذخیره آدرس' : 'Save address'}</button><button type="button" className="button button-outline" onClick={() => { setAddressEditorOpen(false); setEditingAddressId(null); }}>{fa ? 'انصراف' : 'Cancel'}</button></div>
          </form>}
        </div><p className="dashboard-demo-note"><CircleHelp size={14}/>{fa ? 'نشانی‌ها و مختصات در این نسخه روی همین مرورگر ذخیره می‌شوند. پس از اتصال بک‌اند، همین ساختار می‌تواند به حساب کاربر ارسال شود.' : 'Addresses and coordinates are stored in this browser for now. The same data shape can be connected to the account API later.'}</p></div>}
      </section>
    </div>
    {logoutConfirmOpen && <div className="dialog-backdrop admin-logout-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setLogoutConfirmOpen(false); }}>
      <section className="confirm-dialog admin-logout-confirm" role="alertdialog" aria-modal="true" aria-labelledby="account-logout-title" aria-describedby="account-logout-description">
        <span className="admin-logout-confirm-icon"><LogOut size={21}/></span>
        <h3 id="account-logout-title">{fa ? 'تأیید خروج از حساب' : 'Confirm sign out'}</h3>
        <p id="account-logout-description">{fa ? 'آیا مطمئنی می‌خواهی از حساب کاربری خود خارج شوی؟' : 'Are you sure you want to sign out of your account?'}</p>
        <div><button type="button" className="button button-outline" onClick={() => setLogoutConfirmOpen(false)}>{fa ? 'انصراف' : 'Cancel'}</button><button type="button" className="button button-dark admin-logout-confirm-action" onClick={confirmSignOut}><LogOut size={15}/>{fa ? 'بله، خارج شو' : 'Yes, sign out'}</button></div>
      </section>
    </div>}
  </div>;
}
