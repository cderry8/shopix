import Link from "next/link";
import { Container } from "@/components/layout/container";

export const metadata = {
  title: "Privacy Policy — Shopix",
  description: "How Shopix collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <Container className="max-w-3xl py-12 sm:py-16">
      <p className="text-xs text-zinc-500">Last updated: April 4, 2026</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Privacy Policy</h1>
      <p className="mt-4 text-sm leading-relaxed text-zinc-400">
        Shopix (“we,” “us,” “our”) respects your privacy. This policy explains what we collect when you use{" "}
        <strong className="text-zinc-200">Shopix</strong> (our website and related services), how we use it, and the
        choices you have. If you do not agree, please do not use our services.
      </p>
      <p className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-amber-100/90">
        <strong>Important:</strong> This is a standard template for a small e-commerce business. Laws vary by country
        and change over time. Have a qualified attorney review this text before you rely on it for regulated industries
        or large-scale processing.
      </p>

      <section className="mt-10 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">1. Who we are</h2>
        <p>
          Shopix operates an online store for global customers. For privacy requests, contact us through the{" "}
          <Link href="/contact" className="text-white underline">
            Contact
          </Link>{" "}
          page and include “Privacy” in the subject line.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">2. Information we collect</h2>
        <ul className="list-inside list-disc space-y-2 text-zinc-400">
          <li>
            <strong className="text-zinc-200">Account &amp; contact:</strong> name, email, password (stored securely;
            we do not store plaintext passwords where modern hashing is used).
          </li>
          <li>
            <strong className="text-zinc-200">Orders &amp; delivery:</strong> shipping address, phone number, order
            contents, payment confirmation references from our payment processor (we typically do not store full card
            numbers).
          </li>
          <li>
            <strong className="text-zinc-200">Technical data:</strong> IP address, device/browser type, pages viewed,
            and cookies or similar technologies used for security and basic analytics.
          </li>
          <li>
            <strong className="text-zinc-200">Support messages:</strong> anything you send us by email or contact forms.
          </li>
        </ul>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">3. How we use information</h2>
        <p>We use personal data to:</p>
        <ul className="list-inside list-disc space-y-2 text-zinc-400">
          <li>Process payments, fulfill orders, and provide tracking updates;</li>
          <li>Communicate about your order, security, or policy changes;</li>
          <li>Improve our website, prevent fraud, and comply with law;</li>
          <li>Send marketing only if you have opted in where required.</li>
        </ul>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">4. Dropshipping &amp; partners</h2>
        <p>
          Some orders ship directly from warehouses or suppliers we work with. To deliver your order, we share the
          minimum necessary information (for example name, address, phone, and line items) with those partners. They
          are expected to use data only to fulfill services for us, but their practices are also governed by their own
          policies.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">5. Legal bases (EEA/UK visitors)</h2>
        <p>
          Where GDPR applies, we rely on contract (to fulfill your order), legitimate interests (fraud prevention,
          service improvement), consent (cookies/marketing where required), and legal obligation where applicable.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">6. Your rights</h2>
        <p>
          Depending on where you live, you may have rights to access, correct, delete, or export your data, and to object
          to or restrict certain processing. You may also lodge a complaint with a supervisory authority. Contact us
          first and we will respond within a reasonable time.
        </p>
        <p>
          <strong className="text-zinc-200">California (CCPA/CPRA):</strong> California residents may have additional
          rights to know, delete, and opt out of certain “sales” or “sharing” of personal information. We do not sell
          personal information for money as traditionally defined; if we use advertising technology that qualifies as
          “sharing,” we will provide a clear opt-out where required.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">7. Retention</h2>
        <p>
          We keep order and accounting records as long as needed for legal and dispute resolution purposes, then
          delete or anonymize data when no longer required.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">8. Security</h2>
        <p>
          We use reasonable technical and organizational measures to protect data. No method of transmission over the
          Internet is 100% secure.
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">9. Children</h2>
        <p>Our store is not directed to children under 13 (or the minimum age in your jurisdiction). We do not knowingly collect data from children.</p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">10. International transfers</h2>
        <p>
          If you are outside the country where our servers or partners operate, your data may be processed in other
          countries. Where required, we use appropriate safeguards (such as standard contractual clauses).
        </p>
      </section>

      <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-white">11. Changes</h2>
        <p>
          We may update this policy and will post the new date at the top. Material changes may be communicated by email
          or a site notice where appropriate.
        </p>
      </section>

      <p className="mt-10 text-sm text-zinc-500">
        Questions?{" "}
        <Link href="/contact" className="text-zinc-300 underline">
          Contact us
        </Link>
        .
      </p>
    </Container>
  );
}
