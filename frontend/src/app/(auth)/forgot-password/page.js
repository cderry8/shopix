"use client";

import React, { useState } from "react";
import Link from "next/link";
import api from "@/app/api/axios";

import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";


export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError("");
    setSent(false);

    try {
      await api.post("/auth/forgot-password", { email });
      setSent(true);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Could not send reset link");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container className="flex min-h-dvh items-center justify-center py-12">
      <Card className="w-full max-md:mx-4 max-w-md p-8">
        <div className="text-center">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black font-semibold mb-4">
            S
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Reset password</h1>
          <p className="mt-1 text-sm text-zinc-400">Enter your email to receive a reset link</p>
        </div>

        {error ? (
          <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        ) : null}

        {sent ? (
          <div className="mt-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm">
            If the email exists, a reset link has been sent.
          </div>
        ) : null}

        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <Input
            placeholder="Email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={submitting}
          />
          <Button className="w-full" disabled={submitting}>
            {submitting ? "Sending..." : "Send reset link"}
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-zinc-400">
          <Link href="/login" className="text-white hover:underline transition">
            Back to sign in
          </Link>
        </p>

        <div className="mt-4 text-xs text-zinc-500 text-center">A reset link will be sent if the email exists.</div>
      </Card>
    </Container>
  );
}
