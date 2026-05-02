"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { IconHeart } from "@/components/icons/icons";
import { useWishlist } from "@/components/store/wishlist-context";

export function WishlistButton({ product, className, size = "md" }) {
  const wishlist = useWishlist();
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const productId = product._id || product.id;

  // Check wishlist status on mount
  useEffect(() => {
    if (productId && wishlist.isAuthenticated) {
      setIsInWishlist(wishlist.has(productId));
      
      // Also check with server to ensure accuracy
      wishlist.checkStatus(productId);
    }
  }, [productId, wishlist.isAuthenticated, wishlist]);

  // Update local state when wishlist changes
  useEffect(() => {
    if (productId) {
      setIsInWishlist(wishlist.has(productId));
    }
  }, [productId, wishlist.statusChecks]);

  const handleToggle = async () => {
    if (isLoading || !productId) return;
    
    if (!wishlist.isAuthenticated) {
      // Could show a login modal or redirect to login
      console.log('Please login to use wishlist');
      return;
    }
    
    setIsLoading(true);
    try {
      await wishlist.toggle(product);
      setIsInWishlist(!isInWishlist);
    } catch (error) {
      console.error('Failed to toggle wishlist:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
      onClick={handleToggle}
      disabled={isLoading}
      className={cn(
        "inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
        size === "sm" ? "h-8 w-8" : "h-11 w-11",
        isInWishlist && "border-white/20 bg-white/10",
        className,
      )}
    >
      <IconHeart
        filled={isInWishlist}
        className={cn(
          "h-5 w-5 transition-colors", 
          isInWishlist ? "text-white" : "text-zinc-300",
          isLoading && "animate-pulse"
        )}
      />
    </button>
  );
}
