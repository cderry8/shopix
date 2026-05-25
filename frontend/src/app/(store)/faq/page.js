import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "FAQ — Shopix",
};

export default function FaqPage() {
  const faqs = [
    {
      q: "What are the shipping times?",
      a: "Most orders dispatch within 2–5 business days. Delivery time depends on your destination.",
    },
    {
      q: "What is your refund policy?",
      a: "You can return unused items in original packaging within 30 days. Contact support to start a return.",
    },
    {
      q: "How do I track my order?",
      a: "Use the Order Tracking page with your order number and email.",
    },
    {
      q: "Can I pay online right now?",
      a: "Online card payments are still being set up. Checkout can record your order details, but no card details are collected and no payment is taken yet.",
    },
  ];

  return (
    <Container className="py-12 sm:py-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">FAQ</div>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Answers, clearly</h1>
          <p className="mt-2 text-sm text-zinc-400 max-w-2xl">
            Shipping, returns, tracking, and payment setup kept transparent.
          </p>
        </div>
        <Link href="/contact">
          <Button variant="secondary">Contact support</Button>
        </Link>
      </div>

      <div className="mt-10 grid gap-4">
        {faqs.map((f) => (
          <Card key={f.q} className="p-6">
            <div className="font-semibold">{f.q}</div>
            <div className="mt-2 text-sm text-zinc-400">{f.a}</div>
          </Card>
        ))}
      </div>

      <div className="mt-10">
        <Link href="/order-tracking">
          <Button>Track an order</Button>
        </Link>
      </div>
    </Container>
  );
}
