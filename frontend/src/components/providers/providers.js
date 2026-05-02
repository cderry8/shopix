"use client";

import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import { CartProvider } from "@/components/store/cart-context";
import { WishlistProvider } from "@/components/store/wishlist-context";
import { AuthProvider } from "@/contexts/auth-context";

const STORAGE_RESET_MARKER_KEY = "shopix:storage-reset:2026-04-08";

export function Providers({ children }) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(STORAGE_RESET_MARKER_KEY) === "done") return;

    localStorage.removeItem("token");
    localStorage.removeItem("shopix_user");
    localStorage.removeItem("shopix:cart:v1");
    localStorage.removeItem("shopix:payment-session");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("shopix_user");

    localStorage.setItem(STORAGE_RESET_MARKER_KEY, "done");
  }, []);

  return (
    <Provider store={store}>
      <AuthProvider>
        <WishlistProvider>
          <CartProvider>{children}</CartProvider>
        </WishlistProvider>
      </AuthProvider>
    </Provider>
  );
}
