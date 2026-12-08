export type Locale = 'fa' | 'en';
export type ProductCategory = string;
export type ProductCategoryType = 'eyewear' | 'contact-lens' | 'accessory' | 'lens-care';
export type AccessoryType = 'frame-case' | 'eyewear-cleaning' | 'lens-storage';
export type FaceShape = 'rounded-rectangle' | 'rectangle' | 'round' | 'square' | 'inverted-triangle' | 'heart' | 'diamond' | 'triangle' | 'oval' | 'oblong'; // oblong is retained for legacy catalogue entries
export type Audience = 'women' | 'men' | 'unisex';
export type LensView = 'front' | 'left' | 'right';

export interface LocalizedText { fa: string; en: string; }
export interface TryOnViewCalibration { lensCentreSpan: number; lensCentreX: number; lensCentreY: number; }
export interface TryOnAssets { front?: string; left?: string; right?: string; enabled: boolean; calibration?: Partial<Record<LensView, Partial<TryOnViewCalibration>>>; }
export interface ProductVariant {
  id: string;
  colorName: LocalizedText;
  colorHex: string;
  sku: string;
  stock: number;
  tryOn: TryOnAssets;
  images: string[];
}
export interface ProductSpecs {
  lensWidth?: number;
  lensHeight?: number;
  bridgeWidth?: number;
  templeLength?: number;
  frameWidth?: number;
  weight?: number;
  frameMaterial?: string;
  lensMaterial?: string;
  hingeType?: string;
  lensFeatures?: string[];
  uvProtection?: string;
  [key: string]: string | number | string[] | undefined;
}
export interface Product {
  id: string;
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  seo?: { title: LocalizedText; description: LocalizedText };
  features: { fa: string[]; en: string[] };
  /** Category code selected from the admin category registry. */
  category: ProductCategory;
  /** Broad product type used to render the appropriate specification fields. */
  categoryType?: ProductCategoryType;
  accessoryType?: AccessoryType;
  brandId: string;
  brandName: string;
  audience: Audience;
  suitableFaceShapes: FaceShape[];
  frameShape?: string;
  lensColors?: string[];
  price: number;
  compareAtPrice?: number;
  /** Show a localized fast-shipping badge on the product card. */
  fastShipping?: boolean;
  rating: number;
  reviewCount: number;
  views: number;
  comments: number;
  status: 'published' | 'draft' | 'out-of-stock';
  featured: boolean;
  createdAt: string;
  images: string[];
  hoverImage: string;
  variants: ProductVariant[];
  specs: ProductSpecs;
  tryOnEnabled: boolean;
}
export interface Brand { id: string; name: string; slug: string; description: LocalizedText; logo?: string; productCount: number; }
export interface Article { id: string; slug: string; title: LocalizedText; excerpt: LocalizedText; content?: LocalizedText; category: string; author: string; date: string; readTime: number; image: string; status: 'published'|'draft'; views: number; popularity?: number; seo?: { title: LocalizedText; description: LocalizedText }; }
export interface FAQItem { id: string; question: LocalizedText; answer: LocalizedText; category: string; published: boolean; }
export interface ServiceItem { id: string; title: LocalizedText; description: LocalizedText; icon: string; active: boolean; }
export interface Order { id: string; customer: string; date: string; total: number; status: 'در انتظار پرداخت'|'در حال پردازش'|'ارسال شده'|'تکمیل شده'|'لغو شده'|'مرجوع شده'; items: number; }
