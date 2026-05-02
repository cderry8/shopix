"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ProductCard } from "@/components/store/product-card";
import { AddToCartButton } from "@/components/store/add-to-cart-button";
import { WishlistButton } from "@/components/store/wishlist-button";
import { ProductDetailTabs, ProductGallery } from "@/components/store/product-detail-client";
import { formatCurrency } from "@/data/products";
import { getListPrice, getSalePrice, hasPublicDiscount, savingsPercent } from "@/lib/pricing";
import { getCategoryLabel } from "@/lib/product-labels";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchProducts, fetchProductById } from "@/redux/slices/productslice";

function galleryUrls(product) {
  if (!product) return [];
  const main = product.mainImage ? [product.mainImage] : [];
  const rest = (product.images || []).map((i) => (typeof i === "string" ? i : i?.url)).filter(Boolean);
  const merged = [...main, ...rest.filter((u) => u !== main[0])];
  return merged.length ? merged : ["/file.svg"];
}

export default function ProductDetailsPage() {
  const params = useParams();
  const slug = params.slug;
  const dispatch = useAppDispatch();
  const { products: apiProducts, currentProduct, loading, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (!apiProducts.length) {
      dispatch(fetchProducts());
    }
  }, [dispatch, apiProducts.length]);

  useEffect(() => {
    if (slug) {
      dispatch(fetchProductById(slug));
    }
  }, [dispatch, slug]);

  if (loading && !currentProduct) {
    return (
      <Container className="py-12 sm:py-16">
        <div className="flex min-h-100 items-center justify-center">
          <div className="text-white">Loading product…</div>
        </div>
      </Container>
    );
  }

  if (error && !currentProduct) {
    return (
      <Container className="py-12 sm:py-16">
        <div className="flex min-h-100 flex-col items-center justify-center gap-4">
          <div className="text-red-400">{error}</div>
          <Link href="/products">
            <Button variant="secondary">Back to shop</Button>
          </Link>
        </div>
      </Container>
    );
  }

  if (!currentProduct) {
    return (
      <Container className="py-12 sm:py-16">
        <div className="flex min-h-100 flex-col items-center justify-center gap-4">
          <div className="text-zinc-400">Product not found</div>
          <Link href="/products">
            <Button variant="secondary">Back to shop</Button>
          </Link>
        </div>
      </Container>
    );
  }

  const p = currentProduct;
  const images = galleryUrls(p);
  const sellPrice = getSalePrice(p);
  const listPrice = getListPrice(p);
  const hasDiscount = hasPublicDiscount(p);
  const savePct = savingsPercent(p);

  const related = apiProducts
    .filter((x) => x.category === p.category && String(x._id) !== String(p._id))
    .slice(0, 3);

  return (
    <Container className="py-12 sm:py-16">
      <div className="text-sm text-zinc-400">
        <Link href="/products" className="hover:text-white">
          Products
        </Link>
        <span className="mx-2">/</span>
        <span className="text-zinc-200">{p.title}</span>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <ProductGallery images={images} title={p.title} />

        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {p.category ? (
              <Badge variant="category" className="!text-xs">
                Category · {getCategoryLabel(p.category)}
              </Badge>
            ) : null}
            {p.promoBadge ? (
              <Badge variant="warning" className="!text-xs">
                Promo · {p.promoBadge}
              </Badge>
            ) : null}
            {hasDiscount ? (
              <Badge variant="deal" className="!text-xs">
                Deal · −{savePct}%
              </Badge>
            ) : null}
            <Badge
              variant={p.stock > 0 || p.stockStatus === 1 || p.stockStatus === 2 ? "success" : "danger"}
              className="!text-xs"
            >
              {p.stock > 0 || p.stockStatus === 1 || p.stockStatus === 2 ? "Status · In stock" : "Status · Out of stock"}
            </Badge>
          </div>

          <div>
            <div className="text-sm text-zinc-400">{p.brand?.name && p.brand.name !== "N/A" ? p.brand.name : null}</div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{p.title}</h1>
          </div>

          <div className="flex items-baseline gap-3">
            <div className="text-2xl font-semibold">{formatCurrency(sellPrice)}</div>
            {listPrice != null ? (
              <div className="text-sm text-zinc-500 line-through">{formatCurrency(listPrice)}</div>
            ) : null}
          </div>

          <Separator />

          <div className="flex flex-col gap-3 sm:flex-row">
            <AddToCartButton product={p} className="w-full sm:w-auto" />
            <WishlistButton product={p} className="w-full sm:w-auto" />
            <AddToCartButton product={p} className="w-full sm:w-auto" variant="secondary" redirectTo="/checkout">
              Buy now
            </AddToCartButton>
          </div>

          {p.minimumOrderQuantity > 1 ? (
            <div className="rounded-3xl border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-amber-200">
              Minimum order quantity: {p.minimumOrderQuantity} units (supplier requirement).
            </div>
          ) : null}

          <ProductDetailTabs product={p} />
        </div>
      </div>

      <div className="mt-16">
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">Related</div>
            <div className="mt-2 text-2xl font-semibold tracking-tight">More in this collection</div>
          </div>
          <Link href="/products">
            <Button variant="secondary">Browse all</Button>
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {related.map((item) => (
            <ProductCard key={String(item._id)} product={item} />
          ))}
        </div>
      </div>
    </Container>
  );
}
