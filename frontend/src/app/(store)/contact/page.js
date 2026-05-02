import React from "react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Contact — Shopix",
  description: "Get in touch with Shopix support.",
};

export default function ContactPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">Contact</div>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Get in touch</h1>
          <p className="mt-2 text-sm text-zinc-400 max-w-2xl">
            Questions, feedback, or support? We’ll get back to you quickly.
          </p>
        </div>
        <Link href="/faq">
          <Button variant="secondary">View FAQ</Button>
        </Link>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
        <Card className="border-white/10 bg-white/[0.03] p-6 shadow-lg shadow-black/20 backdrop-blur-sm">
          <div className="text-lg font-semibold">Send a message</div>
          <div className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input placeholder="Name" />
              <Input placeholder="Email" type="email" />
            </div>
            <Input placeholder="Subject" />
            <textarea
              className="w-full min-h-[160px] rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-white/10"
              placeholder="Your message..."
            />
            <Button className="w-full">Send message</Button>
          </div>
          <div className="mt-4 text-xs text-zinc-500">
            Prefer email? Reach us directly — we read every message.
          </div>
        </Card>

        <Card className="h-fit border-white/10 bg-linear-to-b from-violet-500/10 to-transparent p-6 backdrop-blur-sm">
          <div className="text-lg font-semibold">Support channels</div>
          <div className="mt-4 space-y-4 text-sm">
            <div>
              <div className="text-zinc-400">Email</div>
              <div className="text-zinc-200">support@shopix.com</div>
            </div>
            <div>
              <div className="text-zinc-400">Response time</div>
              <div className="text-zinc-200">Usually within 24 hours</div>
            </div>
            <div>
              <div className="text-zinc-400">Social</div>
              <div className="flex gap-3 mt-2">
                <a className="hover:text-white" href="#">X</a>
                <a className="hover:text-white" href="#">Instagram</a>
                <a className="hover:text-white" href="#">YouTube</a>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </Container>
  );
}
