"use client";

import React, { useState, useEffect, useCallback } from "react";

import { AdminShell } from "@/components/admin/admin-shell";
import { Table } from "@/components/admin/admin-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { AdminNotification } from "@/components/admin/admin-notification";
import { TVCMallLookupModal } from "@/components/admin/tvcmall-lookup-modal";
import { AdminProductModal } from "@/components/admin/admin-product-modal";
import { formatCurrency } from "@/data/products";
import { getApiBase, getAuthHeaders } from "@/lib/api";

export default function AdminProductsPage() {
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [notification, setNotification] = useState(null);
  const [tvcOpen, setTvcOpen] = useState(false);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${getApiBase()}/admin/products`, { headers: getAuthHeaders() });
      const data = await res.json();
      if (data.success) setRows(data.data || []);
    } catch {
      setNotification({
        type: "error",
        title: "Load failed",
        message: "Could not load products. Check API URL and admin token.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = rows.filter((r) =>
    [r.title, r.tvcItemNo, r.sku, r.category].some((f) =>
      String(f || "")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    ),
  );

  async function handleDelete(p) {
    if (!confirm(`Delete ${p.title}?`)) return;
    try {
      const res = await fetch(`${getApiBase()}/admin/products/${p._id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setNotification({ type: "success", title: "Deleted", message: p.title });
      load();
    } catch (e) {
      setNotification({ type: "error", title: "Delete failed", message: e.message });
    }
  }

  return (
    <>
      <AdminShell
        title="Products management"
        actions={
          <div className="flex gap-2">
            <Button onClick={() => setTvcOpen(true)} variant="secondary">
              Lookup TVCMALL
            </Button>
            <Button
              onClick={() => {
                setEditing(null);
                setModalOpen(true);
              }}
            >
              Add product
            </Button>
          </div>
        }
      >
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-sm font-semibold">Inventory</div>
              <div className="mt-1 text-sm text-zinc-400">
                Only <span className="text-zinc-200">active</span> items appear in the storefront.
              </div>
            </div>
            <div className="w-full sm:w-80">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title / SKU / item no."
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
                  {
                    key: "title",
                    header: "Product",
                    cell: (r) => (
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(r);
                          setModalOpen(true);
                        }}
                        className="text-left transition hover:text-white"
                      >
                        <div className="font-medium">{r.title}</div>
                        <div className="text-xs text-zinc-500 font-mono">{r.tvcItemNo}</div>
                      </button>
                    ),
                  },
                  { key: "category", header: "Category" },
                  {
                    key: "price",
                    header: "Your price",
                    cell: (r) => formatCurrency(r.discountedPrice ?? r.price),
                  },
                  {
                    key: "stock",
                    header: "Stock",
                    cell: (r) => (
                      <span className={r.stock > 0 ? "text-emerald-200" : "text-red-200"}>{r.stock}</span>
                    ),
                  },
                  {
                    key: "status",
                    header: "Status",
                    cell: (r) => (
                      <Badge variant={r.status === "active" ? "success" : "warning"}>{r.status}</Badge>
                    ),
                  },
                  {
                    key: "actions",
                    header: "Actions",
                    cell: (r) => (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => {
                            setEditing(r);
                            setModalOpen(true);
                          }}
                        >
                          Edit
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDelete(r)}>
                          Delete
                        </Button>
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

      {tvcOpen ? (
        <TVCMallLookupModal
          onClose={() => {
            setTvcOpen(false);
            load();
          }}
        />
      ) : null}

      {modalOpen ? (
        <AdminProductModal
          product={editing}
          onClose={() => {
            setModalOpen(false);
            setEditing(null);
          }}
          onSaved={() => {
            setNotification({
              type: "success",
              title: "Saved",
              message: "Product list refreshed.",
            });
            load();
          }}
        />
      ) : null}

      {notification ? (
        <AdminNotification
          type={notification.type}
          title={notification.title}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      ) : null}
    </>
  );
}
