import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
interface CartLine { productId: string; variantId: string; quantity: number; }
interface ShoppingState { cart: CartLine[]; wishlist: string[]; comparison: string[]; }
const initialState: ShoppingState = { cart: [], wishlist: ['p-002'], comparison: [] };
const shoppingSlice = createSlice({
  name: 'shopping', initialState,
  reducers: {
    addToCart(state, action: PayloadAction<{ productId: string; variantId: string; quantity?: number }>) {
      const existing = state.cart.find((line) => line.productId === action.payload.productId && line.variantId === action.payload.variantId);
      const quantity = Math.max(1, Math.floor(action.payload.quantity ?? 1));
      if (existing) existing.quantity += quantity; else state.cart.push({ productId: action.payload.productId, variantId: action.payload.variantId, quantity });
    },
    removeFromCart(state, action: PayloadAction<{ productId: string; variantId: string }>) {
      state.cart = state.cart.filter((line) => !(line.productId === action.payload.productId && line.variantId === action.payload.variantId));
    },
    setQuantity(state, action: PayloadAction<{ productId: string; variantId: string; quantity: number }>) {
      const line = state.cart.find((item) => item.productId === action.payload.productId && item.variantId === action.payload.variantId);
      if (line) line.quantity = Math.max(1, action.payload.quantity);
    },
    toggleWishlist(state, action: PayloadAction<string>) {
      state.wishlist = state.wishlist.includes(action.payload) ? state.wishlist.filter((id) => id !== action.payload) : [...state.wishlist, action.payload];
    },
    toggleComparison(state, action: PayloadAction<string>) {
      if (state.comparison.includes(action.payload)) state.comparison = state.comparison.filter((id) => id !== action.payload);
      else if (state.comparison.length < 3) state.comparison.push(action.payload);
    },
    clearCart(state) { state.cart = []; }
  }
});
export const { addToCart, removeFromCart, setQuantity, toggleWishlist, toggleComparison, clearCart } = shoppingSlice.actions;
export default shoppingSlice.reducer;
