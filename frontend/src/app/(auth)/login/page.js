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



export default function LoginPage() {
  const { refresh } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    setRememberMe(e.target.checked);
  };

  const handleGoogleLogin = () => {
    window.location.href = `${getApiBase()}/auth/google`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await api.post("/auth/login", {
        ...formData,
        rememberMe
      });
      
      // Store token and user data
      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem("token", response.data.token);
      storage.setItem("shopix_user", JSON.stringify({
        _id: response.data._id,
        fullname: response.data.fullname,
        email: response.data.email,
        role: response.data.role,
      }));

      refresh();

      // Redirect to account page
      router.push("/account");
    } catch (err) {
      console.error("Login error:", err);
      setError(
        err.response?.data?.message || 
        err.message || 
        "Login failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container className="flex min-h-dvh items-center justify-center py-12">
      <Card className="w-full max-md:mx-4 max-w-md p-8">
        <div className="text-center">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black font-semibold mb-4">
            S
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mt-1 text-sm text-zinc-400">Sign in to your Shopix account</p>
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <Input
            name="email"
            placeholder="Email"
            type="email"
            autoComplete="email"
            required
            value={formData.email}
            onChange={handleChange}
            disabled={isLoading}
          />
          <Input
            name="password"
            placeholder="Password"
            type="password"
            autoComplete="current-password"
            required
            value={formData.password}
            onChange={handleChange}
            disabled={isLoading}
          />

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-zinc-300">
              <input 
                type="checkbox" 
                className="rounded border-white/20 bg-white/5 text-white focus:ring-white/10" 
                checked={rememberMe}
                onChange={handleCheckboxChange}
                disabled={isLoading}
              />
              Remember me
            </label>
            <Link href="/forgot-password" className="text-zinc-300 hover:text-white transition">
              Forgot password?
            </Link>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-black px-2 text-zinc-500">Or continue with</span>
            </div>
          </div>

          <div className="mt-4">
            <Button 
              variant="secondary" 
              className="w-full" 
              type="button" 
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              Continue with Google
            </Button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-zinc-400">
          Don't have an account?{" "}
          <Link href="/signup" className="text-white hover:underline transition">
            Sign up
          </Link>
        </p>
      </Card>
    </Container>
  );
}
