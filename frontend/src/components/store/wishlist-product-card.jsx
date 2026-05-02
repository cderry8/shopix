"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shimmer } from "@/components/ui/shimmer";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/data/products";
import { useWishlist } from "@/components/store/wishlist-context";
import { useCart } from "@/components/store/cart-context";

export function WishlistProductCard({ item }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const wishlist = useWishlist();
  const cart = useCart();
  
  const product = item.full || item;
  const image = item.image || product.mainImage || product.images?.[0]?.url || product.variants?.[0]?.image;

  // Stock status
  const inStock =
    (product.stock || 0) > 0 || product.stockStatus === 1 || product.stockStatus === 2;

  const handleMoveToCart = () => {
    if (inStock) {
      cart.add(product, 1);
      wishlist.remove(item.id);
    }
  };

  const handleRemove = () => {
    wishlist.remove(item.id);
  };

  return (
    <Card className="overflow-hidden group">
      <div className="relative aspect-3/4 overflow-hidden shadow-inner">
        {/* Image shimmer placeholder */}
        {!imageLoaded && (
          <Shimmer className="absolute inset-0 w-full h-full" />
        )}
        
        {image ? (
          <Image
            alt={product.title}
            src={image}
            fill
            className={cn(
              "object-fill transition-transform duration-500 group-hover:scale-[1.03]",
              !imageLoaded && "opacity-0"
            )}
            onLoad={() => setImageLoaded(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-500">
            No image available
          </div>
        )}

        <div className="absolute left-3 top-3 z-10">
          <Badge variant={inStock ? "success" : "danger"} className="!rounded-lg !text-[11px] shadow-md backdrop-blur-sm">
            {inStock ? "Status · In stock" : "Status · Out of stock"}
          </Badge>
        </div>
      </div>

      <div className="p-5">
        {/* Product name */}
        <Link href={`/products/${item.slug || product._id}`} className="block cursor-pointer">
          <div className="text-base font-semibold tracking-tight line-clamp-2">
            {product.title}
          </div>
        </Link>

        {/* Price (optional - you can remove if not needed) */}
        <div className="mt-3">
          <div className="text-lg font-semibold">
            {formatCurrency(product.discountedPrice || product.price)}
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-4 space-y-3">
          <Button
            className="w-full"
            disabled={!inStock}
            onClick={handleMoveToCart}
          >
            Move to cart
          </Button>
          <Button
            className="w-full"
            variant="secondary"
            onClick={handleRemove}
          >
            Remove
          </Button>
        </div>
      </div>
    </Card>
  );
}
