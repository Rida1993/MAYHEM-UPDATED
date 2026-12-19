# My Store — Next.js + Medusa.js (Cash on Delivery, no online payments)

A 5-product e-commerce package: Medusa.js handles products/orders/inventory,
Next.js is the custom Samsung-style storefront. No Stripe, no card gateway —
checkout completes as Cash on Delivery via Medusa's built-in manual payment provider.

## Structure

```
my-store-backend/     → Medusa.js (products, orders, admin dashboard)
my-store-frontend/    → Next.js storefront (Tailwind + Framer Motion)
```

## 1. Backend setup (Medusa)

```bash
cd my-store-backend
npm install
cp .env.example .env
npx medusa develop
```

- Admin dashboard: http://localhost:7001
- API: http://localhost:9000

On first run, go to the admin dashboard and:
1. Create your region (e.g. Pakistan, currency PKR) and set **payment provider = "manual"** and **fulfillment provider = "manual"**.
2. Add your 5 products with images, prices, and variants.
3. Add a shipping option (flat rate is simplest — e.g. "Standard Delivery — Rs. 200" or free).

Orders placed on the storefront will show up in the admin as "payment awaiting" —
mark them "captured" once you've collected cash on delivery.

## 2. Frontend setup (Next.js)

```bash
cd my-store-frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Visit http://localhost:3000

## How checkout works (no payment gateway)

1. Customer adds items to cart (stored via Medusa cart API, persisted in `localStorage` by cart ID).
2. At `/checkout`, customer fills in name, phone, and delivery address — no card fields.
3. On submit, the app calls Medusa's cart completion using the `manual` payment provider — this finalizes the order without touching any card processor.
4. Order appears in your Medusa admin as a normal order awaiting cash payment on delivery.

## Deployment

| Piece | Where | Notes |
|---|---|---|
| Medusa backend | Railway / Render | needs Postgres + Redis add-ons |
| Next.js frontend | Vercel | set `NEXT_PUBLIC_MEDUSA_BACKEND_URL` to your deployed backend URL |

## Next steps you may want

- Add an order-confirmation email/SMS (e.g. via a Medusa subscriber + Twilio/SMTP) since there's no payment receipt email to rely on.
- Add basic phone number validation on the checkout form.
- Style pass: swap placeholder colors/fonts in `tailwind.config.ts` and `app/globals.css` to match brand.
