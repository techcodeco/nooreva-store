import type { FaceShape } from './face-shape-analysis';

export type FrameStyleKey = 'aviator' | 'wayfarer' | 'clubmaster' | 'round' | 'oval' | 'butterfly' | 'shield' | 'rectangle' | 'square' | 'oversized';

export const FRAME_STYLE_COMPATIBILITY: Record<FrameStyleKey, readonly FaceShape[]> = {
  // Transcribed from the user's supplied NOORÉVA face-shape / frame-style matrix.
  aviator: ['rounded-rectangle', 'rectangle', 'round', 'square', 'inverted-triangle', 'heart', 'diamond', 'triangle', 'oval'],
  wayfarer: ['rounded-rectangle', 'rectangle', 'square', 'inverted-triangle', 'oval'],
  clubmaster: ['rounded-rectangle', 'rectangle', 'square', 'triangle', 'oval'],
  round: ['rounded-rectangle', 'rectangle', 'square', 'inverted-triangle', 'diamond'],
  oval: ['rounded-rectangle', 'rectangle', 'square', 'diamond', 'triangle'],
  butterfly: ['round', 'square', 'heart', 'oval'],
  shield: ['rounded-rectangle', 'rectangle', 'round', 'square', 'inverted-triangle', 'heart', 'diamond', 'triangle', 'oval'],
  rectangle: ['round', 'heart', 'triangle', 'oval'],
  square: ['round', 'inverted-triangle', 'oval'],
  oversized: ['rounded-rectangle', 'rectangle', 'square', 'oval']
};

export const FRAME_STYLE_LABELS: Record<FrameStyleKey, { fa: string; en: string }> = {
  aviator: { fa: 'خلبانی', en: 'Aviator' },
  wayfarer: { fa: 'ویفرر', en: 'Wayfarer' },
  clubmaster: { fa: 'کلاب‌مستر', en: 'Clubmaster' },
  round: { fa: 'گرد', en: 'Round' },
  oval: { fa: 'بیضی', en: 'Oval' },
  butterfly: { fa: 'پروانه‌ای', en: 'Butterfly' },
  shield: { fa: 'پوشاننده', en: 'Shield' },
  rectangle: { fa: 'مستطیلی', en: 'Rectangular' },
  square: { fa: 'مربعی', en: 'Square' },
  oversized: { fa: 'بزرگ‌سایز', en: 'Oversized' }
};

export const FACE_SHAPE_LABELS: Record<Exclude<FaceShape, 'oblong'>, { fa: string; en: string }> = {
  'rounded-rectangle': { fa: 'مستطیلی گردگوشه', en: 'Rounded rectangle' },
  rectangle: { fa: 'مستطیلی', en: 'Rectangle' },
  round: { fa: 'گرد', en: 'Round' },
  square: { fa: 'مربعی', en: 'Square' },
  'inverted-triangle': { fa: 'مثلث وارون', en: 'Inverted triangle' },
  heart: { fa: 'قلبی', en: 'Heart' },
  diamond: { fa: 'لوزی', en: 'Diamond' },
  triangle: { fa: 'مثلثی', en: 'Triangle' },
  oval: { fa: 'بیضی', en: 'Oval' }
};

export function getFrameStyleKey(frameShape?: string): FrameStyleKey | null {
  const normalized = (frameShape ?? '').trim().toLowerCase().replace(/[\s_-]+/g, '');
  if (!normalized) return null;
  if (normalized.includes('aviator') || normalized.includes('pilot') || normalized.includes('خلبانی')) return 'aviator';
  if (normalized.includes('wayfarer') || normalized.includes('ویفرر')) return 'wayfarer';
  if (normalized.includes('clubmaster') || normalized.includes('کلاب')) return 'clubmaster';
  if (normalized.includes('butterfly') || normalized.includes('cat-eye') || normalized.includes('cateye') || normalized.includes('پروانه') || normalized.includes('کت')) return 'butterfly';
  if (normalized.includes('shield') || normalized.includes('visor') || normalized.includes('پوشاننده')) return 'shield';
  if (normalized.includes('oversized') || normalized.includes('بزرگ')) return 'oversized';
  if (normalized === 'round' || normalized === 'گرد') return 'round';
  if (normalized === 'oval' || normalized === 'بیضی') return 'oval';
  if (normalized.includes('square') || normalized.includes('مربع')) return 'square';
  if (normalized.includes('rectang') || normalized.includes('مستطیل')) return 'rectangle';
  return null;
}

export function isFrameStyleCompatible(style: FrameStyleKey, shape: FaceShape): boolean {
  const normalizedShape = shape === 'oblong' ? 'rounded-rectangle' : shape;
  return FRAME_STYLE_COMPATIBILITY[style].includes(normalizedShape as Exclude<FaceShape, 'oblong'>);
}

export function isProductRecommendedForFace(product: { frameShape?: string; suitableFaceShapes: FaceShape[] }, shape: FaceShape): boolean {
  const normalizedShape = shape === 'oblong' ? 'rounded-rectangle' : shape;
  const style = getFrameStyleKey(product.frameShape);
  const styleMatch = style ? isFrameStyleCompatible(style, normalizedShape) : true;
  const configuredShapes = product.suitableFaceShapes.map((value) => value === 'oblong' ? 'rounded-rectangle' : value);
  const productMetadataMatch = configuredShapes.length === 0 || configuredShapes.includes(normalizedShape);
  return styleMatch && productMetadataMatch;
}
