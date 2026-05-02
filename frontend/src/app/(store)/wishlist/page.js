"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WishlistProductCard } from "@/components/store/wishlist-product-card";
import { useWishlist } from "@/components/store/wishlist-context";

export default function WishlistPage() {
  const wishlist = useWishlist();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check authentication on mount
  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    const userData = localStorage.getItem("shopix_user") || sessionStorage.getItem("shopix_user");

    if (!token || !userData) {
      router.push("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(userData);
      setIsAuthenticated(true);
    } catch (error) {
      console.error("Error parsing user data:", error);
      router.push("/login");
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  // Check authentication first
  if (isLoading) {
    return (
      <Container className="py-12 sm:py-16">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-white">Checking authentication...</div>
        </div>
      </Container>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect to login
  }

  return (
    <Container className="py-12 sm:py-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">Wishlist</div>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Saved products</h1>
          <p className="mt-2 text-sm text-zinc-400">
            Save items for later. Move them to cart when you're ready.
          </p>
        </div>
        <Link href="/products">
          <Button variant="secondary">Continue shopping</Button>
        </Link>
      </div>

      {wishlist.loading ? (
        <Card className="mt-10 p-8">
          <div className="text-center text-zinc-400">Loading wishlist...</div>
        </Card>
      ) : wishlist.items.length === 0 ? (
        <Card className="mt-10 p-8">
          <div className="text-lg font-semibold">Your wishlist is empty</div>
          <div className="mt-2 text-sm text-zinc-400">
            Browse products and tap the heart icon to save them.
          </div>
          <div className="mt-6">
            <Link href="/products">
              <Button>Browse products</Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {wishlist.items.map((item) => (
            <WishlistProductCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </Container>
  );
}
