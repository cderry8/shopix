"use client";

import React, { useEffect, useState, useCallback } from "react";

import { AdminShell } from "@/components/admin/admin-shell";
import { Table } from "@/components/admin/admin-ui";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/data/products";
import { getApiBase, getAuthHeaders } from "@/lib/api";

function statusVariant(status) {
  if (status === "delivered") return "success";
  if (status === "shipped") return "success";
  if (status === "processing") return "warning";
  return "warning";
}

export default function AdminOrdersPage() {
  const [query, setQuery] = React.useState("");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${getApiBase()}/orders/admin/all`, { headers: getAuthHeaders() });
      const data = await res.json();
      if (data.success) {
        setRows(
          (data.data || []).map((o) => ({
            ...o,
            id: o.orderNumber,
            customer: o.customerName || "—",
            items: o.lineItems?.length || 0,
            tracking: o.trackingNumber || "—",
          })),
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = rows.filter((o) =>
    [o.orderNumber, o.customer, o.email, o.tvcmallOrderId].some((v) =>
      String(v || "")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    ),
  );

  async function patchOrder(o, body) {
    await fetch(`${getApiBase()}/orders/admin/${o._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", ...getAuthHeaders() },
      body: JSON.stringify(body),
    });
    load();
  }

  return (
    <AdminShell title="Orders management">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold">Orders</div>
            <div className="mt-1 text-sm text-zinc-400">Update fulfillment status and carrier tracking.</div>
          </div>
          <div className="w-full sm:w-80">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search order, email, customer, or supplier order ID"
            />
          </div>
        </div>

        {loading ? (
          <div className="mt-8 text-sm text-zinc-500">Loading…</div>
        ) : (
          <div className="mt-5">
            <Table
              rowKey={(r) => r._id}
              columns={[
                { key: "orderNumber", header: "Order" },
                {
                  key: "tvcmallOrderId",
                  header: "Supplier ID",
                  cell: (r) => (
                    <span className="font-mono text-xs text-zinc-400">{r.tvcmallOrderId || "—"}</span>
                  ),
                },
                { key: "email", header: "Email" },
                { key: "customer", header: "Customer" },
                {
                  key: "fulfillmentStatus",
                  header: "Status",
                  cell: (r) => <Badge variant={statusVariant(r.fulfillmentStatus)}>{r.fulfillmentStatus}</Badge>,
                },
                {
                  key: "total",
                  header: "Total",
                  cell: (r) => formatCurrency(r.total),
                },
                { key: "items", header: "Lines" },
                {
                  key: "shipping",
                  header: "Shipping",
                  cell: (r) => (
                    <div className="flex flex-col gap-2">
                      <div className="text-xs text-zinc-400">Tracking: {r.tracking}</div>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => {
                            const tn = window.prompt("Tracking number", r.trackingNumber || "");
                            if (tn === null) return;
                            const car = window.prompt("Carrier (optional)", r.trackingCarrier || "") || "";
                            patchOrder(r, { trackingNumber: tn, trackingCarrier: car });
                          }}
                        >
                          Set tracking
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => {
                            const next = window.prompt(
                              "Status: unfulfilled | processing | shipped | delivered | cancelled",
                              r.fulfillmentStatus,
                            );
                            if (!next) return;
                            patchOrder(r, { fulfillmentStatus: next });
                          }}
                        >
                          Status
                        </Button>
                      </div>
                    </div>
                  ),
                },
              ]}
              rows={filtered}
            />
          </div>
        )}
      </div>
    </AdminShell>
  );
}
