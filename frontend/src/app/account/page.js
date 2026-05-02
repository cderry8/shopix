"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { User, Mail, ShoppingBag, Heart, Settings, LogOut } from "lucide-react";

export default function AccountPage() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    const userData = localStorage.getItem("shopix_user") || sessionStorage.getItem("shopix_user");

    if (!token || !userData) {
      router.push("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
    } catch (error) {
      console.error("Error parsing user data:", error);
      router.push("/login");
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    // Clear both localStorage and sessionStorage
    localStorage.removeItem("token");
    localStorage.removeItem("shopix_user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("shopix_user");
    router.push("/");
  };

  if (isLoading) {
    return (
      <Container className="py-12">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-white">Loading...</div>
        </div>
      </Container>
    );
  }

  if (!user) {
    return null; // Will redirect to login
  }

  return (
    <Container className="py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">My Account</h1>
          <p className="text-zinc-400">Manage your account settings and preferences</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Profile Card */}
          <div className="md:col-span-1">
            <Card className="p-6">
              <div className="text-center">
                <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white/10 mb-4">
                  <User className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-xl font-semibold text-white mb-1">
                  {user?.fullname || "User"}
                </h2>
                <p className="text-zinc-400 text-sm flex items-center justify-center gap-1">
                  <Mail className="h-4 w-4" />
                  {user?.email || "No email"}
                </p>
              </div>
              
              <Separator className="my-6" />
              
              <div className="space-y-2">
                <Link
                  href="/account/profile"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition text-zinc-300 hover:text-white"
                >
                  <User className="h-5 w-5" />
                  <span className="text-sm">Edit Profile</span>
                </Link>
                <Link
                  href="/account/orders"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition text-zinc-300 hover:text-white"
                >
                  <ShoppingBag className="h-5 w-5" />
                  <span className="text-sm">Order History</span>
                </Link>
                <Link
                  href="/account/wishlist"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition text-zinc-300 hover:text-white"
                >
                  <Heart className="h-5 w-5" />
                  <span className="text-sm">My Wishlist</span>
                </Link>
                <Link
                  href="/account/settings"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition text-zinc-300 hover:text-white"
                >
                  <Settings className="h-5 w-5" />
                  <span className="text-sm">Account Settings</span>
                </Link>
              </div>
              
              <Separator className="my-6" />
              
              <Button
                variant="secondary"
                onClick={handleLogout}
                className="w-full flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </Button>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="md:col-span-2">
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Account Overview</h3>
              
              <div className="grid gap-6">
                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white/5 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-white mb-1">0</div>
                    <div className="text-xs text-zinc-400">Total Orders</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-white mb-1">0</div>
                    <div className="text-xs text-zinc-400">Wishlist Items</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-white mb-1">0</div>
                    <div className="text-xs text-zinc-400">Reviews</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-white mb-1">
                      {new Date().getFullYear()}
                    </div>
                    <div className="text-xs text-zinc-400">Member Since</div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div>
                  <h4 className="text-lg font-medium text-white mb-3">Recent Activity</h4>
                  <div className="bg-white/5 rounded-lg p-6 text-center">
                    <p className="text-zinc-400 mb-4">No recent activity</p>
                    <Link href="/products">
                      <Button variant="secondary" size="sm">
                        Start Shopping
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Account Information */}
                <div>
                  <h4 className="text-lg font-medium text-white mb-3">Account Information</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-zinc-400">Full Name</span>
                      <span className="text-white">{user?.fullname || "Not set"}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-zinc-400">Email Address</span>
                      <span className="text-white">{user?.email || "Not set"}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-zinc-400">Account Status</span>
                      <span className="text-green-400">Active</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-zinc-400">Member Since</span>
                      <span className="text-white">{new Date().toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Container>
  );
}
