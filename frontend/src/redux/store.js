"use client";

import { configureStore } from '@reduxjs/toolkit';
import initialReducer from './slices/initialSlice';
import productsReducer from './slices/productslice';
import wishlistReducer from './slices/wishlistslice';

export const store = configureStore({
  reducer: {
    app: initialReducer,
     products: productsReducer, 
     wishlist: wishlistReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

// Type definitions for TypeScript users (if needed)
// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;
