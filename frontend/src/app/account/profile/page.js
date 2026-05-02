"use client";

import React, { useEffect, useState } from "react";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { useAuth } from "@/contexts/auth-context";
import { IconArrowLeft } from "@/components/icons/icons";
import Link from "next/link";

export default function ProfilePage() {
  const { user, refresh } = useAuth();
  const [fullname, setFullname] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setFullname(user?.fullname || "");
  }, [user]);

  function persistName(e) {
    e.preventDefault();
    setMessage("");
    const storage =
      typeof window !== "undefined" && localStorage.getItem("token") ? localStorage : sessionStorage;
    const raw = storage.getItem("shopix_user");
    if (!raw) return;
    try {
      const u = JSON.parse(raw);
      u.fullname = fullname.trim();
      storage.setItem("shopix_user", JSON.stringify(u));
      refresh();
      setMessage("Display name updated locally. Add a backend profile endpoint to sync across devices.");
    } catch {
      setMessage("Could not update.");
    }
  }

  return (
    <ProtectedRoute>
      <Container className="py-12">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8">
            <Link
              href="/account"
              className="mb-4 inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
            >
              <IconArrowLeft className="h-4 w-4" />
              Back to Account
            </Link>
            <h1 className="mb-2 text-3xl font-bold text-white">Profile</h1>
            <p className="text-zinc-400">Your account details</p>
          </div>

          <Card className="p-6">
            {message ? (
              <div className="mb-4 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-300">
                {message}
              </div>
            ) : null}

            <form onSubmit={persistName} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">Full name</label>
                <Input value={fullname} onChange={(e) => setFullname(e.target.value)} required />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">Email</label>
                <Input type="email" value={user?.email || ""} disabled />
                <p className="mt-1 text-xs text-zinc-500">Email is your login; change requires support.</p>
              </div>

              <Button type="submit" className="w-full">
                Save display name
              </Button>
            </form>
          </Card>
        </div>
      </Container>
    </ProtectedRoute>
  );
}
