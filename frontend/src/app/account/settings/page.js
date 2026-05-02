"use client";

import React from "react";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { IconArrowLeft } from "@/components/icons/icons";
import Link from "next/link";

export default function SettingsPage() {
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
            <h1 className="mb-2 text-3xl font-bold text-white">Settings</h1>
            <p className="text-zinc-400">Security and preferences</p>
          </div>

          <Card className="p-6 text-sm text-zinc-400">
            Password change and email notifications are not wired to the API yet. For production, add{" "}
            <code className="text-zinc-200">PUT /shopix/auth/password</code> (protected) and call it from here.
          </Card>
        </div>
      </Container>
    </ProtectedRoute>
  );
}
