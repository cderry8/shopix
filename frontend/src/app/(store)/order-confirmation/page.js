"use client";

import React, { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/store/cart-context";

function OrderConfirmationInner() {
  const searchParams = useSearchParams();
  const order = searchParams.get("order") || "";
  const cart = useCart();

  useEffect(() => {
    if (order) cart.clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- clear once when order param exists
  }, [order]);

  return (
    <Container className="py-16 sm:py-20">
      <Card className="mx-auto max-w-lg overflow-hidden border-white/10 bg-white/[0.04] p-0 text-center shadow-2xl shadow-violet-900/20 backdrop-blur-md">
        <div
          className="px-8 py-10 sm:px-10"
          style={{
            background: "linear-gradient(135deg, rgba(124,58,237,0.35) 0%, rgba(6,182,212,0.2) 50%, transparent 100%)",
          }}
        >
          <div className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-300">Shopix</div>
          <div className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Thank you — you’re all set</div>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            We’ve received your order. Check your inbox for a confirmation email with your{" "}
            <strong className="text-zinc-200">purchase code</strong> and full receipt.
          </p>
          {order ? (
            <div className="mt-8 rounded-2xl border border-white/15 bg-black/40 px-5 py-4">
              <div className="text-[11px] uppercase tracking-wider text-zinc-500">Purchase code</div>
              <div className="mt-1 font-mono text-xl font-semibold tracking-tight text-white sm:text-2xl">{order}</div>
              <p className="mt-3 text-xs text-zinc-500">
                Use this code with the same email you entered at checkout on our track order page.
              </p>
            </div>
          ) : null}
        </div>
        <div className="border-t border-white/10 px-8 py-8 sm:px-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/track">
              <Button className="w-full sm:w-auto">Track order</Button>
            </Link>
            <Link href="/products">
              <Button className="w-full sm:w-auto" variant="secondary">
                Continue shopping
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </Container>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense
      fallback={
        <Container className="py-16">
          <div className="text-center text-zinc-400">Loading…</div>
        </Container>
      }
    >
      <OrderConfirmationInner />
    </Suspense>
  );
}
