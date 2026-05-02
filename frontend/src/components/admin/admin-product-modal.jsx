"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getApiBase, getAuthHeaders } from "@/lib/api";

export function AdminProductModal({ product, onClose, onSaved }) {
  const isEdit = Boolean(product?._id);
  const [tvcItemNo, setTvcItemNo] = useState(product?.tvcItemNo || "");
  const [sku, setSku] = useState(product?.sku || product?.tvcItemNo || "");
  const [title, setTitle] = useState(product?.title || "");
  const [category, setCategory] = useState(product?.category || "");
  const [price, setPrice] = useState(String(product?.price ?? ""));
  const [discountedPrice, setDiscountedPrice] = useState(String(product?.discountedPrice ?? product?.price ?? ""));
  const [compareAtPrice, setCompareAtPrice] = useState(
    String(product?.compareAtPrice ?? ""),
  );
  const [supplierCost, setSupplierCost] = useState(
    product?.supplierCost != null ? String(product.supplierCost) : "",
  );
  const [promoBadge, setPromoBadge] = useState(product?.promoBadge || "");
  const [stock, setStock] = useState(String(product?.stock ?? "10"));
  const [status, setStatus] = useState(product?.status || "active");
  const [mainImage, setMainImage] = useState(product?.mainImage || "");
  const [description, setDescription] = useState(product?.description || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setTvcItemNo(product?.tvcItemNo || "");
    setSku(product?.sku || product?.tvcItemNo || "");
    setTitle(product?.title || "");
    setCategory(product?.category || "");
    setPrice(String(product?.price ?? ""));
    setDiscountedPrice(String(product?.discountedPrice ?? product?.price ?? ""));
    setCompareAtPrice(String(product?.compareAtPrice ?? ""));
    setSupplierCost(product?.supplierCost != null ? String(product.supplierCost) : "");
    setPromoBadge(product?.promoBadge || "");
    setStock(String(product?.stock ?? "10"));
    setStatus(product?.status || "active");
    setMainImage(product?.mainImage || "");
    setDescription(product?.description || "");
  }, [product]);

  const marginHint = useMemo(() => {
    const sell = parseFloat(discountedPrice);
    const cost = parseFloat(supplierCost);
    if (!Number.isFinite(sell) || sell <= 0 || !Number.isFinite(cost) || cost < 0) return null;
    const profit = sell - cost;
    const pct = sell > 0 ? Math.round((profit / sell) * 1000) / 10 : 0;
    return { profit, pct };
  }, [discountedPrice, supplierCost]);

  async function handleSave(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const list = parseFloat(price) || 0;
      const sell = parseFloat(discountedPrice) || list;
      const compare = parseFloat(compareAtPrice);
      const cost = parseFloat(supplierCost);

      const body = {
        tvcItemNo: tvcItemNo.trim(),
        sku: sku.trim() || tvcItemNo.trim(),
        title: title.trim(),
        category: category.trim(),
        price: Math.max(list, sell),
        discountedPrice: sell,
        compareAtPrice: Number.isFinite(compare) && compare > sell ? compare : undefined,
        supplierCost: Number.isFinite(cost) && cost >= 0 ? cost : undefined,
        promoBadge: promoBadge.trim() || undefined,
        stock: parseInt(stock, 10) || 0,
        status,
        mainImage: mainImage.trim(),
        description: description.trim(),
        images: mainImage.trim() ? [{ url: mainImage.trim() }] : [],
      };

      if (!body.tvcItemNo) {
        throw new Error("TVC item number is required");
      }

      const base = getApiBase();
      const headers = {
        "Content-Type": "application/json",
        ...getAuthHeaders(),
      };

      let res;
      if (isEdit && product?._id) {
        res = await fetch(`${base}/admin/products/${product._id}`, {
          method: "PATCH",
          headers,
          body: JSON.stringify(body),
        });
      } else {
        res = await fetch(`${base}/admin/products`, {
          method: "POST",
          headers,
          body: JSON.stringify(body),
        });
      }

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Save failed");
      }
      onSaved?.(data.data);
      onClose();
    } catch (err) {
      setError(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        aria-label="Close"
        onClick={onClose}
      />
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-zinc-950 p-6 shadow-2xl">
        <div className="text-lg font-semibold">{isEdit ? "Edit product" : "Add product"}</div>
        <p className="mt-1 text-xs text-zinc-500">
          Set a sale price below your list price to show savings. Supplier cost is private and helps you see margin.
        </p>
        <form onSubmit={handleSave} className="mt-4 space-y-3">
          <div className="space-y-1">
            <div className="text-xs text-zinc-400">TVC item no. (unique)</div>
            <Input value={tvcItemNo} onChange={(e) => setTvcItemNo(e.target.value)} disabled={isEdit} required />
          </div>
          <div className="space-y-1">
            <div className="text-xs text-zinc-400">SKU (sent to supplier)</div>
            <Input value={sku} onChange={(e) => setSku(e.target.value)} required />
          </div>
          <div className="space-y-1">
            <div className="text-xs text-zinc-400">Title</div>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className="space-y-1">
            <div className="text-xs text-zinc-400">Category</div>
            <Input value={category} onChange={(e) => setCategory(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="text-xs text-zinc-400">List price (shown crossed out)</div>
              <Input value={price} onChange={(e) => setPrice(e.target.value)} type="number" step="0.01" min="0" />
            </div>
            <div className="space-y-1">
              <div className="text-xs text-zinc-400">Sale price (customer pays)</div>
              <Input
                value={discountedPrice}
                onChange={(e) => setDiscountedPrice(e.target.value)}
                type="number"
                step="0.01"
                min="0"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="text-xs text-zinc-400">Compare-at (optional)</div>
              <Input
                value={compareAtPrice}
                onChange={(e) => setCompareAtPrice(e.target.value)}
                type="number"
                step="0.01"
                min="0"
                placeholder="Overrides list display"
              />
            </div>
            <div className="space-y-1">
              <div className="text-xs text-zinc-400">Your supplier cost / unit</div>
              <Input
                value={supplierCost}
                onChange={(e) => setSupplierCost(e.target.value)}
                type="number"
                step="0.01"
                min="0"
                placeholder="Not shown to shoppers"
              />
            </div>
          </div>
          {marginHint ? (
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
              Est. profit per unit: {marginHint.profit.toFixed(2)} USD (~{marginHint.pct}% of sale price)
            </div>
          ) : null}
          <div className="space-y-1">
            <div className="text-xs text-zinc-400">Promo label on product cards</div>
            <Input
              value={promoBadge}
              onChange={(e) => setPromoBadge(e.target.value)}
              placeholder="e.g. Spring sale, Bulk savings"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="text-xs text-zinc-400">Stock (display)</div>
              <Input value={stock} onChange={(e) => setStock(e.target.value)} type="number" min="0" />
            </div>
            <div className="space-y-1">
              <div className="text-xs text-zinc-400">Status</div>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="h-10 w-full rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-white"
              >
                <option value="active">active</option>
                <option value="draft">draft</option>
                <option value="inactive">inactive</option>
                <option value="archived">archived</option>
              </select>
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-zinc-400">Main image URL</div>
            <Input value={mainImage} onChange={(e) => setMainImage(e.target.value)} placeholder="https://..." />
          </div>
          <div className="space-y-1">
            <div className="text-xs text-zinc-400">Description</div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-28 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
            />
          </div>
          {error ? <div className="text-sm text-red-400">{error}</div> : null}
          <div className="flex gap-2 pt-2">
            <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={saving}>
              {saving ? "Saving…" : "Save"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
