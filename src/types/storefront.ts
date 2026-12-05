export type StorefrontAvailability = {
  /** Controls whether the intro doors may open while the visitor scrolls. */
  status: 'open' | 'closed';
  /** Optional localized notice shown on the door and in the intro while closed. */
  closureReason?: {
    fa: string;
    en: string;
  };
};
