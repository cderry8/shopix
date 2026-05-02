"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchProducts } from "@/redux/slices/productslice";
import { ProductCard } from "@/components/store/product-card";

export function HomeFeaturedGrid({ count = 3 }) {
  const dispatch = useAppDispatch();
  const { products, loading } = useAppSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const list = (products || []).slice(0, count);

  if (loading && !list.length) {
    return (
      <div className="mt-6 grid gap-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="h-20 animate-pulse rounded-2xl bg-zinc-800" />
        ))}
      </div>
    );
  }

  if (!list.length) {
    return (
      <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 px-4 py-6 text-sm text-zinc-400">
        Products are being updated right now. Please check back shortly.
      </div>
    );
  }

  return (
    <div className="mt-6 grid gap-4">
      {list.map((p) => (
        <Link
          key={String(p._id)}
          href={`/products/${p.tvcItemNo || p._id}`}
          className="group rounded-2xl border border-white/10 bg-black/30 px-4 py-4 transition hover:bg-white/5"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm text-zinc-400">{p.category || "Product"}</div>
              <div className="mt-1 font-semibold tracking-tight">{p.title}</div>
            </div>
            <div className="text-sm text-zinc-300 transition group-hover:text-white">View</div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function HomeFeaturedCards({ count = 3, sort = "popular" }) {
  const dispatch = useAppDispatch();
  const { products, loading } = useAppSelector((s) => s.products);

  useEffect(() => {
    if (!products.length) dispatch(fetchProducts());
  }, [dispatch, products.length]);

  let list = [...(products || [])];
  if (sort === "popular") {
    list.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
  } else if (sort === "newest") {
    list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  list = list.slice(0, count);

  if (loading && !list.length) {
    return (
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="aspect-3/4 animate-pulse rounded-3xl bg-zinc-800" />
        ))}
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((p) => (
        <ProductCard key={String(p._id)} product={p} />
      ))}
    </div>
  );
}
