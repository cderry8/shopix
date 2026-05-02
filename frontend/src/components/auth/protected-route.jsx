"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function ProtectedRoute({ children }) {
  const { isAuthenticated, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (ready && !isAuthenticated) {
      router.replace("/login");
    }
  }, [ready, isAuthenticated, router]);

  if (!ready) {
    return (
      <Container className="py-16">
        <div className="text-center text-zinc-400">Loading…</div>
      </Container>
    );
  }

  if (!isAuthenticated) {
    return (
      <Container className="py-16">
        <div className="mx-auto max-w-md text-center">
          <p className="text-zinc-400">Redirecting to sign in…</p>
          <Link href="/login" className="mt-4 inline-block">
            <Button>Log in</Button>
          </Link>
        </div>
      </Container>
    );
  }

  return children;
}
