# Shopix dropshipping store — deployment checklist

Use this list before you point a real domain at the project. Check every item that applies to your launch.

## Business & compliance

- [ ] **Legal entity** — You operate as a registered business or sole trader where required.
- [ ] **Terms of Service** — Replace placeholders in `frontend/src/app/(store)/terms/page.js` with your company name, country, and jurisdiction; have a lawyer review.
- [ ] **Privacy Policy** — Same for `frontend/src/app/(store)/privacy/page.js`; match your actual data flows (analytics, email tool, CRM).
- [ ] **Returns & refunds** — FAQ (`/faq`) matches what you can actually offer with your supplier.
- [ ] **Dropshipping disclosure** — Checkout and Terms already mention partner fulfillment; keep them accurate.
- [ ] **Product compliance** — Categories you sell (electronics, batteries, etc.) meet import and safety rules in markets you ship to.
- [ ] **Taxes** — Rwanda VAT: set `VAT_RATE` / `VAT_COUNTRIES` on the API; register and remit per RRA rules. Stripe Tax or an adviser for other markets.

## TVCMall (supplier)

- [ ] **Account** — Dropshipping enabled on your TVCMall account (per their docs).
- [ ] **API credentials** — `TVCMALL_EMAIL` and `TVCMALL_PASSWORD` on the **backend** host (and on **Next.js** only if you use `/api/tvcmall`).
- [ ] **Test order** — Place a small real order and confirm it appears in TVCMall batch / order list.
- [ ] **Tracking** — Confirm `tvcmallOrderId` is saved after payment and `/order/Info` returns tracking when the supplier adds it.

## Application hosting

- [ ] **MongoDB** — Production cluster; `MONGODB_URI` set; backups enabled.
- [ ] **Backend** — Node server reachable over HTTPS; `JWT_SECRET` is long and random.
- [ ] **Frontend** — `NEXT_PUBLIC_API_URL` = your API base including `/shopix` (e.g. `https://api.yourdomain.com/shopix`).
- [ ] **CORS** — If API and site are on different origins, allow your storefront origin in backend CORS.
- [ ] **Environment files** — Never commit real secrets; use host env vars or secret manager.

## Payments (production)

- [ ] **Stripe** — `STRIPE_SECRET_KEY` (live), `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (live).
- [ ] **Webhook** — `STRIPE_WEBHOOK_SECRET` from Stripe Dashboard; endpoint URL: `https://<api-host>/shopix/webhooks/stripe`.
- [ ] **Webhook events** — At least `payment_intent.succeeded` enabled.

## Admin & access

- [ ] **Admin user** — Created via `ADMIN_REGISTER_SECRET` + signup, or promoted in the database.
- [ ] **Admin URL** — `/admin` not linked publicly if you want obscurity; still use strong passwords.

## Store experience (customer-ready)

- [ ] **Active products** — At least a few `active` products with correct images, sale vs list price, and SKU for supplier.
- [ ] **Supplier cost** — Optional per product for your margin view in admin; not shown to shoppers.
- [ ] **Deals page** — `/deals` shows items with savings or promo badges.
- [ ] **Track order** — `/track` tested with a real order number + email.
- [ ] **Contact** — `/contact` reaches a monitored inbox.
- [ ] **Images** — `next.config.mjs` `images.remotePatterns` includes every image host you use (or use a single CDN).

## Security & reliability

- [ ] **HTTPS everywhere** — Site and API.
- [ ] **Rate limiting** — Consider rate limits on auth and track endpoints on public API.
- [ ] **Dependencies** — `npm audit` and updates on a schedule.

## After launch

- [ ] **Monitor** — Stripe dashboard, server logs, failed TVCMall pushes (`tvcmallError` on orders in DB).
- [ ] **Customer emails** — Configure `SMTP_*` or `SMTP_URL`, `STORE_PUBLIC_URL`, `SUPPORT_EMAIL`, `SMTP_FROM` so order confirmation emails send after payment (see `backend/env.example`).

---

**Minimum to accept real customer money:** MongoDB + JWT + `NEXT_PUBLIC_API_URL` + Stripe live keys + webhook + HTTPS + lawyer-reviewed Terms & Privacy + tested checkout and fulfillment path.
