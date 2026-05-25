"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "@/app/api/axios";
import { useAuth } from "@/contexts/auth-context";
import { getApiBase } from "@/lib/api";

import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SignupPage() {
  const { refresh } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleGoogleSignup = () => {
    window.location.href = `${getApiBase()}/auth/google`;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage(null);
    setError(null);

    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match");
    }

    try {

      setLoading(true);

      const res = await api.post("/auth/register", {
        fullname: formData.fullname,
        email: formData.email,
        password: formData.password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
        "shopix_user",
        JSON.stringify({
          _id: res.data._id,
          fullname: res.data.fullname,
          email: res.data.email,
          role: res.data.role,
        }),
      );

      refresh();
      router.push("/products");

      setFormData({
        fullname: "",
        email: "",
        password: "",
        confirmPassword: ""
      });

    } catch (err) {

      console.log("Signup error:", err.response || err);

      setError(
        err.response?.data?.message || "Something went wrong"
      );

    } finally {
      setLoading(false);
    }

  };

  return (
    <Container className="flex min-h-dvh items-center justify-center py-12 overflow-hidden">
      <Card className="w-full max-md:mx-4 max-w-md p-8">

        <div className="text-center">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black font-semibold mb-4">
            S
          </div>

          <h1 className="text-2xl font-semibold tracking-tight">
            Create account
          </h1>

          <p className="mt-1 text-sm text-zinc-400">
            Join Shopix to start shopping
          </p>
          {error && (
            <p className="text-sm mt-2 text-center text-red-500">{error}</p>
          )}

          {/* SUCCESS MESSAGE */}
          {message && (
            <p className="text-sm mt-2 text-center text-green-500">{message}</p>
          )}
        </div>


        <form onSubmit={handleSubmit} className="mt-8 space-y-4">

          <Input
            name="fullname"
            placeholder="Full name"
            autoComplete="name"
            value={formData.fullname}
            onChange={handleChange}
            required
          />

          <Input
            name="email"
            placeholder="Email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <Input
            name="password"
            placeholder="Password"
            type="password"
            autoComplete="new-password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <Input
            name="confirmPassword"
            placeholder="Confirm password"
            type="password"
            autoComplete="new-password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          {/* ERROR MESSAGE */}


          <label className="flex items-start gap-2 text-sm text-zinc-300">
            <input
              type="checkbox"
              className="mt-1 rounded border-white/20 bg-white/5 text-white focus:ring-white/10"
              required
            />

            <span>
              I agree to the{" "}
              <Link href="/terms" className="text-white hover:underline">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-white hover:underline">
                Privacy Policy
              </Link>
            </span>
          </label>

          <Button
            type="submit"
            className="w-full"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create account"}
          </Button>

        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>

            <div className="relative flex justify-center text-xs">
              <span className="bg-black backdrop-blur-3xl px-2 text-zinc-500">
                Or continue with
              </span>
            </div>
          </div>

          <div className="mt-4">
            <Button 
              variant="secondary" 
              className="w-full" 
              type="button" 
              onClick={handleGoogleSignup}
              disabled={loading}
            >
              Continue with Google
            </Button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-zinc-400">
          Already have an account?{" "}
          <Link href="/login" className="text-white hover:underline">
            Sign in
          </Link>
        </p>

      </Card>
    </Container>
  );
}
