"use client";

import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { readLocalStorageJson, writeLocalStorageJson } from "@/lib/storage";
import { useAuth } from "@/contexts/auth-context";

const STORAGE_KEY_LEGACY = "shopix:cart:v1";

function getStorageKey(user) {
  const userId = user?._id ?? user?.id;
  if (!userId) return null;
  return `shopix:cart:v1:${String(userId)}`;
}

function normalizeLine(product, quantity) {
  const id = String(product._id ?? product.id);
  const slug = product.tvcItemNo || id;
  const price = product.discountedPrice ?? product.price ?? 0;
  const image =
    product.mainImage ||
    product.images?.[0]?.url ||
    product.image ||
    product.images?.[0] ||
    null;

  return {
    id,
    slug,
    title: product.title,
    price,
    image,
    quantity,
    tvcSku: product.sku || product.tvcItemNo,
    stock: typeof product.stock === "number" ? product.stock : 999,
  };
}

function reducer(state, action) {
  switch (action.type) {
    case "hydrate":
      return action.payload;
    case "add": {
      const { product, quantity } = action.payload;
      const normalized = normalizeLine(product, 1);
      const productId = normalized.id;
      const existing = state[productId];
      const cap = typeof normalized.stock === "number" ? normalized.stock : Number.POSITIVE_INFINITY;
      const requestedQty = Number(quantity) > 0 ? Number(quantity) : 1;
      const nextQty = Math.min((existing?.quantity || 0) + requestedQty, cap);
      return { ...state, [productId]: normalizeLine(product, nextQty) };
    }
    case "remove": {
      const next = { ...state };
      delete next[action.payload];
      return next;
    }
    case "setQty": {
      const { productId, quantity } = action.payload;
      const existing = state[productId];
      if (!existing) return state;
      const cap = typeof existing.stock === "number" ? existing.stock : Number.POSITIVE_INFINITY;
      const parsedQty = Number(quantity);
      const nextQty = Math.min(cap, Math.max(1, Number.isFinite(parsedQty) ? parsedQty : 1));
      return { ...state, [productId]: { ...existing, quantity: nextQty } };
    }
    case "clear":
      return {};
    default:
      return state;
  }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [linesById, dispatch] = useReducer(reducer, {});
  const { user, isAuthenticated, ready } = useAuth();

  const storageKey = useMemo(() => getStorageKey(user), [user]);

  useEffect(() => {
    if (!ready) return;
    if (!isAuthenticated || !storageKey) {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(STORAGE_KEY_LEGACY);
      }
      dispatch({ type: "clear" });
      return;
    }

    const stored = readLocalStorageJson(storageKey, {});
    if (Object.keys(stored).length > 0) {
      dispatch({ type: "hydrate", payload: stored });
      return;
    }

    const legacy = readLocalStorageJson(STORAGE_KEY_LEGACY, {});
    if (Object.keys(legacy).length > 0) {
      dispatch({ type: "hydrate", payload: legacy });
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(STORAGE_KEY_LEGACY);
      }
      return;
    }

    dispatch({ type: "hydrate", payload: {} });
  }, [ready, isAuthenticated, storageKey]);

  useEffect(() => {
    if (!ready) return;
    if (!isAuthenticated || !storageKey) return;
    writeLocalStorageJson(storageKey, linesById);
  }, [linesById, ready, isAuthenticated, storageKey]);

  const api = useMemo(() => {
    if (!ready || !isAuthenticated) {
      return {
        lines: [],
        count: 0,
        subtotal: 0,
        add: () => {},
        remove: () => {},
        setQty: () => {},
        clear: () => {},
      };
    }

    const lines = Object.values(linesById);
    const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);

    return {
      lines,
      count: lines.reduce((sum, l) => sum + l.quantity, 0),
      subtotal,
      add: (product, quantity) =>
        dispatch({ type: "add", payload: { product, quantity: Number(quantity) > 0 ? Number(quantity) : 1 } }),
      remove: (productId) => dispatch({ type: "remove", payload: productId }),
      setQty: (productId, quantity) =>
        dispatch({ type: "setQty", payload: { productId, quantity } }),
      clear: () => dispatch({ type: "clear" }),
    };
  }, [linesById, ready, isAuthenticated]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
