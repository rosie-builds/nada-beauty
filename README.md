# NĀDA — beauty store PWA

A working cosmetics storefront built as a portfolio piece: catalogue, filters, product pages with shade and size variants, cart, coupons, checkout, wishlist, account, and a studio dashboard that is only reachable by typing `/admin`.

**Live:** https://nada-beauty.vercel.app
**Studio:** https://nada-beauty.vercel.app/admin (no link anywhere in the site)

NĀDA is a fictional brand. Products, prices, shades, orders and the "customer" are sample data; no payment is taken and nothing leaves the browser.

## What is in it

- **Catalogue** — 30 products across six categories (skin, colour, fragrance, body, hair, sets), bilingual names, notes and how-to copy, shade variants for every colour product, size variants with their own prices.
- **Shop** — category chips, price and concern filters, instant search, four sort orders, live result count.
- **Product page** — gallery with three generated views, shade swatches, size picker, quantity, accordion details, "pairs with" row.
- **Cart** — line editing, free-shipping progress, coupon field (`GLOW10`, `NADA20`, `FREESHIP`, `RITUAL15`).
- **Checkout** — three steps (contact, delivery, payment) with validation, delivery methods, demo card fields, order number and a stored order.
- **Account** — local sign-in, order history with statuses, wishlist.
- **Studio at `/admin`** — order list with status changes, revenue and low-stock counters, product create/edit/delete into a trash bin with restore, coupon usage.
- **Build your ritual** — pick any three products and the set takes 15%.
- **Bilingual** — English first, full Arabic RTL with El Messiri, remembered per browser.
- **Light and dark** — remembered per browser, respects `prefers-color-scheme` on first visit.
- **PWA** — manifest, service worker with offline shell, installable, icons.

## Stack

Vanilla ES modules, no build step. One CSS file, one router, small page modules. State (cart, wishlist, orders, catalogue edits, language, theme) lives in `localStorage` under `nada.store.v2`, so the store is fully working without a backend — checkout creates a real order object that the studio reads.

```
index.html            shell + fonts
assets/css/app.css    design system, layout, motion, RTL
assets/js/app.js      router, event delegation, motion
assets/js/store.js    state, cart, coupons, orders, admin CRUD
assets/js/art.js      vector product renders (SVG, generated per product)
assets/js/ui/*        home, shop, product, cart, account, admin
assets/js/data/*      catalogue + bilingual strings
sw.js, manifest.webmanifest, vercel.json
```

Every product image is drawn as SVG at runtime from the product's shape and colour — no photography, no stock, no external image requests. Fonts come from Google Fonts (Fraunces, Manrope, El Messiri).

## Run locally

```
npx serve .        # or: python3 -m http.server
```

The router uses real paths (`/shop`, `/product/<slug>`, `/admin`), so serve with SPA fallback; on Vercel `vercel.json` rewrites everything to `index.html`.

## Screenshots

Desktop and mobile captures are in [`screenshots/`](screenshots).

| | |
|---|---|
| ![Home](screenshots/desktop-home.png) | ![Shop](screenshots/desktop-shop.png) |
| ![Product](screenshots/desktop-product.png) | ![Studio](screenshots/desktop-admin.png) |
| ![Dark](screenshots/desktop-dark.png) | ![Arabic](screenshots/desktop-arabic.png) |
| ![Mobile home](screenshots/mobile-home.png) | ![Mobile shop](screenshots/mobile-shop.png) |

## Notes

- The brand, the products and the copy are invented for this demo. There are no client names, no certifications and no performance claims.
- Payments are a demo form; no card data is sent anywhere and nothing is charged.
- Product art, logo and icons are original vector work generated in this repo.
