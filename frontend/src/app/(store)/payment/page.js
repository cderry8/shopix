"use client";

import React, { Suspense, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StripeCheckoutBlock, stripePromise } from "@/components/store/checkout-payment";

function PaymentPageInner() {
  const searchParams = useSearchParams();
  const orderFromQuery = searchParams.get("order") || "";

  const paymentSession = useMemo(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem("shopix:payment-session");
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }, []);

  const orderNumber = paymentSession?.orderNumber || orderFromQuery;
  const clientSecret = paymentSession?.clientSecret || null;
  const canPay = Boolean(orderNumber && clientSecret && stripePromise);

  return (
    <Container className="py-12 sm:py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">Payment</div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Complete your payment</h1>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">
            Finish your card payment securely to finalize the order.
          </p>
        </div>
        <Link href="/checkout">
          <Button variant="secondary">Back to checkout</Button>
        </Link>
      </div>

      <Card className="mt-10 border-white/10 bg-white/3 p-6 shadow-xl shadow-black/20 backdrop-blur-sm">
        {!canPay ? (
          <div className="space-y-4">
            <div className="text-lg font-semibold">Payment session not found</div>
            <p className="text-sm text-zinc-400">
              Start from checkout to create a payment session, then return here automatically.
            </p>
            <Link href="/checkout">
              <Button>Go to checkout</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-zinc-400">
              Order <span className="font-mono text-zinc-200">{orderNumber}</span>
            </p>
            <StripeCheckoutBlock clientSecret={clientSecret} orderNumber={orderNumber} />
          </div>
        )}
      </Card>
    </Container>
  );
}

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <Container className="py-16">
          <div className="text-center text-zinc-400">Loading payment details…</div>
        </Container>
      }
    >
      <PaymentPageInner />
    </Suspense>
  );
}
