"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";

import { AdminShell } from "@/components/admin/admin-shell";
import { Table } from "@/components/admin/admin-ui";
import { formatCurrency } from "@/data/products";
import { getApiBase, getAuthHeaders } from "@/lib/api";

export default function AdminCustomersPage() {
  const [orders, setOrders] = useState([]);

  const load = useCallback(async () => {
    const res = await fetch(`${getApiBase()}/orders/admin/all`, { headers: getAuthHeaders() });
    const data = await res.json();
    if (data.success) setOrders(data.data || []);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const rows = useMemo(() => {
    const byEmail = new Map();
    for (const o of orders) {
      const e = (o.email || "").toLowerCase();
      if (!e) continue;
      const cur = byEmail.get(e) || {
        id: e,
        email: o.email,
        name: o.customerName || "—",
        orders: 0,
        spend: 0,
        lastAt: o.createdAt,
      };
      cur.orders += 1;
      cur.spend += o.total || 0;
      if (new Date(o.createdAt) > new Date(cur.lastAt)) cur.lastAt = o.createdAt;
      byEmail.set(e, cur);
    }
    return [...byEmail.values()].sort((a, b) => b.spend - a.spend);
  }, [orders]);

  return (
    <AdminShell title="Customers">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="text-sm font-semibold">From paid order history</div>
        <p className="mt-1 text-sm text-zinc-400">
          Aggregated from checkout emails (guest + logged-in). No separate CRM yet.
        </p>
        <div className="mt-5">
          <Table
            rowKey={(r) => r.id}
            columns={[
              { key: "name", header: "Name" },
              { key: "email", header: "Email" },
              { key: "orders", header: "Orders" },
              {
                key: "spend",
                header: "Spend",
                cell: (r) => formatCurrency(r.spend),
              },
              {
                key: "lastAt",
                header: "Last order",
                cell: (r) => new Date(r.lastAt).toLocaleDateString(),
              },
            ]}
            rows={rows}
          />
        </div>
      </div>
    </AdminShell>
  );
}
