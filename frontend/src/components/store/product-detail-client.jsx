"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

import { Card } from "@/components/ui/card";
import { Tabs } from "@/components/ui/tabs";

function SpecRow({ k, v }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <div className="text-zinc-400">{k}</div>
      <div className="text-zinc-200">{v}</div>
    </div>
  );
}

export function ProductGallery({ images, title }) {
  const [active, setActive] = React.useState(0);

  return (
    <div className="space-y-4">
      <div className="relative aspect-4/3 rounded-3xl border border-white/10 bg-white/5 overflow-hidden">
        <Image
          alt={title}
          src={images?.[active] || "/file.svg"}
          fill
          className="object-contain p-10"
          priority
        />
      </div>
      <div className="flex gap-3">
        {(images || []).slice(0, 4).map((src, idx) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(idx)}
            className={
              "relative h-16 w-20 rounded-2xl border overflow-hidden transition " +
              (active === idx
                ? "border-white/30 bg-white/10"
                : "border-white/10 bg-white/5 hover:bg-white/10")
            }
            aria-label={`View image ${idx + 1}`}
          >
            <Image alt="" src={src} fill className="object-contain p-3" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProductDetailTabs({ product }) {
  const [tab, setTab] = React.useState("description");
  const tabs = [
    { value: "description", label: "Description" },
    { value: "specs", label: "Specifications" },
    { value: "reviews", label: "Reviews" },
    { value: "faq", label: "FAQ" },
  ];

  const specEntries = Object.entries(product.specs || product.specifications || {});
  const hasSpecs = specEntries.length > 0;
  const hasPackage = Array.isArray(product.packageList) && product.packageList.length > 0;
  const descHtml = product.description && /<[^>]+>/.test(product.description);

  return (
    <div className="space-y-5">
      <Tabs value={tab} onValueChange={setTab} tabs={tabs} />
      <Card className="p-6">
        {tab === "description" ? (
          <div className="space-y-4">
            {descHtml ? (
              <div
                className="prose prose-invert max-w-none text-sm text-zinc-300 [&_ul]:list-disc [&_ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            ) : (
              <div className="text-sm leading-relaxed text-zinc-300">{product.description || "No description yet."}</div>
            )}
            {hasPackage ? (
              <div>
                <div className="text-sm font-semibold text-white">Package includes</div>
                <ul className="mt-2 grid gap-1 text-sm text-zinc-400">
                  {product.packageList.map((item, i) => (
                    <li key={i}>— {item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className="grid gap-2">
              {(product.features || []).map((f) => (
                <div key={f} className="text-sm text-zinc-400">
                  - {f}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {tab === "specs" ? (
          <div className="space-y-3">
            {hasSpecs ? (
              specEntries.map(([k, v]) => <SpecRow key={k} k={k} v={String(v)} />)
            ) : (
              <div className="text-sm text-zinc-500">No structured specifications for this product.</div>
            )}
          </div>
        ) : null}

        {tab === "reviews" ? (
          <div className="space-y-4">
            <div className="text-sm text-zinc-300">
              {Number(product.rating || product.rate || 0).toFixed(1)} / 5 · {product.reviews || product.reviewsCount || 0} reviews
            </div>
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-semibold">Verified buyer</div>
                <div className="mt-2 text-sm text-zinc-400">
                  Premium feel and clean design. Exactly what I wanted.
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {tab === "faq" ? (
          <div className="space-y-4">
            {(product.faqs || []).length ? (
              (product.faqs || []).map((f) => (
                <div key={f.q} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm font-semibold">{f.q}</div>
                  <div className="mt-2 text-sm text-zinc-400">{f.a}</div>
                </div>
              ))
            ) : (
              <div className="text-sm text-zinc-500">
                See our <LinkFaq /> for shipping, returns, and tracking.
              </div>
            )}
          </div>
        ) : null}
      </Card>
    </div>
  );
}

function LinkFaq() {
  return (
    <Link href="/faq" className="text-zinc-300 underline hover:text-white">
      FAQ
    </Link>
  );
}
