"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Shimmer } from "@/components/ui/shimmer";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/data/products";
import { getListPrice, getSalePrice, hasPublicDiscount, savingsPercent } from "@/lib/pricing";
import { getCategoryLabel } from "@/lib/product-labels";
import { WishlistButton } from "@/components/store/wishlist-button";
import { AddToCartButton } from "@/components/store/add-to-cart-button";

function TagBlock({ label, children, className }) {
  return (
    <div
      className={cn(
        "rounded-lg border border-white/12 bg-zinc-950/90 px-2 py-1 shadow-sm backdrop-blur-md",
        className,
      )}
    >
      {label ? (
        <div className="text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{label}</div>
      ) : null}
      <div className="text-[11px] font-medium leading-snug text-zinc-100">{children}</div>
    </div>
  );
}

export function ProductCard({ product }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const image =
    product.mainImage ||
    product.images?.[0]?.url ||
    product.variants?.[0]?.image;

  const sale = getSalePrice(product);
  const list = getListPrice(product);
  const hasDiscount = hasPublicDiscount(product);
  const discountPercent = savingsPercent(product);

  const inStock =
    product.stock > 0 || product.stockStatus === 1 || product.stockStatus === 2;
  const lowStock = inStock && typeof product.stock === "number" && product.stock > 0 && product.stock <= 5;

  const defaultVariant = product.variants?.find((v) => v.isDefault) || product.variants?.[0];
  const variantColor = defaultVariant?.attributes?.Color;

  const categoryLabel = getCategoryLabel(product.category);

  return (
    <Card className="group overflow-hidden border-white/10 bg-white/[0.02] transition hover:border-white/15 hover:bg-white/[0.04]">
      <div className="relative aspect-3/4 overflow-hidden">
        {!imageLoaded && <Shimmer className="absolute inset-0 h-full w-full" />}

        <Image
          alt={product.title}
          src={image || "/file.svg"}
          fill
          className={cn(
            "object-fill transition-transform duration-500 group-hover:scale-[1.03]",
            !imageLoaded && "opacity-0",
          )}
          onLoad={() => setImageLoaded(true)}
        />

        <div className="absolute right-3 top-3 z-10">
          <div className="rounded-xl border border-white/15 bg-black/55 p-0.5 shadow-lg backdrop-blur-md">
            <WishlistButton product={product} size="sm" />
          </div>
        </div>

        {/* Clear tag zones: type / deals / availability */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1.5 bg-linear-to-t from-black/90 via-black/65 to-transparent px-3 pb-3 pt-14">
          <div className="flex flex-wrap items-end gap-1.5">
            {categoryLabel ? (
              <TagBlock label="Category">{categoryLabel}</TagBlock>
            ) : null}
            {variantColor ? (
              <TagBlock label="Option">{variantColor}</TagBlock>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {hasDiscount ? (
              <span className="pointer-events-auto inline-flex items-center rounded-lg border border-emerald-400/30 bg-emerald-500/25 px-2 py-1 text-[11px] font-semibold text-emerald-100">
                Deal · −{discountPercent}%
              </span>
            ) : null}
            {product.promoBadge ? (
              <span className="pointer-events-auto inline-flex max-w-[11rem] items-center rounded-lg border border-amber-400/30 bg-amber-500/20 px-2 py-1 text-[11px] font-semibold leading-snug text-amber-100">
                Promo · {product.promoBadge}
              </span>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {!inStock ? (
              <Badge variant="danger" className="!rounded-lg !text-[11px]">
                Status · Out of stock
              </Badge>
            ) : lowStock ? (
              <Badge variant="warning" className="!rounded-lg !text-[11px]">
                Stock · Only {product.stock} left
              </Badge>
            ) : (
              <Badge variant="success" className="!rounded-lg !text-[11px]">
                Status · In stock
              </Badge>
            )}
            {product.rating ? (
              <Badge variant="rating" className="!rounded-lg !text-[11px]">
                Rating · {Number(product.rating).toFixed(1)} ★
              </Badge>
            ) : null}
          </div>
        </div>
      </div>

      <div className="p-5">
        <Link href={`/products/${product.tvcItemNo || product._id}`} className="block cursor-pointer">
          <div className="text-xs text-zinc-500">
            {[categoryLabel, variantColor].filter(Boolean).join(" · ") || " "}
          </div>
          <div className="mt-1 line-clamp-2 text-base font-semibold tracking-tight">{product.title}</div>
        </Link>

        <div className="mt-3 space-y-2">
          <div className="flex items-baseline gap-2">
            <div className="text-lg font-semibold">{formatCurrency(sale)}</div>
            {hasDiscount && list != null ? (
              <div className="text-sm text-zinc-500 line-through">{formatCurrency(list)}</div>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
            <span className={inStock ? "text-emerald-200/90" : "text-red-200/90"}>
              {inStock ? "Ships when available" : "Unavailable"}
            </span>
            {product.leadTime && inStock ? <span className="text-zinc-500">{product.leadTime}</span> : null}
          </div>

          {product.reviews > 0 ? (
            <div className="text-xs text-zinc-500">{product.reviews} reviews</div>
          ) : null}

          {product.minimumOrderQuantity > 1 ? (
            <div className="text-xs font-medium text-amber-200/90">
              Minimum order · {product.minimumOrderQuantity} pcs
            </div>
          ) : null}

          {product.priceTiers && product.priceTiers.length > 1 ? (
            <div className="text-xs font-medium text-violet-200/90">Volume pricing · see product page</div>
          ) : null}

          <div className="mt-3 grid grid-cols-2 gap-2">
            <AddToCartButton product={product} className="w-full" />
            <AddToCartButton product={product} className="w-full" variant="secondary" redirectTo="/checkout">
              Buy now
            </AddToCartButton>
          </div>
        </div>
      </div>
    </Card>
  );
}
