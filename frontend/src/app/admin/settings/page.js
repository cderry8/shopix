"use client";

import React from "react";

import { AdminShell } from "@/components/admin/admin-shell";
import { Card } from "@/components/ui/card";

export default function AdminSettingsPage() {
  return (
    <AdminShell title="Settings">
      <div className="space-y-6">
        <Card className="p-6">
          <div className="text-sm font-semibold">Server (where your API runs)</div>
          <p className="mt-2 text-sm text-zinc-400">
            These values are set on your hosting provider, not inside the app. They keep the database, payments, and
            supplier connection working.
          </p>
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-zinc-400">
            <li>
              <code className="text-zinc-200">MONGODB_URI</code> — your product and order database
            </li>
            <li>
              <code className="text-zinc-200">JWT_SECRET</code> — secures customer and admin sign-in
            </li>
            <li>
              <code className="text-zinc-200">ADMIN_REGISTER_SECRET</code> — optional; send as{" "}
              <code className="text-zinc-200">adminRegisterSecret</code> when signing up the first admin account
            </li>
            <li>
              <code className="text-zinc-200">TVCMALL_EMAIL</code> / <code className="text-zinc-200">TVCMALL_PASSWORD</code>{" "}
              — supplier account used to push orders and refresh tracking
            </li>
            <li>
              <code className="text-zinc-200">STRIPE_SECRET_KEY</code> / <code className="text-zinc-200">STRIPE_WEBHOOK_SECRET</code>{" "}
              — card payments; leave unset only for testing without real charges
            </li>
            <li>
              <code className="text-zinc-200">SMTP_HOST</code> / <code className="text-zinc-200">SMTP_URL</code>,{" "}
              <code className="text-zinc-200">SMTP_FROM</code>, <code className="text-zinc-200">STORE_PUBLIC_URL</code>,{" "}
              <code className="text-zinc-200">SUPPORT_EMAIL</code> — order confirmation emails after payment
            </li>
          </ul>
        </Card>
        <Card className="p-6">
          <div className="text-sm font-semibold">Storefront (this website)</div>
          <p className="mt-2 text-sm text-zinc-400">
            Point these at your live API so customers see real products and can pay.
          </p>
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-zinc-400">
            <li>
              <code className="text-zinc-200">NEXT_PUBLIC_API_URL</code> — your API base, e.g.{" "}
              <code className="text-zinc-200">https://api.yourdomain.com/shopix</code>
            </li>
            <li>
              <code className="text-zinc-200">NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code> — shows the card form at checkout
              after “Continue to payment”
            </li>
            <li>
              <code className="text-zinc-200">TVCMALL_EMAIL</code> / <code className="text-zinc-200">TVCMALL_PASSWORD</code>{" "}
              — only needed here if you use the Next.js <code className="text-zinc-200">/api/tvcmall</code> route
            </li>
          </ul>
        </Card>
      </div>
    </AdminShell>
  );
}
