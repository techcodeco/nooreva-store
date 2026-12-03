import { createEntityAdapter, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '@/types';
import { mockProducts } from '@/data/mock/products';
import type { RootState } from '@/store';

const productsAdapter = createEntityAdapter<Product>();
const initialState = productsAdapter.getInitialState({ initialized: true });
const productsSlice = createSlice({
  name: 'products',
  initialState: productsAdapter.setAll(initialState, mockProducts),
  reducers: {
    productAdded: productsAdapter.addOne,
    productUpdated: productsAdapter.upsertOne,
    productRemoved: productsAdapter.removeOne,
    productPatched: productsAdapter.updateOne,
    productsReplaced: productsAdapter.setAll,
    productStatusChanged(state, action: PayloadAction<{ id: string; status: Product['status'] }>) {
      productsAdapter.updateOne(state, { id: action.payload.id, changes: { status: action.payload.status } });
    },
    variantStockChanged(state, action: PayloadAction<{ productId: string; variantId: string; stock: number }>) {
      const product = state.entities[action.payload.productId];
      if (!product) return;
      const variant = product.variants.find((item) => item.id === action.payload.variantId);
      if (variant) variant.stock = action.payload.stock;
    }
  }
});

export const { productAdded, productUpdated, productRemoved, productPatched, productsReplaced, productStatusChanged, variantStockChanged } = productsSlice.actions;
export const productSelectors = productsAdapter.getSelectors<RootState>((state) => state.products);
export default productsSlice.reducer;
