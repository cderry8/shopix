"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function AdminGuard({ children }) {
  const [state, setState] = useState("checking");

  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    const raw = localStorage.getItem("shopix_user") || sessionStorage.getItem("shopix_user");
    if (!token || !raw) {
      setState("denied");
      return;
    }
    try {
      const u = JSON.parse(raw);
      if (u.role !== "admin") {
        setState("denied");
        return;
      }
    } catch {
      setState("denied");
      return;
    }
    setState("ok");
  }, []);

  if (state === "checking") {
    return (
      <Container className="py-20">
        <div className="text-center text-zinc-400">Checking access…</div>
      </Container>
    );
  }

  if (state === "denied") {
    return (
      <Container className="py-20">
        <Card className="mx-auto max-w-md p-8 text-center">
          <div className="text-lg font-semibold">Admin access required</div>
          <p className="mt-2 text-sm text-zinc-400">
            Sign in with an admin account. Create one by registering with the{" "}
            <code className="text-zinc-300">ADMIN_REGISTER_SECRET</code> value (see backend env).
          </p>
          <div className="mt-6 flex flex-col gap-2">
            <Link href="/login">
              <Button className="w-full">Log in</Button>
            </Link>
            <Link href="/">
              <Button className="w-full" variant="secondary">
                Home
              </Button>
            </Link>
          </div>
        </Card>
      </Container>
    );
  }

  return children;
}
