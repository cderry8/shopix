"use client";

import React, { useState } from "react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/data/products";
import { getApiBase } from "@/lib/api";

const statusLabels = {
  unfulfilled: "We’re getting your order ready",
  processing: "Your order is being prepared to ship",
  shipped: "On the way",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setOrder(null);
    setLoading(true);
    try {
      const res = await fetch(`${getApiBase()}/orders/track`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderNumber: orderNumber.trim(),
          email: email.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "We couldn’t find an order with those details.");
      }
      setOrder(data.data);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const friendlyStatus = order ? statusLabels[order.fulfillmentStatus] || order.fulfillmentStatus : "";

  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto max-w-xl">
        <h1 className="text-3xl font-semibold tracking-tight">Where is my order?</h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Enter the order number from your confirmation email and the same email address you used at checkout. If your
          package already has a carrier tracking number, you’ll see it here. We also check our shipping partner when
          possible for the latest updates.
        </p>

        <Card className="mt-8 p-6">
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <div className="text-sm font-medium text-zinc-200">Order number</div>
              <Input
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="Example: SX-ABC123"
                className="font-mono text-sm"
                required
              />
            </div>
            <div className="space-y-2">
              <div className="text-sm font-medium text-zinc-200">Email</div>
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>
            {error ? <div className="text-sm text-red-400">{error}</div> : null}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Looking up your order…" : "View order status"}
            </Button>
          </form>
        </Card>

        {order ? (
          <Card className="mt-6 space-y-5 p-6">
            <div>
              <div className="text-xs text-zinc-500">Order</div>
              <div className="font-mono text-lg text-white">{order.orderNumber}</div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-sm font-medium text-white">{friendlyStatus}</div>
              <div className="mt-1 text-xs text-zinc-500">Payment: {order.paymentStatus === "paid" ? "Received" : order.paymentStatus}</div>
            </div>

            {order.trackingNumber || (order.trackingNumbers && order.trackingNumbers.length) ? (
              <div>
                <div className="text-sm font-medium text-zinc-200">Tracking numbers</div>
                <ul className="mt-2 space-y-2">
                  {(order.trackingNumbers?.length ? order.trackingNumbers : [order.trackingNumber]).filter(Boolean).map((t) => (
                    <li key={t} className="font-mono text-sm text-emerald-300">
                      {t}
                    </li>
                  ))}
                </ul>
                {order.trackingCarrier ? (
                  <p className="mt-2 text-xs text-zinc-500">Carrier / method: {order.trackingCarrier}</p>
                ) : null}
                <p className="mt-3 text-xs text-zinc-500">
                  Copy the number above into your carrier’s website or app for live map tracking when available.
                </p>
              </div>
            ) : (
              <p className="text-sm text-zinc-400">
                A tracking number hasn’t been added yet. Check back in a day or two — you’ll receive an email when your
                package ships when email notifications are enabled.
              </p>
            )}

            <div className="border-t border-white/10 pt-4 text-sm text-zinc-400">
              Order total {formatCurrency(order.total)} · Placed {new Date(order.createdAt).toLocaleString()}
            </div>
            <ul className="space-y-2 text-sm text-zinc-300">
              {(order.lineItems || []).map((li, i) => (
                <li key={i}>
                  {li.title} × {li.quantity} — {formatCurrency(li.unitPrice * li.quantity)}
                </li>
              ))}
            </ul>
          </Card>
        ) : null}

        <div className="mt-8 text-center text-sm text-zinc-500">
          <Link href="/products" className="text-zinc-300 hover:text-white">
            Continue shopping
          </Link>
        </div>
      </div>
    </Container>
  );
}
