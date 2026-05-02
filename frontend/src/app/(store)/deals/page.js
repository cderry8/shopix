"use client";

import React, { useEffect } from "react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { ProductCard } from "@/components/store/product-card";
import { ProductCardShimmer } from "@/components/ui/shimmer";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchProducts } from "@/redux/slices/productslice";
import { isOnDeal } from "@/lib/pricing";

export default function DealsPage() {
  const dispatch = useAppDispatch();
  const { products, loading } = useAppSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const deals = (products || []).filter(isOnDeal);

  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <div className="text-xs uppercase tracking-[0.22em] text-amber-400/90">Special offers</div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Deals &amp; savings</h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Products here are on sale or tagged with a limited-time label. Prices already reflect your discount — no
          coupon code needed.
        </p>
      </div>

      {loading && !products.length ? (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <ProductCardShimmer key={i} />
          ))}
        </div>
      ) : deals.length ? (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {deals.map((p) => (
            <ProductCard key={String(p._id)} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
          <p className="text-zinc-400">
            No active deals right now. Check back soon, or browse the full{" "}
            <Link href="/products" className="text-white underline">
              shop
            </Link>
            .
          </p>
          <Link href="/products" className="mt-6 inline-block">
            <Button>Shop all products</Button>
          </Link>
        </div>
      )}
    </Container>
  );
}
