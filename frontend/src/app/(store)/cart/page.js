"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/components/store/cart-context";
import { formatCurrency } from "@/data/products";

export default function CartPage() {
  const cart = useCart();

  const shippingEstimate = cart.subtotal > 200 ? 0 : cart.subtotal > 0 ? 12 : 0;
  const total = cart.subtotal + shippingEstimate;

  return (
    <Container className="py-12 sm:py-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">Cart</div>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Your cart</h1>
          <p className="mt-2 text-sm text-zinc-400">Review items and proceed to checkout.</p>
        </div>
        <Link href="/products">
          <Button variant="secondary">Continue shopping</Button>
        </Link>
      </div>

      {cart.lines.length === 0 ? (
        <Card className="mt-10 p-8">
          <div className="text-lg font-semibold">Your cart is empty</div>
          <div className="mt-2 text-sm text-zinc-400">
            Add products to your cart to begin checkout.
          </div>
          <div className="mt-6">
            <Link href="/products">
              <Button>Browse products</Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-4">
            {cart.lines.map((line) => (
              <Card key={line.id} className="p-5">
                <div className="flex gap-4">
                  <div className="relative h-20 w-24 shrink-0 rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
                    <Image alt={line.title} src={line.image || "/file.svg"} fill className="object-contain p-3" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link href={`/products/${line.slug}`} className="font-semibold tracking-tight hover:underline">
                          {line.title}
                        </Link>
                        <div className="mt-1 text-sm text-zinc-400">{formatCurrency(line.price)}</div>
                      </div>
                      <button
                        type="button"
                        className="text-sm text-zinc-400 hover:text-white"
                        onClick={() => cart.remove(line.id)}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <div className="text-xs text-zinc-400">Qty</div>
                        <Input
                          className="w-20"
                          inputMode="numeric"
                          value={line.quantity}
                          min={1}
                          onBlur={(e) => {
                            const qty = Math.max(1, Number(e.target.value || 1));
                            cart.setQty(line.id, qty);
                          }}
                          onChange={(e) => {
                            const qty = Math.max(1, Number(e.target.value || 1));
                            cart.setQty(line.id, qty);
                          }}
                        />
                      </div>
                      <div className="text-sm text-zinc-300">
                        {formatCurrency(line.price * line.quantity)}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-6 h-fit sticky top-24">
            <div className="text-lg font-semibold">Order summary</div>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <div className="text-zinc-400">Subtotal</div>
                <div>{formatCurrency(cart.subtotal)}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-zinc-400">Shipping estimate</div>
                <div>{shippingEstimate === 0 ? "Free" : formatCurrency(shippingEstimate)}</div>
              </div>
              <Separator />
              <div className="flex items-center justify-between text-base font-semibold">
                <div>Total</div>
                <div>{formatCurrency(total)}</div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <Link href="/checkout">
                <Button className="w-full" size="lg">
                  Checkout
                </Button>
              </Link>
              <Button className="w-full" variant="secondary" onClick={() => cart.clear()}>
                Clear cart
              </Button>
            </div>

          </Card>
        </div>
      )}
    </Container>
  );
}
