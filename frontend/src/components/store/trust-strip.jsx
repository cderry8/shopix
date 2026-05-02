import React from "react";
import { Container } from "@/components/layout/container";
import Link from "next/link";

const items = [
  { title: "Secure checkout", text: "Payments are processed safely. We never store your full card on our servers." },
  { title: "Tracked delivery", text: "Follow your package from our warehouse partners to your door." },
  { title: "Clear policies", text: "Shipping, returns, and privacy explained in plain language — with full legal pages when you need them." },
  { title: "Human support", text: "Questions? Reach out through our contact page and we’ll help sort it out." },
];

export function TrustStrip() {
  return (
    <section className="border-y border-white/10 bg-white/[0.03]">
      <Container className="py-10 sm:py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <div className="text-sm font-semibold text-white">{item.title}</div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-zinc-500">
          Shopix partners with suppliers to ship orders directly to you. Read our{" "}
          <Link href="/terms" className="text-zinc-300 underline hover:text-white">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-zinc-300 underline hover:text-white">
            Privacy Policy
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
