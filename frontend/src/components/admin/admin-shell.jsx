"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { BrandMark } from "@/components/brand/brand-mark";

const nav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/analytics", label: "Analytics" },
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/admin/settings", label: "Settings" },
];

function SideLink({ href, label }) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/admin" && pathname?.startsWith(href));

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center justify-between rounded-2xl border px-4 h-11 text-sm font-medium transition",
        active
          ? "border-white/20 bg-white/10 text-white"
          : "border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white",
      )}
    >
      <span>{label}</span>
      <span className={cn("text-xs", active ? "text-zinc-200" : "text-zinc-500")}>→</span>
    </Link>
  );
}

export function AdminShell({ title, children, actions }) {
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-xl">
        <Container className="flex h-16 items-center gap-4">
          <div className="flex items-center gap-3">
            <BrandMark href="/admin" size="sm" />
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">Admin</span>
          </div>
          <div className="ml-auto flex items-center gap-2 text-sm text-zinc-400">
            <span className="hidden sm:inline">Store backend</span>
            <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
              Live data
            </span>
          </div>
        </Container>
      </header>

      <Container className="py-10">
        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          <aside className="space-y-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">Navigation</div>
              <div className="mt-4 grid gap-2">
                {nav.map((n) => (
                  <SideLink key={n.href} href={n.href} label={n.label} />
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-linear-to-b from-white/10 to-transparent p-4">
              <div className="text-sm font-semibold">Operational notes</div>
              <div className="mt-2 text-sm text-zinc-400">
                Dashboard and orders load from your backend. Configure TVCMALL_* and Stripe on the server for full automation.
              </div>
            </div>
          </aside>

          <section className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">Admin</div>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h1>
              </div>
              {actions ? <div className="flex gap-3">{actions}</div> : null}
            </div>

            {children}
          </section>
        </div>
      </Container>
    </div>
  );
}
