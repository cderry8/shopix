import React from "react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { HeroCanvas } from "@/components/visuals/hero-canvas";
import { MotionReveal } from "@/components/visuals/motion-reveal";
import { HomeFeaturedGrid, HomeFeaturedCards } from "@/components/store/home-featured";
import { TrustStrip } from "@/components/store/trust-strip";

function SectionHeading({ eyebrow, title, desc }) {
  return (
    <div className="flex flex-col gap-2">
      {eyebrow ? (
        <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">
          {eyebrow}
        </div>
      ) : null}
      <div className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</div>
      {desc ? <div className="text-sm text-zinc-400 max-w-2xl">{desc}</div> : null}
    </div>
  );
}

export default function StoreHomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <HeroCanvas />
        <Container className="py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <MotionReveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  <span className="h-2 w-2 rounded-full bg-violet-400" />
                  <span className="text-xs text-zinc-300">Tech &amp; fitness picks, shipped to your door</span>
                </div>
              </MotionReveal>

              <MotionReveal delay={0.08}>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]">
                  Find gear you’ll actually use.
                  <span className="block text-zinc-300">Fair prices. Clear shipping. Easy tracking.</span>
                </h1>
              </MotionReveal>

              <MotionReveal delay={0.14}>
                <p className="text-base sm:text-lg text-zinc-300 max-w-xl leading-relaxed">
                  Browse chargers, smart fitness accessories, and recovery tools we stand behind. See what’s on sale on
                  our Deals page, check out securely, and track your order anytime.
                </p>
              </MotionReveal>

              <MotionReveal delay={0.2}>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                  <Link href="/products">
                    <Button size="lg">Shop now</Button>
                  </Link>
                  <Link href="/deals">
                    <Button size="lg" variant="secondary">
                      View deals
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button size="lg" variant="secondary">
                      Login
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button size="lg" variant="secondary">
                      Sign up
                    </Button>
                  </Link>
                </div>
              </MotionReveal>

              <MotionReveal delay={0.26}>
                <div className="grid grid-cols-3 gap-3 max-w-md">
                  <Card className="p-4">
                    <div className="text-xl font-semibold">2–5d</div>
                    <div className="text-xs text-zinc-400">Dispatch window</div>
                  </Card>
                  <Card className="p-4">
                    <div className="text-xl font-semibold">30d</div>
                    <div className="text-xs text-zinc-400">Easy returns</div>
                  </Card>
                  <Card className="p-4">
                    <div className="text-xl font-semibold">24/7</div>
                    <div className="text-xs text-zinc-400">Support</div>
                  </Card>
                </div>
              </MotionReveal>
            </div>

            <MotionReveal delay={0.1}>
              <div className="relative">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold">Popular right now</div>
                    <Link href="/products" className="text-sm text-zinc-400 hover:text-white">
                      View all
                    </Link>
                  </div>
                  <HomeFeaturedGrid count={3} />
                </div>
                <div className="pointer-events-none absolute -right-10 -bottom-10 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl" />
              </div>
            </MotionReveal>
          </div>
        </Container>
      </section>

      <TrustStrip />

      <section>
        <Container className="py-16">
          <div className="flex items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Featured"
              title="The essentials, refined"
              desc="Products chosen for quality and everyday use — not shelf filler."
            />
            <Link href="/products" className="hidden sm:block">
              <Button variant="secondary">Browse all</Button>
            </Link>
          </div>

          <HomeFeaturedCards count={3} sort="newest" />
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <SectionHeading
            eyebrow="Shop"
            title="One place to shop"
            desc="Everything in one catalog so you can compare, filter by price, and checkout without confusion."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Precision gadgets",
                desc: "Minimal devices that elevate your daily setup.",
              },
              {
                title: "Smart training",
                desc: "Performance tools designed to be used every day.",
              },
              {
                title: "Recovery essentials",
                desc: "Quiet power, tuned for faster reset and longevity.",
              },
            ].map((c) => (
              <Link
                key={c.title}
                href="/products"
                className="group rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl hover:bg-white/10 transition"
              >
                <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">Collection</div>
                <div className="mt-3 text-xl font-semibold tracking-tight">{c.title}</div>
                <div className="mt-2 text-sm text-zinc-400">{c.desc}</div>
                <div className="mt-6 text-sm text-zinc-400 group-hover:text-white transition">
                  Browse shop
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <SectionHeading
            eyebrow="Why Shopix"
            title="Why shoppers choose us"
            desc="We focus on clear information, secure payment, and support if something isn’t right."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Curated product line</CardTitle>
                <CardDescription>
                  Tech, fitness, and recovery products we’re happy to recommend — updated as we add new items.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-zinc-400">
                Fewer products, better choices.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Quality-first standards</CardTitle>
                <CardDescription>
                  We look for solid build quality and honest descriptions so you know what you’re buying.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-zinc-400">Less guesswork at checkout.</CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Support that ships</CardTitle>
                <CardDescription>
                  Fast responses, clear policies, and a product experience designed to reduce friction.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-zinc-400">Built for trust.</CardContent>
            </Card>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <div className="flex items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Popular"
              title="Customer favorites"
              desc="Top-rated and best-selling items from our catalog."
            />
            <Link href="/products" className="hidden sm:block">
              <Button variant="secondary">Shop popular</Button>
            </Link>
          </div>

          <HomeFeaturedCards count={6} sort="popular" />
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <SectionHeading eyebrow="Reviews" title="What customers say" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                name: "Mina",
                quote:
                  "The charging station is the first dock I’ve owned that actually looks like it belongs on my desk.",
              },
              {
                name: "Adrian",
                quote:
                  "The recovery device is silent and powerful. The whole experience feels premium—no weird branding.",
              },
              {
                name: "Sofia",
                quote:
                  "The smart resistance bands make home training feel intentional. I use them almost daily.",
              },
            ].map((r) => (
              <Card key={r.name} className="p-6">
                <div className="text-sm text-zinc-300">“{r.quote}”</div>
                <div className="mt-4 text-sm font-semibold">{r.name}</div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <Card className="overflow-hidden">
            <div className="p-8 sm:p-10 bg-linear-to-r from-white/5 via-white/0 to-white/5">
              <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
                <div className="space-y-3">
                  <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">Newsletter</div>
                  <div className="text-2xl sm:text-3xl font-semibold tracking-tight">Get early access</div>
                  <div className="text-sm text-zinc-400">
                    New drops, limited runs, and performance guides. No noise.
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    className="h-12 flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm outline-none focus:ring-2 focus:ring-white/10"
                    placeholder="Email address"
                    type="email"
                  />
                  <Button size="lg">Join</Button>
                </div>
              </div>
            </div>
          </Card>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <div className="flex items-end justify-between gap-6">
            <SectionHeading
              eyebrow="FAQ"
              title="A few quick answers"
              desc="Shipping timelines, returns, and tracking—kept transparent."
            />
            <Link href="/faq" className="hidden sm:block">
              <Button variant="secondary">View full FAQ</Button>
            </Link>
          </div>
          <div className="mt-10 grid gap-4">
            {[
              {
                q: "How long does shipping take?",
                a: "Most orders dispatch within 2–5 business days. Delivery time varies by region.",
              },
              {
                q: "What is your return policy?",
                a: "30-day returns on unused items in original packaging. Reach out to support to start a return.",
              },
              {
                q: "How do I track my order?",
                a: "Go to Track order in the menu and enter your order number and email from your confirmation.",
              },
            ].map((f) => (
              <Card key={f.q} className="p-6">
                <div className="font-semibold">{f.q}</div>
                <div className="mt-2 text-sm text-zinc-400">{f.a}</div>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
