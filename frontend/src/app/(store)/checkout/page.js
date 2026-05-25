"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/components/store/cart-context";
import { formatCurrency } from "@/data/products";
import { getApiBase } from "@/lib/api";
import { stripePromise } from "@/components/store/checkout-payment";

function Field({ label, children }) {
  return (
    <div className="space-y-2">
      <div className="text-xs text-zinc-400">{label}</div>
      {children}
    </div>
  );
}

export default function CheckoutPage() {
  const cart = useCart();
  const router = useRouter();

  const [firstName, setFirstName] = useState("Alex");
  const [lastName, setLastName] = useState("Morgan");
  const [email, setEmail] = useState("alex.morgan@example.com");
  const [phone, setPhone] = useState("+1 415 555 0198");
  const [line1, setLine1] = useState("425 Market Street");
  const [line2, setLine2] = useState("");
  const [city, setCity] = useState("San Francisco");
  const [postalCode, setPostalCode] = useState("94105");
  const [country, setCountry] = useState("US");
  const [state, setState] = useState("CA");

  const [submitError, setSubmitError] = useState("");
  const [placing, setPlacing] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [totals, setTotals] = useState({
    subtotal: 0,
    shipping: 0,
    total: 0,
  });
  const paymentsReady = Boolean(stripePromise);

  useEffect(() => {
    const subtotal = cart.subtotal;
    if (subtotal <= 0) {
      setTotals({
        subtotal: 0,
        shipping: 0,
        total: 0,
      });
      return;
    }

    const shipping = subtotal > 200 ? 0 : 12;
    setTotals({
      subtotal,
      shipping,
      total: subtotal + shipping,
    });
  }, [cart.subtotal]);

  let userId;
  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem("shopix_user") || sessionStorage.getItem("shopix_user");
      if (raw) userId = JSON.parse(raw)._id;
    } catch {
      /* ignore */
    }
  }

  async function createOrder() {
    setSubmitError("");
    if (cart.lines.length === 0) {
      setSubmitError("Your cart is empty.");
      return;
    }
    if (!email.trim() || !line1.trim() || !city.trim() || !country.trim()) {
      setSubmitError("Please fill email, address, city, and country.");
      return;
    }
    if (!agreeTerms) {
      setSubmitError("Please agree to the Terms of Service and Privacy Policy to continue.");
      return;
    }

    setPlacing(true);
    try {
      const res = await fetch(`${getApiBase()}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: cart.lines.map((l) => ({ id: l.id, quantity: l.quantity })),
          email: email.trim(),
          customerName: `${firstName} ${lastName}`.trim(),
          phone: phone.trim(),
          shippingAddress: {
            line1: line1.trim(),
            line2: line2.trim(),
            city: city.trim(),
            state: state.trim(),
            postalCode: postalCode.trim(),
            country: country.trim(),
          },
          userId,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Could not create order");
      }

      const { clientSecret: secret, orderNumber: num, paymentUnavailable } = data.data;

      if (paymentUnavailable || !secret || !paymentsReady) {
        localStorage.setItem(
          "shopix:payment-session",
          JSON.stringify({
            orderNumber: num,
            paymentUnavailable: true,
            message: data.message || "Online payments are still being set up. No payment has been taken.",
            createdAt: Date.now(),
          }),
        );
        cart.clear();
        router.push(`/payment?order=${encodeURIComponent(num)}&status=unavailable`);
      } else {
        localStorage.setItem(
          "shopix:payment-session",
          JSON.stringify({
            orderNumber: num,
            clientSecret: secret,
            createdAt: Date.now(),
          }),
        );
        router.push(`/payment?order=${encodeURIComponent(num)}`);
      }
    } catch (e) {
      setSubmitError(e.message || "Something went wrong");
    } finally {
      setPlacing(false);
    }
  }

  return (
    <Container className="py-12 sm:py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-zinc-400">Checkout</div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Checkout</h1>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">
            {paymentsReady
              ? "Prices in USD. You will get a confirmation email with your purchase code."
              : "Prices in USD. Online payments are still being set up, so no card will be charged yet."}
          </p>
        </div>
        <Link href="/cart">
          <Button variant="secondary">Back to cart</Button>
        </Link>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_380px]">
        <Card className="border-white/10 bg-white/3 p-6 shadow-xl shadow-black/20 backdrop-blur-sm">
              <div className="text-lg font-semibold">Customer information</div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="First name">
                  <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Alex" />
                </Field>
                <Field label="Last name">
                  <Input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Morgan" />
                </Field>
                <Field label="Email">
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    type="email"
                    required
                  />
                </Field>
                <Field label="Phone">
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 415 555 0198" />
                </Field>
              </div>

              <div className="mt-8 text-lg font-semibold">Shipping address</div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Street address">
                  <Input value={line1} onChange={(e) => setLine1(e.target.value)} placeholder="425 Market Street" />
                </Field>
                <Field label="Apartment / suite">
                  <Input value={line2} onChange={(e) => setLine2(e.target.value)} placeholder="Optional" />
                </Field>
                <Field label="City">
                  <Input value={city} onChange={(e) => setCity(e.target.value)} placeholder="San Francisco" />
                </Field>
                <Field label="Postal code">
                  <Input value={postalCode} onChange={(e) => setPostalCode(e.target.value)} placeholder="Optional" />
                </Field>
                <Field label="Country (code)">
                  <Input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="US" />
                </Field>
                <Field label="Province / district">
                  <Input value={state} onChange={(e) => setState(e.target.value)} placeholder="CA" />
                </Field>
              </div>

              <div className="mt-8 rounded-3xl border border-violet-500/20 bg-linear-to-br from-violet-500/10 to-cyan-500/5 p-5">
                <div className="text-sm font-semibold">Payment</div>
                <p className="mt-2 text-sm text-zinc-400">
                  {paymentsReady
                    ? "Card details are processed securely on the next step."
                    : "Online payments are still being set up. You can submit order details, but no card will be charged yet."}
                </p>
              </div>

              <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm text-zinc-300">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-white/20 bg-white/5"
                />
                <span>
                  I agree to the{" "}
                  <Link href="/terms" className="text-white underline hover:no-underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-white underline hover:no-underline">
                    Privacy Policy
                  </Link>
                  . I understand items may ship directly from fulfillment partners.
                </span>
              </label>

              {submitError ? <div className="mt-4 text-sm text-red-400">{submitError}</div> : null}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button className="w-full sm:w-auto" size="lg" onClick={createOrder} disabled={placing}>
                  {placing ? "Creating order..." : paymentsReady ? "Continue to payment" : "Submit order details"}
                </Button>
                <Link href="/products" className="w-full sm:w-auto">
                  <Button className="w-full" size="lg" variant="secondary">
                    Keep shopping
                  </Button>
                </Link>
              </div>
        </Card>

        <Card className="sticky top-24 h-fit border-white/10 bg-white/4 p-6 shadow-lg shadow-violet-900/10 backdrop-blur-md">
          <div className="text-lg font-semibold">Order summary</div>
          <div className="mt-4 space-y-3 text-sm">
            {cart.lines.length === 0 ? (
              <div className="text-zinc-400">Your cart is empty.</div>
            ) : (
              cart.lines.map((l) => (
                <div key={l.id} className="flex items-center justify-between gap-4">
                  <div className="text-zinc-300">
                    {l.title} <span className="text-zinc-500">× {l.quantity}</span>
                  </div>
                  <div className="text-zinc-200">{formatCurrency(l.price * l.quantity)}</div>
                </div>
              ))
            )}
            <Separator />
            <div className="flex items-center justify-between">
              <div className="text-zinc-400">Subtotal</div>
              <div>{formatCurrency(totals.subtotal)}</div>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-zinc-400">Shipping estimate</div>
              <div>{totals.shipping === 0 && totals.subtotal > 0 ? "Free" : formatCurrency(totals.shipping)}</div>
            </div>
            <Separator />
            <div className="flex items-center justify-between text-base font-semibold">
              <div>Total</div>
              <div>{formatCurrency(totals.total)}</div>
            </div>
            <p className="text-xs leading-relaxed text-zinc-500">Prices in USD.</p>
          </div>
        </Card>
      </div>
    </Container>
  );
}
