"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(() => {
    if (typeof window === "undefined") return;
    const t = localStorage.getItem("token") || sessionStorage.getItem("token");
    const raw = localStorage.getItem("shopix_user") || sessionStorage.getItem("shopix_user");
    setToken(t);
    if (t && raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        setUser(null);
      }
    } else {
      setUser(null);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("shopix_user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("shopix_user");
    setUser(null);
    setToken(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      ready,
      refresh,
      logout,
    }),
    [user, token, ready, refresh, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
