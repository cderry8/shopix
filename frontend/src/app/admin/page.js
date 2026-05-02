"use client";

import React, { useEffect, useState } from "react";

import { AdminShell } from "@/components/admin/admin-shell";
import { StatCard, MiniChart, Table } from "@/components/admin/admin-ui";
import { formatCurrency } from "@/data/products";
import { getApiBase, getAuthHeaders } from "@/lib/api";

export default function AdminOverviewPage() {
  const chartPoints = [12, 18, 20, 15, 28, 33, 31, 40, 44, 41, 52, 58];
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${getApiBase()}/orders/admin/stats`, { headers: getAuthHeaders() });
        const data = await res.json();
        if (data.success) setStats(data.data);
        else setError(data.message || "Failed to load stats");
      } catch {
        setError("Could not reach API");
      }
    })();
  }, []);

  const bestRows = (stats?.bestSellers || []).map((b) => ({
    id: b.sku,
    product: b.sku,
    units: b.units,
    revenue: "—",
  }));

  const recentRows = (stats?.recentOrders || []).map((o) => ({
    id: o.orderNumber,
    customer: o.customerName || "—",
    status: o.fulfillmentStatus,
    total: o.total,
  }));

  return (
    <AdminShell title="Dashboard overview">
      {error ? <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">{error}</div> : null}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Paid orders"
          value={stats ? String(stats.totalOrders) : "—"}
          hint="All-time"
        />
        <StatCard
          label="Orders (24h)"
          value={stats ? String(stats.ordersToday) : "—"}
          hint="Recent window"
        />
        <StatCard
          label="Revenue (paid)"
          value={stats ? formatCurrency(stats.revenue) : "—"}
          hint="Sum of paid order totals"
        />
        <StatCard label="Best sellers" value={stats ? String(stats.bestSellers?.length || 0) : "—"} hint="Top SKUs by units" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_420px]">
        <MiniChart points={chartPoints} />
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="text-sm font-semibold">Best sellers</div>
          <div className="mt-2 text-sm text-zinc-400">By quantity sold (paid orders).</div>
          <div className="mt-5">
            <Table
              rowKey={(r) => r.id}
              columns={[
                { key: "product", header: "SKU" },
                { key: "units", header: "Units" },
                { key: "revenue", header: "Revenue" },
              ]}
              rows={bestRows}
            />
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="text-sm font-semibold">Orders (recent)</div>
        <div className="mt-2 text-sm text-zinc-400">Latest from your database.</div>
        <div className="mt-5">
          <Table
            rowKey={(r) => r.id}
            columns={[
              { key: "id", header: "Order" },
              { key: "customer", header: "Customer" },
              { key: "status", header: "Status" },
              {
                key: "total",
                header: "Total",
                cell: (r) => formatCurrency(r.total),
              },
            ]}
            rows={recentRows}
          />
        </div>
      </div>
    </AdminShell>
  );
}
