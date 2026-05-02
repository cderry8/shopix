"use client";

import React, { useState, useEffect } from "react";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { useWishlist } from "@/components/store/wishlist-context";
import { IconArrowLeft, IconHeart } from "@/components/icons/icons";
import Link from "next/link";
import Image from "next/image";

export default function WishlistPage() {
  const { items, removeFromWishlist, clearWishlist } = useWishlist();

  return (
    <ProtectedRoute>
      <Container className="py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Link
              href="/account"
              className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition mb-4"
            >
              <IconArrowLeft className="h-4 w-4" />
              Back to Account
            </Link>
            <h1 className="text-3xl font-bold text-white mb-2">My Wishlist</h1>
            <p className="text-zinc-400">Items you've saved for later</p>
          </div>

          <Card className="p-6">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <IconHeart className="h-16 w-16 text-zinc-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Your wishlist is empty</h3>
                <p className="text-zinc-400 mb-6">
                  Start adding items to your wishlist to see them here.
                </p>
                <Link href="/products">
                  <Button>Browse Products</Button>
                </Link>
              </div>
            ) : (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-medium text-white">
                    {items.length} {items.length === 1 ? 'item' : 'items'} in wishlist
                  </h3>
                  {items.length > 0 && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={clearWishlist}
                    >
                      Clear All
                    </Button>
                  )}
                </div>

                <div className="grid gap-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 p-4 border border-white/10 rounded-lg hover:bg-white/5 transition"
                    >
                      <div className="relative">
                        {item.image && (
                          <Image
                            src={item.image}
                            alt={item.title}
                            width={80}
                            height={80}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                        )}
                      </div>

                      <div className="flex-1">
                        <h4 className="font-medium text-white mb-1">
                          {item.title}
                        </h4>
                        <p className="text-sm text-zinc-400 mb-2">
                          {item.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="text-lg font-semibold text-white">
                            ${item.price}
                          </div>
                          <div className="flex gap-2">
                            <Link href={`/products/${item.slug}`}>
                              <Button variant="secondary" size="sm">
                                View Product
                              </Button>
                            </Link>
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => removeFromWishlist(item.id)}
                              className="text-red-400 hover:text-red-300"
                            >
                              Remove
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>
      </Container>
    </ProtectedRoute>
  );
}
