"use client";

import React, { useEffect, useState } from "react";

import { AdminShell } from "@/components/admin/admin-shell";
import { StatCard } from "@/components/admin/admin-ui";
import { formatCurrency } from "@/data/products";
import { getApiBase, getAuthHeaders } from "@/lib/api";

export default function AdminAnalyticsPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await fetch(`${getApiBase()}/orders/admin/stats`, { headers: getAuthHeaders() });
      const data = await res.json();
      if (data.success) setStats(data.data);
    })();
  }, []);

  return (
    <AdminShell title="Analytics">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Revenue (paid orders)"
          value={stats ? formatCurrency(stats.revenue) : "—"}
          hint="Lifetime"
        />
        <StatCard label="Paid orders" value={stats ? String(stats.totalOrders) : "—"} hint="Count" />
        <StatCard label="Orders (24h)" value={stats ? String(stats.ordersToday) : "—"} hint="Recent" />
      </div>
      <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-zinc-400">
        Connect Google Analytics or Meta Pixel in your deployment for traffic funnels. This page summarizes order
        data from your API only.
      </div>
    </AdminShell>
  );
}
