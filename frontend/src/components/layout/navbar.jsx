"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import {
  IconCart,
  IconHeart,
  IconSearch,
  IconUser,
  IconMenu,
  IconClose,
  IconChevronRight,
} from "@/components/icons/icons";
import { useCart } from "@/components/store/cart-context";
import { useWishlist } from "@/components/store/wishlist-context";
import { BrandMark } from "@/components/brand/brand-mark";
import { useAuth } from "@/contexts/auth-context";

function NavLink({ href, children }) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/" && pathname?.startsWith(href));

  return (
    <Link
      href={href}
      className={cn(
        "text-sm font-medium transition-colors cursor-pointer",
        active ? "text-white" : "text-zinc-300 hover:text-white",
      )}
    >
      {children}
    </Link>
  );
}

export function Navbar() {
  const { count: cartCount } = useCart();
  const { count: wishCount } = useWishlist();
  const { isAuthenticated, ready } = useAuth();
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const showUserCollections = ready && isAuthenticated;

  const quickLinks = useMemo(
    () => [
      { href: "/products", label: "Shop" },
      { href: "/deals", label: "Deals" },
      { href: "/track", label: "Track order" },
      { href: "/faq", label: "Help" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
    [],
  );

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <Container className="flex h-[72px] items-center gap-4">
          <BrandMark />

          <nav className="hidden items-center gap-6 md:flex ml-8">
            {quickLinks.map((l) => (
              <NavLink key={l.href} href={l.href}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 h-11">
              <IconSearch className="h-4 w-4 text-zinc-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products"
                className="w-56 bg-transparent text-sm text-white placeholder:text-zinc-500 outline-none"
              />
            </div>

            {showUserCollections ? (
              <>
                <Link
                  href="/wishlist"
                  className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition cursor-pointer"
                  aria-label="Wishlist"
                >
                  <IconHeart className="h-5 w-5" />
                  {wishCount > 0 ? (
                    <span className="absolute -right-1 -top-1 min-w-5 h-5 rounded-full bg-white text-black text-[11px] px-1 inline-flex items-center justify-center font-semibold">
                      {wishCount}
                    </span>
                  ) : null}
                </Link>

                <Link
                  href="/cart"
                  className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition cursor-pointer"
                  aria-label="Cart"
                >
                  <IconCart className="h-5 w-5" />
                  {cartCount > 0 ? (
                    <span className="absolute -right-1 -top-1 min-w-5 h-5 rounded-full bg-white text-black text-[11px] px-1 inline-flex items-center justify-center font-semibold">
                      {cartCount}
                    </span>
                  ) : null}
                </Link>
              </>
            ) : null}

            <Link
              href="/account"
              className="hidden sm:inline-flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 hover:bg-white/10 transition cursor-pointer"
            >
              <IconUser className="h-5 w-5" />
              <span className="text-sm">Account</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition cursor-pointer"
              aria-label="Open menu"
            >
              <IconMenu className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile slide‑in drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative ml-auto flex h-full w-80 max-w-full flex-col bg-black/95 border-l border-white/10">
            <div className="flex items-center justify-between p-4">
              <div onClick={() => setMobileMenuOpen(false)} className="cursor-pointer">
                <BrandMark />
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition cursor-pointer"
                aria-label="Close menu"
              >
                <IconClose className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-4 space-y-2">
              {quickLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 h-12 text-sm font-medium transition hover:bg-white/10 cursor-pointer"
                >
                  <span>{l.label}</span>
                  <IconChevronRight className="h-4 w-4 text-zinc-400" />
                </Link>
              ))}

              <div className="pt-4 space-y-2">
                {showUserCollections ? (
                  <>
                    <Link
                      href="/wishlist"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 h-12 text-sm font-medium transition hover:bg-white/10 cursor-pointer"
                    >
                      <span>Wishlist</span>
                      {wishCount > 0 ? (
                        <span className="min-w-5 h-5 rounded-full bg-white text-black text-[11px] px-1 inline-flex items-center justify-center font-semibold">
                          {wishCount}
                        </span>
                      ) : null}
                    </Link>

                    <Link
                      href="/cart"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 h-12 text-sm font-medium transition hover:bg-white/10 cursor-pointer"
                    >
                      <span>Cart</span>
                      {cartCount > 0 ? (
                        <span className="min-w-5 h-5 rounded-full bg-white text-black text-[11px] px-1 inline-flex items-center justify-center font-semibold">
                          {cartCount}
                        </span>
                      ) : null}
                    </Link>
                  </>
                ) : null}

                <Link
                  href="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 h-12 text-sm font-medium transition hover:bg-white/10 cursor-pointer"
                >
                  <span>Account</span>
                  <IconUser className="h-4 w-4 text-zinc-400" />
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
