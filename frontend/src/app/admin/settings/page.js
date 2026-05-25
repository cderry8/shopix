"use client";

import { AdminShell } from "@/components/admin/admin-shell";
import { Card } from "@/components/ui/card";

export default function AdminSettingsPage() {
  return (
    <AdminShell title="Settings">
      <div className="space-y-6">
        <Card className="p-6">
          <div className="text-sm font-semibold">Server (where your API runs)</div>
          <p className="mt-2 text-sm text-zinc-400">
            These values are set on your hosting provider, not inside the app. They keep the database, supplier
            connection, auth, and emails working.
          </p>
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-zinc-400">
            <li>
              <code className="text-zinc-200">API_BASE_URL</code> -{" "}
              <code className="text-zinc-200">https://shopix-3gvj.onrender.com/shopix</code>
            </li>
            <li>
              <code className="text-zinc-200">CLIENT_ORIGIN</code> -{" "}
              <code className="text-zinc-200">https://shopix-delta.vercel.app</code>
            </li>
            <li>
              <code className="text-zinc-200">MONGODB_URI</code>,{" "}
              <code className="text-zinc-200">JWT_SECRET</code>, and{" "}
              <code className="text-zinc-200">SESSION_SECRET</code> stay private on Render.
            </li>
            <li>
              <code className="text-zinc-200">TVCMALL_EMAIL</code> /{" "}
              <code className="text-zinc-200">TVCMALL_PASSWORD</code> stay backend-only for supplier lookup and orders.
            </li>
            <li>
              <code className="text-zinc-200">PAYMENTS_ENABLED=false</code> while online payments are still being built.
            </li>
            <li>
              Add <code className="text-zinc-200">STRIPE_SECRET_KEY</code> and{" "}
              <code className="text-zinc-200">STRIPE_WEBHOOK_SECRET</code> only when Stripe checkout is ready.
            </li>
          </ul>
        </Card>
        <Card className="p-6">
          <div className="text-sm font-semibold">Storefront (this website)</div>
          <p className="mt-2 text-sm text-zinc-400">These values are set on Vercel.</p>
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-zinc-400">
            <li>
              <code className="text-zinc-200">NEXT_PUBLIC_API_URL</code> -{" "}
              <code className="text-zinc-200">https://shopix-3gvj.onrender.com/shopix</code>
            </li>
            <li>
              Leave <code className="text-zinc-200">NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code> blank while payments are
              still being built.
            </li>
          </ul>
        </Card>
      </div>
    </AdminShell>
  );
}
