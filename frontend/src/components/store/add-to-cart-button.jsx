"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/store/cart-context";

function isInStock(product) {
  if (product.stock === 0) return false;
  const s = product.stockStatus;
  if (s === 4) return false;
  if (typeof product.stock === "number" && product.stock > 0) return true;
  return s === 1 || s === 2 || s === 3 || s === 6 || s == null;
}

export function AddToCartButton({ product, quantity = 1, className, children, redirectTo, variant }) {
  const cart = useCart();
  const router = useRouter();
  const ok = isInStock(product);

  const handleClick = () => {
    cart.add(product, quantity);
    if (redirectTo) {
      router.push(redirectTo);
    }
  };

  return (
    <Button
      className={className}
      variant={variant}
      onClick={handleClick}
      disabled={!ok}
    >
      {children || (!ok ? "Out of stock" : "Add to cart")}
    </Button>
  );
}
