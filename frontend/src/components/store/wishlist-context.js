"use client";

import React, { createContext, useContext, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToWishlist,
  removeFromWishlist,
  fetchWishlist,
  checkWishlistStatus,
  clearWishlist
} from "@/redux/slices/wishlistslice";
import { getToken, isAuthenticated } from "@/lib/auth";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const dispatch = useDispatch();
  const { items, loading, error, statusChecks } = useSelector((state) => state.wishlist);
  const [isClient, setIsClient] = React.useState(false);

  // Ensure we're on client side before accessing localStorage
  React.useEffect(() => {
    setIsClient(true);
  }, []);

  // Fetch wishlist on mount if user is authenticated and we're on client side
  useEffect(() => {
    if (isClient && isAuthenticated()) {
      dispatch(fetchWishlist());
    }
  }, [dispatch, isClient]);

  const api = useMemo(() => {
    if (!isClient) {
      // Return a minimal API during SSR
      return {
        items: [],
        count: 0,
        loading: false,
        error: null,
        isAuthenticated: false,
        has: () => false,
        add: async () => { throw new Error('Authentication required'); },
        remove: async () => { throw new Error('Authentication required'); },
        toggle: async () => { console.log('Please login to use wishlist'); },
        checkStatus: async () => {},
        clear: () => {},
        refresh: () => {}
      };
    }

    const token = getToken();
    const userIsAuthenticated = Boolean(token);
    
    return {
      items: items.map(item => ({
        id: item.product._id,
        slug: item.product.tvcItemNo,
        title: item.product.title,
        price: item.product.price,
        image: item.product.mainImage || item.product.images?.[0]?.url,
        stock: item.product.stock || 0,
        full: item.product
      })),
      count: items.length,
      loading,
      error,
      isAuthenticated: userIsAuthenticated,
      has: (productId) => Boolean(statusChecks[productId]),
      add: async (product) => {
        if (!userIsAuthenticated) {
          throw new Error('Authentication required');
        }
        try {
          await dispatch(addToWishlist(product._id || product.id)).unwrap();
        } catch (error) {
          if (error === 'Not authorized') {
            throw new Error('Session expired. Please login again.');
          }
          console.error('Failed to add to wishlist:', error);
          throw error;
        }
      },
      remove: async (productId) => {
        if (!userIsAuthenticated) {
          throw new Error('Authentication required');
        }
        try {
          await dispatch(removeFromWishlist(productId)).unwrap();
        } catch (error) {
          if (error === 'Not authorized') {
            throw new Error('Session expired. Please login again.');
          }
          console.error('Failed to remove from wishlist:', error);
          throw error;
        }
      },
      toggle: async (product) => {
        const productId = product._id || product.id;
        if (!userIsAuthenticated) {
          // Could show a login modal or redirect to login
          console.log('Please login to use wishlist');
          return;
        }
        
        if (statusChecks[productId]) {
          await api.remove(productId);
        } else {
          await api.add(product);
        }
      },
      checkStatus: async (productId) => {
        if (!userIsAuthenticated) {
          return;
        }
        try {
          await dispatch(checkWishlistStatus(productId)).unwrap();
        } catch (error) {
          // Silently ignore auth errors - token may be expired
          if (error === 'Not authorized' || error === 'Authentication required') {
            return;
          }
          console.error('Failed to check wishlist status:', error);
        }
      },
      clear: () => dispatch(clearWishlist()),
      refresh: () => {
        if (userIsAuthenticated) {
          dispatch(fetchWishlist());
        }
      }
    };
  }, [items, loading, error, statusChecks, dispatch, isClient]);

  return <WishlistContext.Provider value={api}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
