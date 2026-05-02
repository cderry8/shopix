"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { IconArrowLeft, IconShoppingBag } from "@/components/icons/icons";
import Link from "next/link";
import { getApiBase, getAuthHeaders } from "@/lib/api";
import { formatCurrency } from "@/data/products";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    try {
      const response = await fetch(`${getApiBase()}/orders/mine`, {
        headers: {
          ...getAuthHeaders(),
        },
      });

      if (response.ok) {
        const data = await response.json();
        setOrders(data.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return (
    <ProtectedRoute>
      <Container className="py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8">
            <Link
              href="/account"
              className="mb-4 inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
            >
              <IconArrowLeft className="h-4 w-4" />
              Back to Account
            </Link>
            <h1 className="mb-2 text-3xl font-bold text-white">Order history</h1>
            <p className="text-zinc-400">Orders placed while logged in (linked at checkout).</p>
          </div>

          <Card className="p-6">
            {isLoading ? (
              <div className="py-12 text-center">
                <div className="text-white">Loading orders…</div>
              </div>
            ) : orders.length === 0 ? (
              <div className="py-12 text-center">
                <IconShoppingBag className="mx-auto mb-4 h-16 w-16 text-zinc-600" />
                <h3 className="mb-2 text-xl font-semibold text-white">No linked orders yet</h3>
                <p className="mb-6 text-zinc-400">
                  Checkout while signed in to attach orders to this account, or use{" "}
                  <Link href="/track" className="text-white underline">
                    Track order
                  </Link>{" "}
                  with your email.
                </p>
                <Link href="/products">
                  <Button>Browse products</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order._id}
                    className="rounded-lg border border-white/10 p-4 transition hover:bg-white/5"
                  >
                    <div className="mb-2 flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-white font-mono">{order.orderNumber}</h4>
                        <p className="text-sm text-zinc-400">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-white">{formatCurrency(order.total)}</div>
                        <div className="text-sm text-zinc-400">{order.fulfillmentStatus}</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-zinc-400">{order.lineItems?.length || 0} line(s)</span>
                      <Link href={`/track`}>
                        <Button variant="secondary" size="sm">
                          Track
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </Container>
    </ProtectedRoute>
  );
}
