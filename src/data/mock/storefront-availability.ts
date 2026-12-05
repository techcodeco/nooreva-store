import type { StorefrontAvailability } from '@/types/storefront';

/**
 * Frontend fallback for the boutique entrance.
 * A future backend/store-settings response can replace this object without
 * changing the door animation component. Keep status=open for the live store.
 */
export const storefrontAvailability: StorefrontAvailability = {
  status: 'open',
};
