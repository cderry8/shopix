"use client";

import React, { useState } from "react";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { Button } from "@/components/ui/button";

const pk = typeof process !== "undefined" ? process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY : "";
export const stripePromise = pk ? loadStripe(pk) : null;

function InnerPay({ orderNumber }) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setBusy(true);
    setError("");
    const { error: err } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/order-confirmation?order=${encodeURIComponent(orderNumber)}`,
      },
    });
    setBusy(false);
    if (err) {
      setError(err.message || "Payment failed");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <PaymentElement />
      {error ? <div className="text-sm text-red-400">{error}</div> : null}
      <Button type="submit" className="w-full" size="lg" disabled={!stripe || busy}>
        {busy ? "Processing…" : "Pay securely"}
      </Button>
    </form>
  );
}

export function StripeCheckoutBlock({ clientSecret, orderNumber }) {
  if (!stripePromise || !clientSecret) return null;

  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <InnerPay orderNumber={orderNumber} />
    </Elements>
  );
}
