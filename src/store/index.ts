import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './features/products/productsSlice';
import shoppingReducer from './features/shopping/shoppingSlice';
export const makeStore = () => configureStore({ reducer: { products: productsReducer, shopping: shoppingReducer }, devTools: process.env.NODE_ENV !== 'production' });
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
