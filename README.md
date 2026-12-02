# Paris Beauty Bar — e-commerce concept

Next.js (App Router) · TypeScript · Tailwind CSS · Lucide icons.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where to edit things
| What | File |
|---|---|
| Brand name, nav, currency, contact details, announcement bar | `lib/site.ts` |
| Products, categories, prices, options, availability, images | `lib/products.ts` |
| Reviews, Instagram tiles, policy pages | `lib/content.ts` |
| Colours / fonts / gradients | `tailwind.config.ts`, `app/globals.css` |
| Brand images | `public/images/` |

## Honest status (read before launch)
- Only **Professional Lash Essentials** is based on supplied material (name + photo). Every item with `placeholder: true` is **sample data** (name, price, stock). Prices are samples too.
- Reviews are placeholders; ratings stay hidden until real ones are entered.
- Instagram section shows supplied photos + "add photo" slots — not a live feed.
- **Checkout is a demo**: `app/api/checkout/route.ts` validates the cart server-side and returns 501 until a payment provider is wired in. No payment/order is ever created.
- **Newsletter** posts to `/api/newsletter`; set `NEWSLETTER_WEBHOOK_URL` to enable. Until then the UI says nothing was saved.
- Contact details and policy pages are labelled placeholders.
- The supplied product photo is small (772px wide). It is upscaled for use here; replace with high-resolution photography for a crisp result.
