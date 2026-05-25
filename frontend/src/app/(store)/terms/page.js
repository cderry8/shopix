import Link from "next/link";
import { Container } from "@/components/layout/container";

export const metadata = {
  title: "Terms of Service — Shopix",
  description: "Terms and conditions for using Shopix and placing orders.",
};

export default function TermsOfServicePage() {
  return (
    <Container className="max-w-3xl py-12 sm:py-16">
      <p className="text-xs text-zinc-500">Last updated: April 4, 2026</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Terms of Service</h1>
      <p className="mt-4 text-sm leading-relaxed text-zinc-400">
        These Terms of Service (“Terms”) govern your use of Shopix’s website, checkout, and related services
        (“Services”). By placing an order or using the Services, you agree to these Terms.
      </p>
      <p className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-amber-100/90">
        <strong>Important:</strong> This is a practical template for a small online store. Have a lawyer adapt it for
        your entity name, jurisdiction, product categories, and consumer laws before treating it as final legal advice.
      </p>

      <section className="mt-10 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">1. The basics</h2>
        <p>
          You must be legally able to enter a contract in your region. You are responsible for providing accurate
          shipping and contact information. We may refuse or cancel orders in cases of suspected fraud, pricing errors,
          or stock issues.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">2. Products &amp; pricing</h2>
        <p>
          We try to display accurate descriptions, images, and prices. Minor variations (such as color on different
          screens) can occur. If we discover a clear error in price or availability after you order, we may cancel the
          order and refund any payment collected.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">3. Dropshipping &amp; fulfillment</h2>
        <p>
          Many items ship directly from our suppliers or logistics partners. That means delivery times can vary by
          product and destination. Title and risk of loss pass according to applicable law and carrier practice once the
          order is handed to the carrier, unless your local consumer rules say otherwise.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">4. Payment</h2>
        <p>
          Online card payments are still being set up. If checkout records your order before payment is live, the order
          remains pending payment and no card is charged. Once payment is enabled, you authorize us and our payment
          partners to charge your selected payment method for the order total, including shipping.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">5. Shipping &amp; tracking</h2>
        <p>
          Estimated delivery windows are estimates, not guarantees. You can track most orders using the order number
          and email you used at checkout on our{" "}
          <Link href="/track" className="text-white underline">
            Track order
          </Link>{" "}
          page. Carrier tracking links, when available, are provided for convenience.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">6. Returns &amp; refunds</h2>
        <p>
          Our goal is a fair process if something arrives damaged, defective, or not as described. Specific return
          windows, who pays return shipping, and restocking rules are described on our{" "}
          <Link href="/faq" className="text-white underline">
            FAQ
          </Link>{" "}
          and may be updated from time to time. Consumer rights in your country may give you additional remedies that
          cannot be waived.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">7. Warranties</h2>
        <p>
          To the maximum extent permitted by law, products are provided as-is except for any manufacturer warranties
          that apply. We disclaim implied warranties where allowed, but some jurisdictions do not allow certain
          disclaimers — in those places, our liability is limited as the law requires.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">8. Limitation of liability</h2>
        <p>
          To the extent permitted by law, Shopix is not liable for indirect, incidental, special, consequential, or
          punitive damages, or for loss of profits or data. Our total liability for a given order is generally limited
          to the amount you paid for that order, except where prohibited by law.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">9. Indemnity</h2>
        <p>
          You agree to defend and indemnify Shopix against claims arising from your misuse of the Services, violation
          of these Terms, or violation of others’ rights, to the extent permitted by law.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">10. Governing law &amp; disputes</h2>
        <p>
          Shopix is operated internationally unless we publish a different registered address on this site. Unless
          mandatory consumer protection rules in your country require otherwise, disputes may be handled under the
          governing law published by Shopix at checkout or in your order confirmation.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">11. Changes</h2>
        <p>
          We may update these Terms. The “Last updated” date will change. Continued use after changes means you accept
          the updated Terms, except where your local law requires a different process.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">12. Contact</h2>
        <p>
          Questions about these Terms? Visit{" "}
          <Link href="/contact" className="text-white underline">
            Contact
          </Link>
          .
        </p>
      </section>

      <p className="mt-10 text-sm text-zinc-500">
        Also read our{" "}
        <Link href="/privacy" className="text-zinc-300 underline">
          Privacy Policy
        </Link>
        .
      </p>
    </Container>
  );
}
