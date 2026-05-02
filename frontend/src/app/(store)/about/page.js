import React from "react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About — Shopix",
  description: "Brand story, mission, and product philosophy.",
};

function SectionHeading({ eyebrow, title, desc }) {
  return (
    <div className="space-y-2">
      <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">{eyebrow}</div>
      <div className="text-3xl sm:text-4xl font-semibold tracking-tight">{title}</div>
      {desc ? <div className="text-sm text-zinc-400 max-w-2xl">{desc}</div> : null}
    </div>
  );
}

export default function AboutPage() {
  return (
    <div>
      <section>
        <Container className="py-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <SectionHeading
                eyebrow="About"
                title="A premium store built like a tech brand"
                desc="Shopix is a curated store for tech and fitness gear with honest listings, secure checkout, and tracking you can trust."
              />
              <div className="text-sm text-zinc-300 leading-relaxed">
                We believe ecommerce should feel like a product experience, not a loud marketplace. That
                means refined UI, clear policies, honest product pages, and a catalog that fits one design
                system.
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/products">
                  <Button size="lg">Shop the catalog</Button>
                </Link>
                <Link href="/faq">
                  <Button size="lg" variant="secondary">
                    Read FAQ
                  </Button>
                </Link>
              </div>
            </div>

            <Card className="p-8 sm:p-10">
              <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">Brand principles</div>
              <div className="mt-6 grid gap-4">
                {[
                  {
                    t: "Performance-first",
                    d: "Every product earns a place by being useful, durable, and easy to integrate into your routine.",
                  },
                  {
                    t: "Minimal aesthetics",
                    d: "Quiet palettes, clean materials, and a premium look—no noisy visuals or cheap branding.",
                  },
                  {
                    t: "Trust by design",
                    d: "Transparent policies, consistent quality control, and support that’s built to ship.",
                  },
                ].map((x) => (
                  <div key={x.t} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="font-semibold">{x.t}</div>
                    <div className="mt-2 text-sm text-zinc-400">{x.d}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <div className="grid gap-5 md:grid-cols-3">
            <Card className="p-6">
              <div className="text-sm font-semibold">Brand story</div>
              <div className="mt-2 text-sm text-zinc-400">
                Shopix started from wanting a calmer way to shop online — fewer gimmicks, clearer policies,
                and products that earn a spot in your desk or gym bag.
              </div>
            </Card>
            <Card className="p-6">
              <div className="text-sm font-semibold">Mission</div>
              <div className="mt-2 text-sm text-zinc-400">
                Build a premium shopping experience that’s fast, calm, and conversion-focused—while
                curating products that support performance and recovery.
              </div>
            </Card>
            <Card className="p-6">
              <div className="text-sm font-semibold">Product philosophy</div>
              <div className="mt-2 text-sm text-zinc-400">
                Less noise, more intent. We focus on real use-cases, materials, and cohesive design.
                Features must be practical—not just marketing.
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <Card className="p-8 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div className="space-y-3">
                <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">Commitment</div>
                <div className="text-2xl sm:text-3xl font-semibold tracking-tight">Customer commitment</div>
                <div className="text-sm text-zinc-400">
                  Clear order tracking, responsive support, and policies that don’t hide behind fine print.
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="text-sm font-semibold">Fast support</div>
                  <div className="mt-2 text-sm text-zinc-400">Support email + order tracking that’s easy to use.</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="text-sm font-semibold">Returns</div>
                  <div className="mt-2 text-sm text-zinc-400">30-day returns for unused items in original condition.</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="text-sm font-semibold">Quality checks</div>
                  <div className="mt-2 text-sm text-zinc-400">We aim for consistent materials and finish standards.</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="text-sm font-semibold">Transparency</div>
                  <div className="mt-2 text-sm text-zinc-400">No hidden shipping surprises. Real-time order updates included.</div>
                </div>
              </div>
            </div>
          </Card>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                Contact
              </Button>
            </Link>
            <Link href="/products">
              <Button size="lg">Shop now</Button>
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
