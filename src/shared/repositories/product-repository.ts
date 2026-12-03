import { mockProducts } from '@/data/mock/products';
import type { Product } from '@/types';

/** Replace this demo repository with an API-backed repository when the independent backend is ready. */
export interface ProductRepository {
  getAll(): Promise<Product[]>;
  getBySlug(slug: string): Promise<Product | undefined>;
}

export const mockProductRepository: ProductRepository = {
  async getAll() { return mockProducts; },
  async getBySlug(slug) { return mockProducts.find((product) => product.slug === slug); }
};
