import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/brand/brand-mark";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30">
      <Container className="py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <BrandMark href="/" />
            <p className="text-sm text-zinc-400 leading-relaxed">
              Curated products shipped straight to you. Fair prices, clear policies, and support when you need it.
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold">Quick links</div>
            <div className="grid gap-2 text-sm text-zinc-400">
              <Link className="hover:text-white" href="/products">
                Shop
              </Link>
              <Link className="hover:text-white" href="/deals">
                Deals
              </Link>
              <Link className="hover:text-white" href="/about">
                About
              </Link>
              <Link className="hover:text-white" href="/faq">
                Help &amp; FAQ
              </Link>
              <Link className="hover:text-white" href="/contact">
                Contact
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold">Policies</div>
            <div className="grid gap-2 text-sm text-zinc-400">
              <Link className="hover:text-white" href="/terms">
                Terms of Service
              </Link>
              <Link className="hover:text-white" href="/privacy">
                Privacy Policy
              </Link>
              <Link className="hover:text-white" href="/faq">
                Shipping &amp; returns
              </Link>
              <Link className="hover:text-white" href="/track">
                Track your order
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold">Newsletter</div>
            <p className="text-sm text-zinc-400">Product drops, performance tips, and early access.</p>
            <div className="flex gap-2">
              <Input placeholder="Email address" type="email" />
              <Button className="shrink-0">Join</Button>
            </div>
            <div className="flex gap-3 text-sm text-zinc-500">
              <a className="hover:text-white" href="#">X</a>
              <a className="hover:text-white" href="#">Instagram</a>
              <a className="hover:text-white" href="#">YouTube</a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Shopix. All rights reserved.</div>
          <div className="flex flex-wrap gap-4">
            <Link className="hover:text-white" href="/contact">
              Support
            </Link>
            <Link className="hover:text-white" href="/privacy">
              Privacy
            </Link>
            <Link className="hover:text-white" href="/terms">
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
