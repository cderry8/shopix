"use client";
import React, { useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import { Container } from "@/components/layout/container";
import { ProductCard } from "@/components/store/product-card";
import { ProductCardShimmer } from "@/components/ui/shimmer";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchProducts } from "@/redux/slices/productslice";

function toNumber(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function ProductsPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const sort = searchParams.get("sort") || "popular";

  // ✅ FIX: don't force default min/max
  const minParam = searchParams.get("min");
  const maxParam = searchParams.get("max");

  const min = minParam !== null ? toNumber(minParam, 0) : null;
  const max = maxParam !== null ? toNumber(maxParam, 1000000) : null;

  const page = Math.max(1, toNumber(searchParams.get("page"), 1));
  const perPage = 9;

  const dispatch = useAppDispatch();

  const { products: apiProducts, loading, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // ✅ FIX: apply filters only if they exist
  const filtered = (apiProducts || []).filter((p) => {
    const price = p.discountedPrice ?? p.price;

    if (min !== null && price < min) return false;
    if (max !== null && price > max) return false;

    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    const priceA = a.discountedPrice ?? a.price;
    const priceB = b.discountedPrice ?? b.price;

    if (sort === "newest") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }

    if (sort === "price-asc") return priceA - priceB;
    if (sort === "price-desc") return priceB - priceA;

    return (b.reviews || 0) - (a.reviews || 0);
  });

  const total = sorted.length;
  const pageCount = Math.max(1, Math.ceil(total / perPage));
  const safePage = Math.min(page, pageCount);
  const start = (safePage - 1) * perPage;
  const items = sorted.slice(start, start + perPage);

  const buildHref = (patch) => {
    const next = {
      sort,
      min: minParam ?? "",
      max: maxParam ?? "",
      page: String(safePage),
      ...patch,
    };

    const qp = new URLSearchParams();

    Object.entries(next).forEach(([k, v]) => {
      if (!v) return;
      if (k === "min" && minParam === null) return; // ✅ FIX
      if (k === "max" && maxParam === null) return; // ✅ FIX
      if (k === "page" && v === "1") return;
      qp.set(k, v);
    });

    const qs = qp.toString();
    return `/products${qs ? `?${qs}` : ""}`;
  };

  if (loading && !apiProducts.length) {
    return (
      <Container className="py-12 sm:py-16">
        <div className="flex flex-col gap-3">
          <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">Products</div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Shop the collection</h1>
          <p className="max-w-2xl text-sm text-zinc-400">
            Loading our catalog — thanks for your patience.
          </p>
        </div>

        <Card className="mt-8 p-5">
          <div className="grid gap-4 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-10 animate-pulse rounded-xl bg-zinc-800" />
            ))}
          </div>
        </Card>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, index) => (
            <ProductCardShimmer key={index} />
          ))}
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-16 text-center text-red-500">
        {error}
      </Container>
    );
  }


  return (
    <Container className="py-12 sm:py-16">
      <div className="flex flex-col gap-3">
        <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">Products</div>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Shop the collection</h1>
        <p className="max-w-2xl text-sm text-zinc-400">
          Filter by price, sort by what’s new or popular, and open any item for full details. Look for sale badges on
          discounted products, or visit{" "}
          <Link href="/deals" className="text-zinc-200 underline hover:text-white">
            Deals
          </Link>{" "}
          for current offers.
        </p>
      </div>

      <Card className="mt-8 border-white/10 bg-white/3 p-6 shadow-lg shadow-black/10 backdrop-blur-sm">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-white">Refine results</div>
            <p className="text-xs text-zinc-500">Sort and set a USD price range. Updates apply when you change a field.</p>
          </div>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <div className="space-y-2">
            <label htmlFor="products-sort" className="block text-xs font-medium text-zinc-300">
              Sort by
            </label>
            <Select
              id="products-sort"
              defaultValue={sort}
              aria-label="Sort products"
              onChange={(e) => {
                router.push(
                  buildHref({
                  sort: e.target.value,
                  page: "1",
                  }),
                );
              }}
            >
              <option value="popular">Most popular first</option>
              <option value="newest">Newest first</option>
              <option value="price-asc">Price: lowest first</option>
              <option value="price-desc">Price: highest first</option>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="products-min-price" className="block text-xs font-medium text-zinc-300">
              Minimum price <span className="text-zinc-500">(USD)</span>
            </label>
            <Input
              id="products-min-price"
              className="h-12 border-white/15 bg-zinc-950/80 focus:border-violet-400/50 focus:ring-violet-500/25"
              defaultValue={min || ""}
              placeholder="e.g. 0"
              inputMode="decimal"
              onBlur={(e) => {
                const nextMin = e.target.value ? String(toNumber(e.target.value, 0)) : "0";
                router.push(
                  buildHref({
                    min: nextMin,
                    page: "1",
                  }),
                );
              }}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="products-max-price" className="block text-xs font-medium text-zinc-300">
              Maximum price <span className="text-zinc-500">(USD)</span>
            </label>
            <Input
              id="products-max-price"
              className="h-12 border-white/15 bg-zinc-950/80 focus:border-violet-400/50 focus:ring-violet-500/25"
              defaultValue={max === 1000000 ? "" : String(max)}
              placeholder="No limit"
              inputMode="decimal"
              onBlur={(e) => {
                const nextMax = e.target.value ? String(toNumber(e.target.value, 1000000)) : "1000000";
                router.push(
                  buildHref({
                    max: nextMax,
                    page: "1",
                  }),
                );
              }}
            />
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-zinc-400">
            <span className="font-medium text-zinc-200">{total}</span> products match
          </div>

          <Link
            href={buildHref({
              min: "0",
              max: "1000000",
              sort: "popular",
              page: "1",
            })}
          >
            <Button variant="secondary">Reset</Button>
          </Link>
        </div>
      </Card>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {loading && !items.length ? (
          Array.from({ length: perPage }).map((_, index) => <ProductCardShimmer key={index} />)
        ) : items.length > 0 ? (
          items.map((p) => <ProductCard key={String(p._id)} product={p} />)
        ) : (
          <div className="col-span-full text-center text-zinc-400">No products found.</div>
        )}
      </div>

      <div className="mt-10 flex items-center justify-center gap-3">
        <Link
          href={buildHref({
            page: String(Math.max(1, safePage - 1)),
          })}
          aria-disabled={safePage === 1}
          className={safePage === 1 ? "pointer-events-none opacity-50" : ""}
        >
          <Button variant="secondary">Prev</Button>
        </Link>

        <div className="text-sm text-zinc-400">
          Page {safePage} / {pageCount}
        </div>

        <Link
          href={buildHref({
            page: String(Math.min(pageCount, safePage + 1)),
          })}
          aria-disabled={safePage === pageCount}
          className={safePage === pageCount ? "pointer-events-none opacity-50" : ""}
        >
          <Button variant="secondary">Next</Button>
        </Link>
      </div>
    </Container>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <Container className="py-12 sm:py-16">
          <div className="flex flex-col gap-3">
            <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">Products</div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Shop the collection</h1>
            <p className="max-w-2xl text-sm text-zinc-400">Loading our catalog...</p>
          </div>
          <Card className="mt-8 p-5">
            <div className="grid gap-4 md:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-10 animate-pulse rounded-xl bg-zinc-800" />
              ))}
            </div>
          </Card>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 9 }).map((_, index) => (
              <ProductCardShimmer key={index} />
            ))}
          </div>
        </Container>
      }
    >
      <ProductsPageInner />
    </Suspense>
  );
}
