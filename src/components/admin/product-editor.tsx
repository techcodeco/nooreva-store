'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Check, Eye, ImagePlus, Plus, Save, Trash2, UploadCloud, X } from 'lucide-react';
import type { AccessoryType, Audience, FaceShape, Product, ProductCategory, ProductSpecs, ProductVariant } from '@/types';
import { ADMIN_CATEGORIES_UPDATED_EVENT, DEFAULT_ADMIN_CATEGORIES, inferProductCategoryType, readAdminCategories, type AdminCategory } from '@/lib/admin-categories';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { productAdded, productUpdated, productSelectors } from '@/store/features/products/productsSlice';
import { mockBrands } from '@/data/mock/content';
import { CustomSelect } from '@/components/ui/custom-select';
import { localizeFaceShape, localizeFrameShape } from '@/lib/product-localization';
import { formatToman } from '@/lib/format';

const fileToDataUrl = (file: File) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('Could not read image file.'));
  reader.onerror = () => reject(new Error('Could not read image file.'));
  reader.readAsDataURL(file);
});

const emptyVariant = (index: number): ProductVariant => ({
  id: `v-new-${Date.now()}-${index}`,
  colorName: { fa: 'رنگ جدید', en: 'New option' },
  colorHex: '#b6a17d',
  sku: `NVR-${index + 1}`,
  stock: 0,
  tryOn: { enabled: false },
  images: []
});

const faceShapes: FaceShape[] = ['rounded-rectangle', 'rectangle', 'round', 'square', 'inverted-triangle', 'heart', 'diamond', 'triangle', 'oval'];
const eyewearFrameShapes = ['Aviator', 'Wayfarer', 'Clubmaster', 'Round', 'Oval', 'Square', 'Rectangle', 'Cat-eye', 'Butterfly', 'Shield', 'Oversized', 'Rimless'];

const emptyEyewearSpecs = {
  lensWidth: '', lensHeight: '', bridgeWidth: '', templeLength: '', frameWidth: '', weight: '',
  frameMaterial: '', lensMaterial: '', hingeType: ''
};

const emptyContactSpecs = {
  lensType: '', diameter: '', baseCurve: '', waterContent: '', replacementPeriod: '',
  powerRange: '', packCount: '', lensMaterial: ''
};

const emptyGeneralSpecs = {
  material: '', dimensions: '', compatibleWith: '', packageContents: '', careType: '', volume: '', usage: ''
};

function numericValue(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}

function categoryLabel(category: ProductCategory, fa: boolean, categories: AdminCategory[]) {
  const match = categories.find((item) => item.code === category);
  if (match) return fa ? match.nameFa : match.nameEn;
  const type = inferProductCategoryType(category);
  const labels = {
    eyewear: { fa: 'عینک و فریم', en: 'Eyewear & frames' },
    'contact-lens': { fa: 'لنز تماسی', en: 'Contact lenses' },
    accessory: { fa: 'لوازم جانبی', en: 'Accessories' },
    'lens-care': { fa: 'مراقبت از لنز', en: 'Lens care' }
  };
  return labels[type][fa ? 'fa' : 'en'];
}

export function ProductEditor({ locale, productId }: { locale: 'fa' | 'en'; productId?: string }) {
  const fa = locale === 'fa';
  const router = useRouter();
  const dispatch = useAppDispatch();
  const all = useAppSelector(productSelectors.selectAll);
  const existing = all.find((product) => product.id === productId);

  const [titleFa, setTitleFa] = useState(existing?.title.fa ?? '');
  const [titleEn, setTitleEn] = useState(existing?.title.en ?? '');
  const [descFa, setDescFa] = useState(existing?.description.fa ?? '');
  const [descEn, setDescEn] = useState(existing?.description.en ?? '');
  const [subtitleFa, setSubtitleFa] = useState(existing?.subtitle.fa ?? '');
  const [subtitleEn, setSubtitleEn] = useState(existing?.subtitle.en ?? '');
  const [featuresFa, setFeaturesFa] = useState(existing?.features.fa.join('\n') ?? '');
  const [featuresEn, setFeaturesEn] = useState(existing?.features.en.join('\n') ?? '');

  const [categories, setCategories] = useState<AdminCategory[]>(DEFAULT_ADMIN_CATEGORIES);
  const [category, setCategory] = useState<ProductCategory>(existing?.category ?? 'eyewear');
  useEffect(() => {
    const syncCategories = () => setCategories(readAdminCategories());
    syncCategories();
    window.addEventListener(ADMIN_CATEGORIES_UPDATED_EVENT, syncCategories);
    window.addEventListener('storage', syncCategories);
    return () => {
      window.removeEventListener(ADMIN_CATEGORIES_UPDATED_EVENT, syncCategories);
      window.removeEventListener('storage', syncCategories);
    };
  }, []);
  const [brandId, setBrandId] = useState(existing?.brandId ?? 'rayban');
  const [audience, setAudience] = useState<Audience>(existing?.audience ?? 'unisex');
  const [accessoryType, setAccessoryType] = useState<AccessoryType>(existing?.accessoryType ?? 'frame-case');
  const [shapes, setShapes] = useState<FaceShape[]>(existing?.suitableFaceShapes ?? []);
  const [frameShape, setFrameShape] = useState(existing?.frameShape ?? 'Aviator');
  const [lensColors, setLensColors] = useState((existing?.lensColors ?? []).join(', '));
  const [lensFeatures, setLensFeatures] = useState((existing?.specs.lensFeatures ?? []).join(', '));

  // Admin enters only the list price and a discount percentage. The sale price is derived.
  const initialBasePrice = existing?.compareAtPrice ?? existing?.price ?? 0;
  const initialDiscount = existing?.compareAtPrice && existing.price < existing.compareAtPrice
    ? Math.min(99, Math.max(0, Number(((1 - existing.price / existing.compareAtPrice) * 100).toFixed(4))))
    : 0;
  const [basePrice, setBasePrice] = useState(String(initialBasePrice || ''));
  const [discountPercent, setDiscountPercent] = useState(String(initialDiscount));
  const normalizedBasePrice = Math.max(0, Number(basePrice) || 0);
  const normalizedDiscount = Math.min(99, Math.max(0, Number(discountPercent) || 0));
  const salePrice = Math.round(normalizedBasePrice * (100 - normalizedDiscount) / 100);
  const discountAmount = normalizedBasePrice - salePrice;

  const [seoTitleFa, setSeoTitleFa] = useState(existing?.seo?.title.fa ?? '');
  const [seoTitleEn, setSeoTitleEn] = useState(existing?.seo?.title.en ?? '');
  const [seoDescFa, setSeoDescFa] = useState(existing?.seo?.description.fa ?? '');
  const [seoDescEn, setSeoDescEn] = useState(existing?.seo?.description.en ?? '');
  const [variants, setVariants] = useState<ProductVariant[]>(existing?.variants ?? [emptyVariant(0)]);
  const [tryOnEnabled, setTryOnEnabled] = useState(existing?.tryOnEnabled ?? true);
  const [mainImage, setMainImage] = useState(existing?.images[0] ?? '');
  const [hoverImage, setHoverImage] = useState(existing?.hoverImage ?? '');
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState('');
  const [activeLang, setActiveLang] = useState<'fa' | 'en'>('fa');
  const [status, setStatus] = useState<Product['status']>(existing?.status ?? 'draft');
  const [pendingStatus, setPendingStatus] = useState<Product['status'] | null>(null);

  const [eyewearSpecs, setEyewearSpecs] = useState({
    lensWidth: String(existing?.specs.lensWidth ?? ''),
    lensHeight: String(existing?.specs.lensHeight ?? ''),
    bridgeWidth: String(existing?.specs.bridgeWidth ?? ''),
    templeLength: String(existing?.specs.templeLength ?? ''),
    frameWidth: String(existing?.specs.frameWidth ?? ''),
    weight: String(existing?.specs.weight ?? ''),
    frameMaterial: existing?.specs.frameMaterial ?? '',
    lensMaterial: existing?.specs.lensMaterial ?? '',
    hingeType: existing?.specs.hingeType ?? ''
  });
  const [contactSpecs, setContactSpecs] = useState({
    ...emptyContactSpecs,
    lensType: String(existing?.specs.lensType ?? ''),
    diameter: String(existing?.specs.diameter ?? ''),
    baseCurve: String(existing?.specs.baseCurve ?? ''),
    waterContent: String(existing?.specs.waterContent ?? ''),
    replacementPeriod: String(existing?.specs.replacementPeriod ?? ''),
    powerRange: String(existing?.specs.powerRange ?? ''),
    packCount: String(existing?.specs.packCount ?? ''),
    lensMaterial: String(existing?.specs.lensMaterial ?? '')
  });
  const [generalSpecs, setGeneralSpecs] = useState({
    ...emptyGeneralSpecs,
    material: String(existing?.specs.material ?? existing?.specs.frameMaterial ?? ''),
    dimensions: String(existing?.specs.dimensions ?? ''),
    compatibleWith: String(existing?.specs.compatibleWith ?? ''),
    packageContents: String(existing?.specs.packageContents ?? ''),
    careType: String(existing?.specs.careType ?? ''),
    volume: String(existing?.specs.volume ?? ''),
    usage: String(existing?.specs.usage ?? '')
  });

  const contentFa = Boolean(titleFa.trim() && descFa.trim() && featuresFa.trim());
  const contentEn = Boolean(titleEn.trim() && descEn.trim() && featuresEn.trim());
  const contentValid = contentFa || contentEn;
  const categoryDefinition = categories.find((item) => item.code === category);
  const categoryType = categoryDefinition?.type ?? inferProductCategoryType(category);
  const isEyewear = categoryType === 'eyewear';
  const isContactLens = categoryType === 'contact-lens';
  const isAccessory = categoryType === 'accessory';
  const isLensCare = categoryType === 'lens-care';

  const updateVariant = (id: string, patch: Partial<ProductVariant>) => {
    setVariants((current) => current.map((variant) => variant.id === id ? { ...variant, ...patch } : variant));
  };

  const handleAsset = async (variantId: string, view: 'front' | 'left' | 'right', file?: File) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError(fa ? 'حجم هر تصویر باید کمتر از ۵ مگابایت باشد.' : 'Each image must be smaller than 5 MB.');
      return;
    }
    try {
      const dataUrl = await fileToDataUrl(file);
      setVariants((current) => current.map((variant) => variant.id === variantId
        ? { ...variant, tryOn: { ...variant.tryOn, [view]: dataUrl, enabled: Boolean(variant.tryOn.enabled) } }
        : variant));
    } catch {
      setError(fa ? 'خواندن تصویر ناموفق بود.' : 'Could not read the selected image.');
    }
  };

  const handleImage = async (file: File | undefined, target: 'main' | 'hover') => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError(fa ? 'حجم تصویر باید کمتر از ۵ مگابایت باشد.' : 'Image must be smaller than 5 MB.');
      return;
    }
    try {
      const dataUrl = await fileToDataUrl(file);
      if (target === 'main') setMainImage(dataUrl);
      else setHoverImage(dataUrl);
    } catch {
      setError(fa ? 'خواندن تصویر ناموفق بود.' : 'Could not read the selected image.');
    }
  };

  const isComplete = (variant: ProductVariant) => Boolean(variant.tryOn.front && variant.tryOn.left && variant.tryOn.right);
  const canTryOn = (variant: ProductVariant) => isEyewear && tryOnEnabled && variant.tryOn.enabled && isComplete(variant);
  const uploadLabel = (view: 'front' | 'left' | 'right') => fa
    ? view === 'front' ? 'نمای روبه‌رو' : view === 'left' ? 'نمای چپ' : 'نمای راست'
    : view === 'front' ? 'Front view' : view === 'left' ? 'Left view' : 'Right view';

  const updateNumberSpec = (key: 'lensWidth' | 'lensHeight' | 'bridgeWidth' | 'templeLength' | 'frameWidth' | 'weight', value: string) => {
    setEyewearSpecs((current) => ({ ...current, [key]: value }));
  };

  const categorySpecs: ProductSpecs = useMemo(() => {
    if (categoryType === 'eyewear') {
      return {
        lensWidth: numericValue(eyewearSpecs.lensWidth),
        lensHeight: numericValue(eyewearSpecs.lensHeight),
        bridgeWidth: numericValue(eyewearSpecs.bridgeWidth),
        templeLength: numericValue(eyewearSpecs.templeLength),
        frameWidth: numericValue(eyewearSpecs.frameWidth),
        weight: numericValue(eyewearSpecs.weight),
        frameMaterial: eyewearSpecs.frameMaterial.trim() || undefined,
        lensMaterial: eyewearSpecs.lensMaterial.trim() || undefined,
        hingeType: eyewearSpecs.hingeType.trim() || undefined,
        lensFeatures: lensFeatures.split(',').map((item) => item.trim()).filter(Boolean)
      };
    }
    if (categoryType === 'contact-lens') {
      return {
        lensType: contactSpecs.lensType.trim() || undefined,
        diameter: numericValue(contactSpecs.diameter),
        baseCurve: numericValue(contactSpecs.baseCurve),
        waterContent: numericValue(contactSpecs.waterContent),
        replacementPeriod: contactSpecs.replacementPeriod.trim() || undefined,
        powerRange: contactSpecs.powerRange.trim() || undefined,
        packCount: numericValue(contactSpecs.packCount),
        lensMaterial: contactSpecs.lensMaterial.trim() || undefined
      };
    }
    return {
      material: generalSpecs.material.trim() || undefined,
      dimensions: generalSpecs.dimensions.trim() || undefined,
      compatibleWith: generalSpecs.compatibleWith.trim() || undefined,
      packageContents: generalSpecs.packageContents.trim() || undefined,
      careType: generalSpecs.careType.trim() || undefined,
      volume: generalSpecs.volume.trim() || undefined,
      usage: generalSpecs.usage.trim() || undefined
    };
  }, [categoryType, eyewearSpecs, contactSpecs, generalSpecs, lensFeatures]);

  const onSave = (publish = false) => {
    setError('');
    if (publish && !contentValid) {
      setError(fa ? 'برای انتشار، نام و توضیحات محصول باید حداقل در یکی از زبان‌ها کامل باشد.' : 'To publish, complete the product name and description in at least one language.');
      return;
    }
    if (publish && normalizedBasePrice <= 0) {
      setError(fa ? 'برای انتشار قیمت اصلی معتبر وارد کنید.' : 'Enter a valid original price before publishing.');
      return;
    }
    if (!variants.length) {
      setError(fa ? 'حداقل یک تنوع محصول تعریف کنید.' : 'Add at least one product option.');
      return;
    }
    const brand = mockBrands.find((item) => item.id === brandId);
    const title = { fa: titleFa || titleEn, en: titleEn || titleFa };
    const enabledTryOn = isEyewear && tryOnEnabled;
    const product: Product = {
      id: existing?.id ?? `p-${Date.now()}`,
      slug: (title.en || title.fa).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `product-${Date.now()}`,
      title,
      subtitle: { fa: subtitleFa || subtitleEn, en: subtitleEn || subtitleFa },
      description: { fa: descFa || descEn, en: descEn || descFa },
      features: { fa: featuresFa.split('\n').filter(Boolean), en: featuresEn.split('\n').filter(Boolean) },
      category,
      categoryType,
      accessoryType: categoryType === 'accessory' || categoryType === 'lens-care' ? accessoryType : undefined,
      brandId,
      brandName: brand?.name ?? 'NOORÉVA',
      audience,
      suitableFaceShapes: isEyewear ? shapes : [],
      frameShape: isEyewear ? frameShape : undefined,
      lensColors: isEyewear || isContactLens ? lensColors.split(',').map((item) => item.trim()).filter(Boolean) : [],
      seo: {
        title: { fa: seoTitleFa || titleFa || titleEn, en: seoTitleEn || titleEn || titleFa },
        description: { fa: seoDescFa || descFa || descEn, en: seoDescEn || descEn || descFa }
      },
      price: salePrice,
      compareAtPrice: normalizedDiscount > 0 ? normalizedBasePrice : undefined,
      rating: existing?.rating ?? 0,
      reviewCount: existing?.reviewCount ?? 0,
      views: existing?.views ?? 0,
      comments: existing?.comments ?? 0,
      status: publish ? 'published' : (existing ? status : 'draft'),
      featured: existing?.featured ?? false,
      createdAt: existing?.createdAt ?? new Date().toISOString().slice(0, 10),
      images: [mainImage || '/images/products/nooreva-studio.webp'],
      hoverImage: hoverImage || mainImage || '/images/editorial/nooreva-model.webp',
      variants: variants.map((variant) => ({
        ...variant,
        tryOn: enabledTryOn && isComplete(variant)
          ? { ...variant.tryOn, enabled: Boolean(variant.tryOn.enabled) }
          : { enabled: false }
      })),
      specs: categorySpecs,
      tryOnEnabled: enabledTryOn
    };
    if (existing) dispatch(productUpdated(product));
    else dispatch(productAdded(product));
    router.push(`/${locale}/admin/products`);
  };

  const categoryOptions = categories.map((item) => ({ value: item.code, label: fa ? item.nameFa : item.nameEn }));
  const productStatusOptions = [
    { value: 'published', label: fa ? 'منتشرشده' : 'Published' },
    { value: 'draft', label: fa ? 'پیش‌نویس' : 'Draft' },
    { value: 'out-of-stock', label: fa ? 'ناموجود' : 'Out of stock' },
  ];
  const productStatusLabel = (value: Product['status']) => productStatusOptions.find((option) => option.value === value)?.label ?? value;

  const variantHeading = isEyewear
    ? (fa ? 'رنگ‌های فریم' : 'Frame colors')
    : isContactLens
      ? (fa ? 'رنگ و شمارهٔ لنز' : 'Lens colors and powers')
      : (fa ? 'گزینه‌های محصول' : 'Product options');

  return (
    <div className="product-editor">
      <div className="admin-page-heading">
        <div>
          <span className="section-kicker">CATALOG / PRODUCT EDITOR</span>
          <h1>{existing ? (fa ? 'ویرایش محصول' : 'Edit product') : (fa ? 'افزودن محصول جدید' : 'Create a product')}</h1>
          <p>{fa ? 'اطلاعات محصول، قیمت‌گذاری و گزینه‌های مرتبط با نوع محصول را مدیریت کن.' : 'Manage product content, pricing and category-specific options.'}</p>
        </div>
        <button type="button" className="button button-outline" onClick={() => setPreview(true)}><Eye size={16}/>{fa ? 'پیش‌نمایش' : 'Preview'}</button>
      </div>

      <div className="editor-progress" aria-label={fa ? 'مراحل ویرایش محصول' : 'Product editor steps'}>
        <span className="done">01 · {fa ? 'اطلاعات' : 'Details'}</span>
        <span>02 · {fa ? 'قیمت و مشخصات' : 'Price & details'}</span>
        <span>03 · {fa ? 'تنوع‌ها' : 'Variants'}</span>
        <span>04 · {fa ? 'رسانه' : 'Media'}</span>
      </div>

      <section className="admin-card editor-section">
        <div className="editor-section-heading">
          <div>
            <span className="section-kicker">01 / LOCALIZED CONTENT</span>
            <h2>{fa ? 'محتوای دوزبانه محصول' : 'Bilingual product content'}</h2>
            <p>{fa ? 'حداقل یکی از دو زبان باید کامل باشد.' : 'At least one language must be complete.'}</p>
          </div>
          <div className="language-tabs">
            <button type="button" className={activeLang === 'fa' ? 'active' : ''} onClick={() => setActiveLang('fa')}>فارسی {contentFa ? '✓' : ''}</button>
            <button type="button" className={activeLang === 'en' ? 'active' : ''} onClick={() => setActiveLang('en')}>English {contentEn ? '✓' : ''}</button>
          </div>
        </div>
        <div className="form-grid">
          {activeLang === 'fa' ? <>
            <label>{fa ? 'نام محصول فارسی' : 'Persian product name'}<input value={titleFa} onChange={(event) => setTitleFa(event.target.value)} placeholder="مثلاً عینک آفتابی کلاسیک"/></label>
            <label>{fa ? 'زیرعنوان' : 'Subtitle'}<input value={subtitleFa} onChange={(event) => setSubtitleFa(event.target.value)} placeholder="جمله کوتاه معرفی محصول"/></label>
            <label className="span-2">{fa ? 'توضیحات کامل' : 'Description'}<textarea rows={4} value={descFa} onChange={(event) => setDescFa(event.target.value)} placeholder="توضیحات محصول به فارسی..."/></label>
            <label className="span-2">{fa ? 'ویژگی‌ها (هر ویژگی در یک خط)' : 'Features'}<textarea rows={4} value={featuresFa} onChange={(event) => setFeaturesFa(event.target.value)} placeholder={'فریم سبک\nلنز گرادیانی\nپد بینی قابل تنظیم'}/></label>
          </> : <>
            <label>Product name (English)<input value={titleEn} onChange={(event) => setTitleEn(event.target.value)} placeholder="Classic sunglasses"/></label>
            <label>Subtitle<input value={subtitleEn} onChange={(event) => setSubtitleEn(event.target.value)} placeholder="A considered design"/></label>
            <label className="span-2">Description<textarea rows={4} value={descEn} onChange={(event) => setDescEn(event.target.value)} placeholder="Describe this product in English..."/></label>
            <label className="span-2">Features (one per line)<textarea rows={4} value={featuresEn} onChange={(event) => setFeaturesEn(event.target.value)} placeholder={'Lightweight frame\nGradient lenses\nAdjustable nose pads'}/></label>
          </>}
        </div>
        <div className="language-status">
          <span className={contentFa ? 'valid' : ''}>فارسی: {contentFa ? 'تکمیل' : 'ناقص'}</span>
          <span className={contentEn ? 'valid' : ''}>English: {contentEn ? 'Complete' : 'Incomplete'}</span>
          <small>{fa ? 'حداقل یک زبان کامل برای انتشار لازم است.' : 'At least one complete language is required.'}</small>
        </div>
      </section>

      <section className="admin-card editor-section product-core-section">
        <div className="editor-section-heading">
          <div>
            <span className="section-kicker">02 / CATEGORY & PRICING</span>
            <h2>{fa ? 'دسته‌بندی و قیمت‌گذاری' : 'Category & pricing'}</h2>
            <p>{fa ? 'نوع محصول را انتخاب کن تا فقط فیلدهای مرتبط نمایش داده شوند.' : 'Choose a category to show only the fields relevant to that product.'}</p>
          </div>
        </div>

        <div className="form-grid product-category-grid">
          <div className="editor-select-field">
            <span>{fa ? 'نوع محصول' : 'Product type'}</span>
            <CustomSelect ariaLabel={fa ? 'نوع محصول' : 'Product type'} value={category} onChange={(value) => {
              const nextCategory = value as ProductCategory;
              setCategory(nextCategory);
              if (nextCategory === 'lens-care' && accessoryType === 'frame-case') setAccessoryType('lens-storage');
              if (nextCategory === 'accessory' && accessoryType === 'lens-storage') setAccessoryType('frame-case');
            }} options={categoryOptions}/>
          </div>
          <div className="editor-select-field">
            <span>{fa ? 'برند' : 'Brand'}</span>
            <CustomSelect ariaLabel={fa ? 'برند' : 'Brand'} value={brandId} onChange={setBrandId} options={mockBrands.map((brand) => ({ value: brand.id, label: brand.name }))}/>
          </div>
        </div>

        <div className="product-pricing-panel">
          <div className="product-pricing-heading">
            <div><span className="section-kicker">PRICING</span><h3>{fa ? 'قیمت و تخفیف' : 'Price & discount'}</h3></div>
            <span className="pricing-category-pill">{categoryLabel(category, fa, categories)}</span>
          </div>
          <div className="form-grid product-pricing-fields">
            <label>
              {fa ? 'قیمت اصلی (تومان)' : 'Original price (Toman)'}
              <input inputMode="numeric" type="number" min="0" step="1" value={basePrice} onChange={(event) => setBasePrice(event.target.value)} placeholder="8950000"/>
              <small>{fa ? 'قیمت قبل از اعمال تخفیف' : 'Price before discount'}</small>
            </label>
            <label>
              {fa ? 'درصد تخفیف' : 'Discount percentage'}
              <div className="discount-input-wrap"><input type="number" inputMode="decimal" min="0" max="99" step="0.01" value={discountPercent} onChange={(event) => setDiscountPercent(event.target.value === '' ? '' : String(Math.min(99, Math.max(0, Number(event.target.value) || 0))))} aria-label={fa ? 'درصد تخفیف' : 'Discount percentage'}/><span>%</span></div>
              <small>{fa ? 'بدون تخفیف، عدد صفر را وارد کن.' : 'Enter zero when no discount applies.'}</small>
            </label>
          </div>
          <div className={`product-pricing-summary ${normalizedDiscount > 0 ? 'has-discount' : ''}`} aria-live="polite">
            <div className="pricing-summary-item">
              <span>{fa ? 'قیمت اصلی' : 'Original price'}</span>
              <strong className={normalizedDiscount > 0 ? 'price-struck' : ''}>{formatToman(normalizedBasePrice, locale)}</strong>
            </div>
            <div className="pricing-summary-item sale-price-item">
              <span>{fa ? 'قیمت نهایی پس از تخفیف' : 'Final sale price'}</span>
              <strong>{formatToman(salePrice, locale)}</strong>
            </div>
            {normalizedDiscount > 0 && <div className="pricing-savings"><span>{fa ? `صرفه‌جویی ${normalizedDiscount}٪` : `You save ${normalizedDiscount}%`}</span><strong>{formatToman(discountAmount, locale)}</strong></div>}
          </div>
        </div>

        {existing && <section className="product-status-editor" aria-labelledby="product-status-editor-title">
          <div className="product-status-editor-copy"><span className="section-kicker">PRODUCT VISIBILITY</span><h3 id="product-status-editor-title">{fa ? 'وضعیت انتشار محصول' : 'Product status'}</h3><p>{fa ? 'برای تغییر وضعیت، گزینه را انتخاب و تأیید کن؛ سپس تغییرات محصول را ذخیره کن.' : 'Choose and confirm a status, then save the product changes.'}</p></div>
          <CustomSelect ariaLabel={fa ? 'وضعیت محصول' : 'Product status'} value={status} className={`admin-status-select status-${status}`} menuMinWidth={152} onChange={(value) => { const nextStatus = value as Product['status']; if (nextStatus !== status) setPendingStatus(nextStatus); }} options={productStatusOptions}/>
        </section>}

        {(isEyewear || isContactLens) && <div className="form-grid product-audience-fields">
          <div className="editor-select-field">
            <span>{fa ? 'گروه مخاطبان' : 'Audience'}</span>
            <CustomSelect ariaLabel={fa ? 'گروه مخاطبان' : 'Audience'} value={audience} onChange={(value) => setAudience(value as Audience)} options={[
              { value: 'women', label: fa ? 'زنانه' : 'Women' },
              { value: 'men', label: fa ? 'مردانه' : 'Men' },
              { value: 'unisex', label: fa ? 'زنانه و مردانه' : 'Unisex' }
            ]}/>
          </div>
        </div>}

        {isEyewear && <div className="category-specific-fields eyewear-specific-fields">
          <div className="category-fields-heading"><span className="section-kicker">EYEWEAR DETAILS</span><h3>{fa ? 'ویژگی‌های عینک و فریم' : 'Eyewear & frame details'}</h3></div>
          <div className="form-grid">
            <div className="span-2">
              <span className="field-label">{fa ? 'فرم‌های صورت مناسب' : 'Suitable face shapes'}</span>
              <div className="shape-chip-grid">
                <button type="button" className={shapes.length === faceShapes.length ? 'selected' : ''} onClick={() => setShapes((current) => current.length === faceShapes.length ? [] : [...faceShapes])}>{fa ? 'همه فرم‌ها' : 'All face shapes'}</button>
                {faceShapes.map((shape) => <button type="button" className={shapes.includes(shape) ? 'selected' : ''} key={shape} onClick={() => setShapes((current) => current.includes(shape) ? current.filter((item) => item !== shape) : [...current, shape])}>{localizeFaceShape(shape, locale)}</button>)}
              </div>
            </div>
            <div className="editor-select-field">
              <span>{fa ? 'نوع فریم' : 'Frame shape'}</span>
              <CustomSelect ariaLabel={fa ? 'نوع فریم' : 'Frame shape'} value={frameShape} onChange={setFrameShape} options={eyewearFrameShapes.map((value) => ({ value, label: localizeFrameShape(value, locale) || value }))}/>
            </div>
            <label>{fa ? 'رنگ‌های لنز (با کاما جدا شوند)' : 'Lens colors (comma separated)'}<input value={lensColors} onChange={(event) => setLensColors(event.target.value)} placeholder="Smoke, Brown, Olive"/></label>
            <label>{fa ? 'ویژگی‌های عدسی (با کاما جدا شوند)' : 'Lens features (comma separated)'}<input value={lensFeatures} onChange={(event) => setLensFeatures(event.target.value)} placeholder="Polarized, Gradient, UV400"/></label>
          </div>
          <div className="specs-editor">
            <h3>{fa ? 'مشخصات فنی عینک' : 'Eyewear specifications'}</h3>
            <div className="form-grid three-cols">
              {([
                ['lensWidth', fa ? 'عرض عدسی (mm)' : 'Lens width (mm)'],
                ['lensHeight', fa ? 'ارتفاع عدسی (mm)' : 'Lens height (mm)'],
                ['bridgeWidth', fa ? 'عرض پل (mm)' : 'Bridge width (mm)'],
                ['templeLength', fa ? 'طول دسته (mm)' : 'Temple length (mm)'],
                ['frameWidth', fa ? 'عرض کلی فریم (mm)' : 'Frame width (mm)'],
                ['weight', fa ? 'وزن (g)' : 'Weight (g)']
              ] as const).map(([key, label]) => <label key={key}>{label}<input type="number" inputMode="decimal" value={eyewearSpecs[key]} onChange={(event) => updateNumberSpec(key, event.target.value)}/></label>)}
              <label>{fa ? 'جنس فریم' : 'Frame material'}<input value={eyewearSpecs.frameMaterial} onChange={(event) => setEyewearSpecs((current) => ({ ...current, frameMaterial: event.target.value }))}/></label>
              <label>{fa ? 'جنس عدسی' : 'Lens material'}<input value={eyewearSpecs.lensMaterial} onChange={(event) => setEyewearSpecs((current) => ({ ...current, lensMaterial: event.target.value }))}/></label>
              <label>{fa ? 'نوع لولا' : 'Hinge type'}<input value={eyewearSpecs.hingeType} onChange={(event) => setEyewearSpecs((current) => ({ ...current, hingeType: event.target.value }))}/></label>
            </div>
          </div>
        </div>}

        {isContactLens && <div className="category-specific-fields contact-lens-specific-fields">
          <div className="category-fields-heading"><span className="section-kicker">CONTACT LENS DETAILS</span><h3>{fa ? 'ویژگی‌های لنز تماسی' : 'Contact lens details'}</h3></div>
          <div className="form-grid three-cols">
            <label>{fa ? 'نوع لنز' : 'Lens type'}<input value={contactSpecs.lensType} onChange={(event) => setContactSpecs((current) => ({ ...current, lensType: event.target.value }))} placeholder={fa ? 'روزانه، ماهانه...' : 'Daily, monthly...'}/></label>
            <label>{fa ? 'قطر (mm)' : 'Diameter (mm)'}<input type="number" inputMode="decimal" value={contactSpecs.diameter} onChange={(event) => setContactSpecs((current) => ({ ...current, diameter: event.target.value }))}/></label>
            <label>{fa ? 'انحنای پایه (BC)' : 'Base curve (BC)'}<input type="number" inputMode="decimal" value={contactSpecs.baseCurve} onChange={(event) => setContactSpecs((current) => ({ ...current, baseCurve: event.target.value }))}/></label>
            <label>{fa ? 'میزان آب (%)' : 'Water content (%)'}<input type="number" inputMode="decimal" value={contactSpecs.waterContent} onChange={(event) => setContactSpecs((current) => ({ ...current, waterContent: event.target.value }))}/></label>
            <label>{fa ? 'دورهٔ تعویض' : 'Replacement period'}<input value={contactSpecs.replacementPeriod} onChange={(event) => setContactSpecs((current) => ({ ...current, replacementPeriod: event.target.value }))} placeholder={fa ? 'روزانه / ماهانه' : 'Daily / monthly'}/></label>
            <label>{fa ? 'بازهٔ نمره' : 'Power range'}<input value={contactSpecs.powerRange} onChange={(event) => setContactSpecs((current) => ({ ...current, powerRange: event.target.value }))} placeholder="-6.00 تا +4.00"/></label>
            <label>{fa ? 'تعداد در بسته' : 'Pack count'}<input type="number" inputMode="numeric" value={contactSpecs.packCount} onChange={(event) => setContactSpecs((current) => ({ ...current, packCount: event.target.value }))}/></label>
            <label>{fa ? 'جنس لنز' : 'Lens material'}<input value={contactSpecs.lensMaterial} onChange={(event) => setContactSpecs((current) => ({ ...current, lensMaterial: event.target.value }))}/></label>
            <label className="span-2">{fa ? 'رنگ‌ها یا طیف‌های موجود (با کاما جدا شوند)' : 'Available colors (comma separated)'}<input value={lensColors} onChange={(event) => setLensColors(event.target.value)} placeholder="Hazel, Gray, Green"/></label>
          </div>
        </div>}

        {(isAccessory || isLensCare) && <div className="category-specific-fields general-product-specific-fields">
          <div className="category-fields-heading"><span className="section-kicker">{isAccessory ? 'ACCESSORY DETAILS' : 'LENS CARE DETAILS'}</span><h3>{isAccessory ? (fa ? 'ویژگی‌های لوازم جانبی' : 'Accessory details') : (fa ? 'ویژگی‌های محصول مراقبتی' : 'Care product details')}</h3></div>
          <div className="form-grid">
            <div className="editor-select-field">
              <span>{fa ? 'نوع محصول' : 'Product subtype'}</span>
              <CustomSelect ariaLabel={fa ? 'نوع محصول' : 'Product subtype'} value={accessoryType} onChange={(value) => setAccessoryType(value as AccessoryType)} options={isAccessory ? [
                { value: 'frame-case', label: fa ? 'جعبه و کیف عینک' : 'Frame case' },
                { value: 'eyewear-cleaning', label: fa ? 'لوازم تمیزکننده' : 'Eyewear cleaning' },
                { value: 'lens-storage', label: fa ? 'نگهداری لنز' : 'Lens storage' }
              ] : [
                { value: 'lens-storage', label: fa ? 'نگهداری لنز' : 'Lens storage' },
                { value: 'eyewear-cleaning', label: fa ? 'تمیزکننده و محلول' : 'Cleaner & solution' }
              ]}/>
            </div>
            <label>{fa ? 'جنس یا متریال' : 'Material'}<input value={generalSpecs.material} onChange={(event) => setGeneralSpecs((current) => ({ ...current, material: event.target.value }))}/></label>
            <label>{fa ? 'ابعاد' : 'Dimensions'}<input value={generalSpecs.dimensions} onChange={(event) => setGeneralSpecs((current) => ({ ...current, dimensions: event.target.value }))} placeholder={fa ? 'مثلاً ۱۶ × ۷ × ۴ سانتی‌متر' : 'e.g. 16 × 7 × 4 cm'}/></label>
            <label>{fa ? 'سازگاری با' : 'Compatible with'}<input value={generalSpecs.compatibleWith} onChange={(event) => setGeneralSpecs((current) => ({ ...current, compatibleWith: event.target.value }))}/></label>
            <label className="span-2">{fa ? 'محتویات بسته' : 'Package contents'}<input value={generalSpecs.packageContents} onChange={(event) => setGeneralSpecs((current) => ({ ...current, packageContents: event.target.value }))}/></label>
            {isLensCare && <>
              <label>{fa ? 'نوع مراقبت' : 'Care type'}<input value={generalSpecs.careType} onChange={(event) => setGeneralSpecs((current) => ({ ...current, careType: event.target.value }))}/></label>
              <label>{fa ? 'حجم / مقدار' : 'Volume / quantity'}<input value={generalSpecs.volume} onChange={(event) => setGeneralSpecs((current) => ({ ...current, volume: event.target.value }))}/></label>
              <label className="span-2">{fa ? 'روش یا توضیح استفاده' : 'Usage instructions'}<textarea rows={3} value={generalSpecs.usage} onChange={(event) => setGeneralSpecs((current) => ({ ...current, usage: event.target.value }))}/></label>
            </>}
          </div>
        </div>}
      </section>

      <section className="admin-card editor-section">
        <div className="editor-section-heading">
          <div>
            <span className="section-kicker">SEO / SEARCH VISIBILITY</span>
            <h2>{fa ? 'اطلاعات سئو محصول' : 'Product SEO metadata'}</h2>
            <p>{fa ? 'اختیاری؛ در صورت خالی بودن از نام و توضیحات محصول استفاده می‌شود.' : 'Optional; product title and description are used as fallback.'}</p>
          </div>
        </div>
        <div className="form-grid">
          <label>{fa ? 'عنوان سئو فارسی' : 'Persian SEO title'}<input value={seoTitleFa} onChange={(event) => setSeoTitleFa(event.target.value)} placeholder="عنوان مناسب موتور جست‌وجو"/></label>
          <label>English SEO title<input value={seoTitleEn} onChange={(event) => setSeoTitleEn(event.target.value)} placeholder="SEO title"/></label>
          <label>{fa ? 'توضیحات سئو فارسی' : 'Persian SEO description'}<textarea rows={3} value={seoDescFa} onChange={(event) => setSeoDescFa(event.target.value)}/></label>
          <label>English SEO description<textarea rows={3} value={seoDescEn} onChange={(event) => setSeoDescEn(event.target.value)}/></label>
        </div>
      </section>

      <section className="admin-card editor-section">
        <div className="editor-section-heading">
          <div>
            <span className="section-kicker">03 / PRODUCT OPTIONS</span>
            <h2>{variantHeading}</h2>
            <p>{fa ? 'برای هر گزینه، کد کالا و موجودی جداگانه ثبت کن.' : 'Set a SKU and stock quantity for each option.'}</p>
          </div>
          <button type="button" className="button button-outline" onClick={() => setVariants((current) => [...current, emptyVariant(current.length)])}><Plus size={15}/>{fa ? 'افزودن گزینه' : 'Add option'}</button>
        </div>
        {variants.map((variant, index) => <div className="variant-editor" key={variant.id}>
          <div className="variant-editor-top">
            <span className="variant-number">{String(index + 1).padStart(2, '0')}</span>
            <label className="variant-color-field"><span>{fa ? 'رنگ' : 'Color'}</span><input className="color-native" type="color" value={variant.colorHex} onChange={(event) => updateVariant(variant.id, { colorHex: event.target.value })}/></label>
            <label className="variant-name-field"><span>{isContactLens ? (fa ? 'رنگ / شماره لنز (فارسی)' : 'Color / power (FA)') : (fa ? 'نام گزینه (فارسی)' : 'Option name (FA)')}<input value={variant.colorName.fa} onChange={(event) => updateVariant(variant.id, { colorName: { ...variant.colorName, fa: event.target.value } })} placeholder={fa ? 'مثلاً مشکی' : 'e.g. Black'}/></span></label>
            <label className="variant-name-field"><span>{isContactLens ? (fa ? 'رنگ / شماره لنز (انگلیسی)' : 'Color / power (EN)') : (fa ? 'نام گزینه (انگلیسی)' : 'Option name (EN)')}<input value={variant.colorName.en} onChange={(event) => updateVariant(variant.id, { colorName: { ...variant.colorName, en: event.target.value } })} placeholder="e.g. Black"/></span></label>
            <label className="variant-sku-field"><span>SKU<input value={variant.sku} onChange={(event) => updateVariant(variant.id, { sku: event.target.value })} placeholder="NVR-001"/></span></label>
            <label className="variant-stock-field"><span>{fa ? 'موجودی' : 'Stock'}<input type="number" min="0" inputMode="numeric" value={variant.stock} onChange={(event) => updateVariant(variant.id, { stock: Math.max(0, Number(event.target.value) || 0) })}/></span></label>
            <button type="button" className="icon-button danger-icon variant-remove-button" onClick={() => setVariants((current) => current.filter((item) => item.id !== variant.id))} aria-label={fa ? 'حذف گزینه' : 'Remove option'}><Trash2 size={16}/></button>
          </div>

          {isEyewear && <div className="variant-tryon-fields">
            <div className="tryon-variant-heading">
              <strong>{fa ? 'تصاویر Virtual Try-On این رنگ' : 'Virtual try-on views for this color'}</strong>
              <span className={canTryOn(variant) ? 'status-active' : 'status-inactive'}>{canTryOn(variant) ? (fa ? 'فعال' : 'Ready') : (fa ? 'غیرفعال / ناقص' : 'Inactive / incomplete')}</span>
            </div>
            <div className="asset-upload-grid">
              {(['front', 'left', 'right'] as const).map((view) => {
                const url = variant.tryOn[view];
                return <label className={`asset-upload ${url ? 'has-image' : ''}`} key={view}>
                  {url ? <Image src={url} alt={uploadLabel(view)} width={160} height={100} unoptimized/> : <UploadCloud size={22}/>}
                  <strong>{uploadLabel(view)}</strong>
                  <small>{url ? (fa ? 'تصویر انتخاب شد' : 'Image selected') : (fa ? 'انتخاب تصویر PNG' : 'Choose transparent PNG')}</small>
                  <input type="file" accept="image/png,image/webp" onChange={(event) => void handleAsset(variant.id, view, event.target.files?.[0])}/>
                </label>;
              })}
            </div>
            <label className="switch-line">
              <input type="checkbox" checked={variant.tryOn.enabled} disabled={!isComplete(variant) || !tryOnEnabled} onChange={(event) => updateVariant(variant.id, { tryOn: { ...variant.tryOn, enabled: event.target.checked } })}/>
              <span className="switch-ui"/><span>{fa ? 'فعال‌سازی Try-On برای این رنگ' : 'Enable try-on for this color'}</span>
            </label>
            {!isComplete(variant) && <p className="inline-warning">{fa ? 'برای فعال شدن، هر سه تصویر Front، Left و Right باید آپلود شوند.' : 'Upload all three views to enable try-on for this color.'}</p>}
          </div>}
        </div>)}
      </section>

      <section className="admin-card editor-section">
        <div className="editor-section-heading">
          <div><span className="section-kicker">04 / MEDIA & PREVIEW</span><h2>{fa ? 'تصاویر اصلی محصول' : 'Product gallery & preview'}</h2></div>
        </div>
        <div className="form-grid">
          <label className="span-2">{fa ? 'مسیر تصویر محلی یا انتخاب فایل' : 'Local public image path or upload'}
            <input value={mainImage.startsWith('blob:') ? '' : mainImage} onChange={(event) => setMainImage(event.target.value)} placeholder="/images/products/nooreva-studio.webp"/>
            <input type="file" accept="image/*" onChange={(event) => void handleImage(event.target.files?.[0], 'main')}/>
          </label>
          <label className="span-2">{fa ? 'مسیر تصویر Lifestyle یا انتخاب فایل' : 'Local lifestyle image path or upload'}
            <input value={hoverImage.startsWith('blob:') ? '' : hoverImage} onChange={(event) => setHoverImage(event.target.value)} placeholder="/images/editorial/nooreva-model.webp"/>
            <input type="file" accept="image/*" onChange={(event) => void handleImage(event.target.files?.[0], 'hover')}/>
          </label>
        </div>
        {isEyewear && <label className="switch-line product-tryon-master">
          <input type="checkbox" checked={tryOnEnabled} onChange={(event) => setTryOnEnabled(event.target.checked)}/>
          <span className="switch-ui"/>
          <span><strong>{fa ? 'فعال بودن Virtual Try-On برای کل محصول' : 'Enable Virtual Try-On for this product'}</strong><small>{fa ? 'خاموش کردن این گزینه، Try-On تمام رنگ‌ها را غیرفعال می‌کند.' : 'Turning this off disables try-on for every variant.'}</small></span>
        </label>}
        {error && <div className="error-note" role="alert">{error}</div>}
        <div className="editor-footer-actions">
          <button type="button" className="button button-outline" onClick={() => setPreview(true)}><Eye size={16}/>{fa ? 'پیش‌نمایش' : 'Preview'}</button>
          <button type="button" className="button button-outline" onClick={() => onSave(false)}><Save size={16}/>{existing ? (fa ? 'ذخیره تغییرات' : 'Save changes') : (fa ? 'ذخیره پیش‌نویس' : 'Save draft')}</button>
          <button type="button" className="button button-dark" onClick={() => onSave(true)}><Check size={16}/>{fa ? 'انتشار محصول' : 'Publish product'}</button>
        </div>
      </section>

      {pendingStatus && <div className="dialog-backdrop" role="presentation"><section className="confirm-dialog product-status-confirm" role="alertdialog" aria-modal="true" aria-labelledby="editor-status-confirm-title"><h3 id="editor-status-confirm-title">{fa ? 'تأیید تغییر وضعیت محصول' : 'Confirm product status change'}</h3><p>{fa ? `آیا می‌خواهید وضعیت «${titleFa || titleEn || 'این محصول'}» را به «${productStatusLabel(pendingStatus)}» تغییر دهید؟` : `Change “${titleEn || titleFa || 'this product'}” to “${productStatusLabel(pendingStatus)}”?`}</p><div><button type="button" className="button button-outline" onClick={() => setPendingStatus(null)}>{fa ? 'انصراف' : 'Cancel'}</button><button type="button" className="button button-dark" onClick={() => { setStatus(pendingStatus); setPendingStatus(null); }}>{fa ? 'بله، تغییر بده' : 'Confirm change'}</button></div></section></div>}

      {preview && <div className="dialog-backdrop">
        <div className="product-preview-dialog" role="dialog" aria-modal="true" aria-labelledby="product-preview-title">
          <header><h2 id="product-preview-title">{fa ? 'پیش‌نمایش محصول' : 'Product preview'}</h2><button type="button" className="icon-button" onClick={() => setPreview(false)} aria-label={fa ? 'بستن' : 'Close'}><X size={18}/></button></header>
          <div className="preview-languages"><span className={contentFa ? 'valid' : ''}>فارسی {contentFa ? '✓' : '—'}</span><span className={contentEn ? 'valid' : ''}>English {contentEn ? '✓' : '—'}</span></div>
          <div className="preview-product-content">
            <div className="preview-image-block">{mainImage ? <Image src={mainImage} alt="Product preview" width={720} height={460} unoptimized/> : <div className="placeholder-preview"><ImagePlus size={28}/>{fa ? 'تصویر اصلی محصول' : 'Main image'}</div>}</div>
            <div>
              <span className="section-kicker">{categoryLabel(category, fa, categories)} · {mockBrands.find((brand) => brand.id === brandId)?.name}</span>
              <h2>{(activeLang === 'fa' ? titleFa : titleEn) || titleFa || titleEn || 'Product title'}</h2>
              <p>{(activeLang === 'fa' ? descFa : descEn) || descFa || descEn || 'Product description'}</p>
              <div className="preview-price-line">
                {normalizedDiscount > 0 && <s>{formatToman(normalizedBasePrice, locale)}</s>}
                <strong>{formatToman(salePrice, locale)}</strong>
              </div>
              <div className="swatches">{variants.map((variant) => <i key={variant.id} style={{ background: variant.colorHex }}/>)}</div>
            </div>
          </div>
          <button type="button" className="button button-dark full" onClick={() => setPreview(false)}>{fa ? 'بازگشت به ویرایش' : 'Back to editing'}</button>
        </div>
      </div>}
    </div>
  );
}
