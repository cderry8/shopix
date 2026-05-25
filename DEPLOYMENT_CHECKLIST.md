# Shopix Deployment Checklist

Use this before treating the hosted store as production-ready.

## Hosted URLs

- Frontend: `https://shopix-delta.vercel.app`
- Backend API base: `https://shopix-3gvj.onrender.com/shopix`
- Backend health check: `https://shopix-3gvj.onrender.com/`

## Environment Variables

- Backend on Render:
  - `API_BASE_URL=https://shopix-3gvj.onrender.com/shopix`
  - `CLIENT_ORIGIN=https://shopix-delta.vercel.app`
  - `CORS_ORIGINS=https://shopix-delta.vercel.app`
  - `MONGODB_URI`, `JWT_SECRET`, `SESSION_SECRET`, `ADMIN_REGISTER_SECRET`
  - `TVCMALL_EMAIL`, `TVCMALL_PASSWORD`, `TVCMALL_OPENAPI_BASE`
  - `PAYMENTS_ENABLED=false` while online payment is still being built
- Frontend on Vercel:
  - `NEXT_PUBLIC_API_URL=https://shopix-3gvj.onrender.com/shopix`
  - Leave `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` blank until Stripe checkout is ready

Never commit real secrets. Put live values in Render/Vercel environment settings.

## Payments

- Online card payment is currently marked as still being built.
- Keep `PAYMENTS_ENABLED=false` until Stripe is fully configured and tested.
- Before accepting real customer money, configure `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and
  `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
- Stripe webhook endpoint: `https://shopix-3gvj.onrender.com/shopix/webhooks/stripe`.
- Test `payment_intent.succeeded` and confirm orders only move to `paid` after Stripe succeeds.

## Supplier And Orders

- Keep TVCMall credentials on the backend only.
- Confirm admin TVCMall lookup works from `/admin/products`.
- Place a test order and verify it remains `pending_payment` while payments are disabled.
- After payments are enabled, confirm paid orders are pushed to TVCMall and tracking updates work.

## Security

- Confirm CORS allows only the Vercel frontend and any intentional preview domains.
- Use long random values for `JWT_SECRET`, `SESSION_SECRET`, and `ADMIN_REGISTER_SECRET`.
- Keep `.env` files out of git.
- Rotate any credentials that were previously hardcoded or exposed.

## Store Readiness

- Replace legal template placeholders in Terms and Privacy.
- Confirm products have accurate prices, images, SKUs, and stock status.
- Confirm contact/support email is monitored.
- Run frontend and backend checks before each deploy.
