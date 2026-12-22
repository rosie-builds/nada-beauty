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

## Photography

All product photographs in this store are real photographs from [Unsplash](https://unsplash.com),
used under the [Unsplash License](https://unsplash.com/license): free for commercial and
non-commercial use, no permission needed. They are downloaded into this repo
(`assets/img/products/`, `assets/img/editorial/`) as webp at 900px and 450px and served from the
repo itself, nothing is hotlinked. Each product photo was chosen to match the product (dropper
bottle for serums, jar for creams, bullet for lipstick, compact for powders, flacon for fragrance)
and photos showing another brand's packaging were rejected. Shade-heavy products (lipstick, lip
oil, cheek cream, highlight balm, eye pencil) use a separate photo per shade; products whose shades
are too close to photograph apart (foundation tint, bronzer) share one photo and rely on the shade
swatches. The same list is rendered in the store at `/credits`.

| File | Product | Photographer | Photo page |
|---|---|---|---|
| `products/amber-milk-edp-1.webp` | amber-milk-edp | [/@simplymersah](https://unsplash.com/@simplymersah) | https://unsplash.com/photos/a-bottle-of-perfume-sitting-on-a-white-cloth-q7zUMO9sDsw |
| `products/amber-milk-edp-2.webp` | amber-milk-edp | [/@msbirgith](https://unsplash.com/@msbirgith) | https://unsplash.com/photos/perfume-bottle-and-cosmetic-jars-nka_sIQpKEU |
| `products/amber-milk-edp-3.webp` | amber-milk-edp | [/@trine](https://unsplash.com/@trine) | https://unsplash.com/photos/amber-glass-bottle-gdUxNykbuZc |
| `products/barrier-milk-spf-1.webp` | barrier-milk-spf | [michela ampolo](https://images.unsplash.com/photo-1763674520528-68bcd439906e) | https://images.unsplash.com/photo-1763674520528-68bcd439906e |
| `products/barrier-milk-spf-2.webp` | barrier-milk-spf | [/@msbirgith](https://unsplash.com/@msbirgith) | https://unsplash.com/photos/a-tube-of-cream-sitting-on-top-of-a-white-plate-4uN0JxJGRQE |
| `products/cloud-cream-1.webp` | cloud-cream | [/@eve__3d](https://unsplash.com/@eve__3d) | https://unsplash.com/photos/a-jar-of-white-cream-on-a-rock-VRnf9ErHwUE |
| `products/cloud-cream-2.webp` | cloud-cream | [/@henrydavisonny](https://unsplash.com/@henrydavisonny) | https://unsplash.com/photos/skincare-cream-serum-eucalyptus-and-fluffy-elements-on-marble-E30Dik5cHO8 |
| `products/cloud-cream-3.webp` | cloud-cream | [/@natinati](https://unsplash.com/@natinati) | https://unsplash.com/photos/person-holding-blue-plastic-container-I-6Ap7JXHq8 |
| `products/dew-veil-serum-1.webp` | dew-veil-serum | [/@msulyman](https://unsplash.com/@msulyman) | https://unsplash.com/photos/a-glass-bottle-with-a-black-top-and-a-silver-cap-gtxxkGEoaBM |
| `products/dew-veil-serum-2.webp` | dew-veil-serum | [/@glotova_content](https://unsplash.com/@glotova_content) | https://unsplash.com/photos/a-close-up-of-a-water-faucet-with-bubbles-ZkZkWq8cxHo |
| `products/dew-veil-serum-3.webp` | dew-veil-serum | [/@ajeetography](https://unsplash.com/@ajeetography) | https://unsplash.com/photos/yellow-liquid-dripping-from-a-glass-pipette-4SgNC6PLAAA |
| `products/fig-salt-edp-1.webp` | fig-salt-edp | [/@scentspiracy](https://unsplash.com/@scentspiracy) | https://unsplash.com/photos/clear-glass-bottle-on-white-table-iDDGJt3veps |
| `products/fig-salt-edp-2.webp` | fig-salt-edp | [/@jweiller](https://unsplash.com/@jweiller) | https://unsplash.com/photos/clear-perfume-bottle-So4eFi-d1nc |
| `products/fig-salt-edp-3.webp` | fig-salt-edp | [/@kierinsightarchives](https://unsplash.com/@kierinsightarchives) | https://unsplash.com/photos/a-clear-glass-perfume-bottle-with-black-cap-j1vg92xdoX4 |
| `products/gentle-cleanse-shampoo-1.webp` | gentle-cleanse-shampoo | [/@joanofarts](https://unsplash.com/@joanofarts) | https://unsplash.com/photos/green-bottle-on-white-table-reEySFadyJQ |
| `products/gentle-cleanse-shampoo-2.webp` | gentle-cleanse-shampoo | [Allison Saeng](https://images.unsplash.com/photo-1763668444855-401b58dceb20) | https://images.unsplash.com/photo-1763668444855-401b58dceb20 |
| `products/gift-ritual-box-1.webp` | gift-ritual-box | [Unsplash](https://unsplash.com) | https://unsplash.com |
| `products/gift-ritual-box-2.webp` | gift-ritual-box | [Aleksandrs Karevs](https://images.unsplash.com/photo-1601049676869-702ea24cfd58) | https://images.unsplash.com/photo-1601049676869-702ea24cfd58 |
| `products/gloss-hair-oil-1.webp` | gloss-hair-oil | [/@kseegars](https://unsplash.com/@kseegars) | https://unsplash.com/photos/clear-glass-bottle-with-orange-liquid-GDSNp1RJyLE |
| `products/gloss-hair-oil-2.webp` | gloss-hair-oil | [NutraSeller Manufacturing](https://images.unsplash.com/photo-1710410815589-dd83514104d0) | https://images.unsplash.com/photo-1710410815589-dd83514104d0 |
| `products/halo-balm-1.webp` | halo-balm | [/@kelsmxdmedia](https://unsplash.com/@kelsmxdmedia) | https://unsplash.com/photos/black-eyeshadow-palette-on-white-table-umcKOxYZleE |
| `products/halo-balm-sh0.webp` | halo-balm | [/@kelsmxdmedia](https://unsplash.com/@kelsmxdmedia) | https://unsplash.com/photos/black-eyeshadow-palette-on-white-table-umcKOxYZleE |
| `products/halo-balm-2.webp` | halo-balm | [/@anevans](https://unsplash.com/@anevans) | https://unsplash.com/photos/a-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-yTo9ng78mlc |
| `products/halo-balm-sh1.webp` | halo-balm | [/@kelsmxdmedia](https://unsplash.com/@kelsmxdmedia) | https://unsplash.com/photos/black-and-silver-makeup-brush-Fwl6PB9Mb5M |
| `products/halo-balm-sh2.webp` | halo-balm | [/@anevans](https://unsplash.com/@anevans) | https://unsplash.com/photos/a-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-dxTR8BboRPA |
| `products/lash-cloud-mascara-1.webp` | lash-cloud-mascara | [Muna AbuDhair](https://images.unsplash.com/photo-1725792826648-95b1e54dee34) | https://images.unsplash.com/photo-1725792826648-95b1e54dee34 |
| `products/lash-cloud-mascara-2.webp` | lash-cloud-mascara | [Aalo Lens](https://images.unsplash.com/photo-1758738880203-8968fb4eda82) | https://images.unsplash.com/photo-1758738880203-8968fb4eda82 |
| `products/liquid-lip-oil-1.webp` | liquid-lip-oil | [/@missswiss](https://unsplash.com/@missswiss) | https://unsplash.com/photos/pink-lipstick-on-pink-surface-QM77NRAFVOg |
| `products/liquid-lip-oil-sh0.webp` | liquid-lip-oil | [/@takuya_n](https://unsplash.com/@takuya_n) | https://unsplash.com/photos/pink-and-black-marker-pen-h-Tibdr9-nI |
| `products/liquid-lip-oil-2.webp` | liquid-lip-oil | [/@kkalerry](https://unsplash.com/@kkalerry) | https://unsplash.com/photos/close-up-of-a-persons-lips-with-glittery-lip-gloss-L6QQGJmHtsY |
| `products/liquid-lip-oil-sh1.webp` | liquid-lip-oil | [/@missswiss](https://unsplash.com/@missswiss) | https://unsplash.com/photos/pink-lipstick-on-pink-surface-QM77NRAFVOg |
| `products/liquid-lip-oil-sh2.webp` | liquid-lip-oil | [/@missswiss](/photos/pink-and-brown-tube-bottles-8rjr0EzI8yk) | /photos/pink-and-brown-tube-bottles-8rjr0EzI8yk |
| `products/liquid-lip-oil-sh3.webp` | liquid-lip-oil | [/@missswiss](https://unsplash.com/@missswiss) | https://unsplash.com/photos/red-and-silver-bottle-with-red-heart-print-RsHTTUlG6lU |
| `products/liquid-lip-oil-sh4.webp` | liquid-lip-oil | [/@missswiss](/photos/pink-and-black-lipstick-and-make-up-brush-L1iTsUBZYDk) | /photos/pink-and-black-lipstick-and-make-up-brush-L1iTsUBZYDk |
| `products/liquid-lip-oil-sh5.webp` | liquid-lip-oil | [/@missswiss](/photos/pink-and-brown-makeup-brush-set-9XLxrws19Cw) | /photos/pink-and-brown-makeup-brush-set-9XLxrws19Cw |
| `products/milk-hand-cream-1.webp` | milk-hand-cream | [/@bharath9110](https://unsplash.com/@bharath9110) | https://unsplash.com/photos/a-white-container-sitting-on-top-of-a-white-box-T3QEVAjPDnU |
| `products/milk-hand-cream-2.webp` | milk-hand-cream | [/@normals](https://unsplash.com/@normals) | https://unsplash.com/photos/a-tube-of-cream-sitting-on-top-of-a-table-Xp0bTCLD07k |
| `products/mineral-salt-soak-1.webp` | mineral-salt-soak | [/@florenciapotter](https://unsplash.com/@florenciapotter) | https://unsplash.com/photos/white-salt-on-glass-jar-UH1ewTC9HTk |
| `products/mineral-salt-soak-2.webp` | mineral-salt-soak | [/@janegonz](https://unsplash.com/@janegonz) | https://unsplash.com/photos/brown-and-black-stones-in-close-up-photography-pFpPRuR4pd4 |
| `products/morning-ritual-set-1.webp` | morning-ritual-set | [ibnu ihza](https://images.unsplash.com/photo-1613803745799-ba6c10aace85) | https://images.unsplash.com/photo-1613803745799-ba6c10aace85 |
| `products/morning-ritual-set-2.webp` | morning-ritual-set | [Aleksandrs Karevs](https://images.unsplash.com/photo-1739980129988-a7529a82a34f) | https://images.unsplash.com/photo-1739980129988-a7529a82a34f |
| `products/neroli-air-edp-1.webp` | neroli-air-edp | [/@msulyman](https://unsplash.com/@msulyman) | https://unsplash.com/photos/a-clear-glass-bottle-with-a-silver-top-MDMrNFnyFQk |
| `products/neroli-air-edp-2.webp` | neroli-air-edp | [/@deannaalys](https://unsplash.com/@deannaalys) | https://unsplash.com/photos/clear-glass-perfume-bottle-on-brown-wooden-table-xQwRvghauaU |
| `products/neroli-air-edp-3.webp` | neroli-air-edp | [/@contentpixie](https://unsplash.com/@contentpixie) | https://unsplash.com/photos/a-bottle-of-cologne-next-to-rocks-and-a-rock--ZaKKlJUoHE |
| `products/night-bloom-oil-1.webp` | night-bloom-oil | [/@elchan](https://unsplash.com/@elchan) | https://unsplash.com/photos/a-bottle-of-perfume-sitting-on-top-of-a-white-cloth-lNXIaQbYuxQ |
| `products/night-bloom-oil-2.webp` | night-bloom-oil | [/@natinati](https://unsplash.com/@natinati) | https://unsplash.com/photos/amber-dropper-bottle-on-stone-block-j7AuEdr36W8 |
| `products/petal-toner-1.webp` | petal-toner | [/@sincerelymedia](https://unsplash.com/@sincerelymedia) | https://unsplash.com/photos/white-plastic-bottle-on-white-table-LtGwgq7r_mc |
| `products/petal-toner-2.webp` | petal-toner | [/@msbirgith](https://unsplash.com/@msbirgith) | https://unsplash.com/photos/a-bottle-of-lotion-on-an-orange-background-gUZv1Fdkfgw |
| `products/rose-clay-mask-1.webp` | rose-clay-mask | [/@msbirgith](https://unsplash.com/@msbirgith) | https://unsplash.com/photos/a-jar-of-cream-sitting-on-top-of-a-table-Pd5JqHgT2Fs |
| `products/rose-clay-mask-2.webp` | rose-clay-mask | [michela ampolo](https://images.unsplash.com/photo-1763674520528-68bcd439906e) | https://images.unsplash.com/photo-1763674520528-68bcd439906e |
| `products/rose-ember-edp-1.webp` | rose-ember-edp | [/@maierfoto](https://unsplash.com/@maierfoto) | https://unsplash.com/photos/pink-and-silver-perfume-bottle-M3PWXjCiRbQ |
| `products/rose-ember-edp-2.webp` | rose-ember-edp | [/@laurachouette](https://unsplash.com/@laurachouette) | https://unsplash.com/photos/a-bottle-of-perfume-sitting-on-top-of-a-white-sheet-LqNbRn2sofo |
| `products/rose-ember-edp-3.webp` | rose-ember-edp | [/@ornarin](https://unsplash.com/@ornarin) | https://unsplash.com/photos/a-glass-vase-with-a-red-liquid-inside-of-it-MqZ-46_4I4Q |
| `products/scalp-dew-mist-1.webp` | scalp-dew-mist | [/@switch_dtp_fotografie](https://unsplash.com/@switch_dtp_fotografie) | https://unsplash.com/photos/a-spray-bottle-on-a-table-with-a-blurry-background-MHrmbMQ8DJ8 |
| `products/scalp-dew-mist-2.webp` | scalp-dew-mist | [NutraSeller Manufacturing](https://images.unsplash.com/photo-1710410815589-dd83514104d0) | https://images.unsplash.com/photo-1710410815589-dd83514104d0 |
| `products/second-skin-tint-1.webp` | second-skin-tint | [Content Pixie](https://images.unsplash.com/photo-1603401712778-ab0575182f12) | https://images.unsplash.com/photo-1603401712778-ab0575182f12 |
| `products/second-skin-tint-2.webp` | second-skin-tint | [Liubov Ilchuk](https://images.unsplash.com/photo-1585652757141-8837d676fac8) | https://images.unsplash.com/photo-1585652757141-8837d676fac8 |
| `products/silk-body-oil-1.webp` | silk-body-oil | [Getty Images](https://images.unsplash.com/photo-1748543668676-ea8241cb3886) | https://images.unsplash.com/photo-1748543668676-ea8241cb3886 |
| `products/silk-body-oil-2.webp` | silk-body-oil | [/@naasnahas](https://unsplash.com/@naasnahas) | https://unsplash.com/photos/a-bottle-of-oil-sitting-on-top-of-a-table-S90LSxOB1HA |
| `products/silk-body-oil-3.webp` | silk-body-oil | [/@limone](https://unsplash.com/@limone) | https://unsplash.com/photos/glass-bottle-with-oil-and-flowers-VJ0uGW3p_EU |
| `products/silk-cheek-cream-1.webp` | silk-cheek-cream | [/@joannakosinska](https://unsplash.com/@joannakosinska) | https://unsplash.com/photos/brown-makeup-brush-in-front-pink-powder-on-glass-case-mVdzV_HTyH4 |
| `products/silk-cheek-cream-sh0.webp` | silk-cheek-cream | [/@laurachouette](https://unsplash.com/@laurachouette) | https://unsplash.com/photos/black-make-up-palette-on-white-textile-i3KR4ZoXI9M |
| `products/silk-cheek-cream-2.webp` | silk-cheek-cream | [NutraSeller Manufacturing](https://images.unsplash.com/photo-1710410815589-dd83514104d0) | https://images.unsplash.com/photo-1710410815589-dd83514104d0 |
| `products/silk-cheek-cream-sh1.webp` | silk-cheek-cream | [/@shamblenstudios](/photos/pink-and-brown-makeup-brush-set-xwM61TPMlYk) | /photos/pink-and-brown-makeup-brush-set-xwM61TPMlYk |
| `products/silk-cheek-cream-sh2.webp` | silk-cheek-cream | [Alejandra Ríos](https://images.unsplash.com/photo-1653784097013-786a8965ea3b) | https://images.unsplash.com/photo-1653784097013-786a8965ea3b |
| `products/silk-cheek-cream-sh3.webp` | silk-cheek-cream | [/@createandmakeup](https://unsplash.com/@createandmakeup) | https://unsplash.com/photos/black-and-red-square-frame-EyrjiJAwLjQ |
| `products/silk-cheek-cream-sh4.webp` | silk-cheek-cream | [/@melanfolia](https://unsplash.com/@melanfolia) | https://unsplash.com/photos/eight-round-silver-coins-on-white-surface-cWa1_mght10 |
| `products/soft-focus-balm-1.webp` | soft-focus-balm | [/@crystalweed](https://unsplash.com/@crystalweed) | https://unsplash.com/photos/a-hand-holding-a-cup-of-tea-olahtaNsblw |
| `products/soft-focus-balm-2.webp` | soft-focus-balm | [/@leannacushman](https://unsplash.com/@leannacushman) | https://unsplash.com/photos/two-small-white-bowls-sitting-next-to-each-other-zDBGwtbtLOA |
| `products/soft-focus-balm-3.webp` | soft-focus-balm | [/@plantadea](https://unsplash.com/@plantadea) | https://unsplash.com/photos/a-jar-of-cream-sitting-on-top-of-a-white-towel-lZqeFwqlTLA |
| `products/softline-pencil-1.webp` | softline-pencil | [Unsplash](https://unsplash.com) | https://unsplash.com |
| `products/softline-pencil-sh0.webp` | softline-pencil | [/@klim11](https://unsplash.com/@klim11) | https://unsplash.com/photos/black-pencil-on-white-surface-1r0aLUYxUH0 |
| `products/softline-pencil-2.webp` | softline-pencil | [/@klim11](https://unsplash.com/@klim11) | https://unsplash.com/photos/black-pencil-on-white-surface-fBOqMTHK9aM |
| `products/softline-pencil-sh1.webp` | softline-pencil | [Unsplash](https://unsplash.com) | https://unsplash.com |
| `products/softline-pencil-sh2.webp` | softline-pencil | [Unsplash](https://unsplash.com) | https://unsplash.com |
| `products/softline-pencil-sh3.webp` | softline-pencil | [Unsplash](https://unsplash.com) | https://unsplash.com |
| `products/sugar-veil-scrub-1.webp` | sugar-veil-scrub | [/@zoshuacolah](https://unsplash.com/@zoshuacolah) | https://unsplash.com/photos/a-glass-jar-filled-with-white-granular-sugar-AQv1UhsnkqE |
| `products/sugar-veil-scrub-2.webp` | sugar-veil-scrub | [/@davidkristianto](https://unsplash.com/@davidkristianto) | https://unsplash.com/photos/shaved-ice-dessert-in-a-bowl-with-a-spoon-WKykypaaq_A |
| `products/sugar-veil-scrub-3.webp` | sugar-veil-scrub | [/@catgauthier](https://unsplash.com/@catgauthier) | https://unsplash.com/photos/a-table-topped-with-jars-filled-with-different-types-of-items-0BDXcx0Q2fc |
| `products/sunlit-bronzer-1.webp` | sunlit-bronzer | [Curated Lifestyle](https://images.unsplash.com/photo-1748543668646-e81cda0890f3) | https://images.unsplash.com/photo-1748543668646-e81cda0890f3 |
| `products/sunlit-bronzer-2.webp` | sunlit-bronzer | [/@anevans](https://unsplash.com/@anevans) | https://unsplash.com/photos/a-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-compact-dxTR8BboRPA |
| `products/velvet-blur-lipstick-1.webp` | velvet-blur-lipstick | [/@jenvazquezmedia](https://unsplash.com/@jenvazquezmedia) | https://unsplash.com/photos/a-silver-tube-of-rose-colored-lipstick-yDtWsWGAN6U |
| `products/velvet-blur-lipstick-sh0.webp` | velvet-blur-lipstick | [/@createandmakeup](https://unsplash.com/@createandmakeup) | https://unsplash.com/photos/red-lipstick-on-white-surface-NnsqpLjiA94 |
| `products/velvet-blur-lipstick-2.webp` | velvet-blur-lipstick | [/@binkievitz](https://unsplash.com/@binkievitz) | https://unsplash.com/photos/glossy-lips-with-white-teeth-LrXd_-dgwbk |
| `products/velvet-blur-lipstick-sh1.webp` | velvet-blur-lipstick | [/@jccards](https://unsplash.com/@jccards) | https://unsplash.com/photos/five-assorted-color-lipsticks-mzstXkKH8DI |
| `products/velvet-blur-lipstick-3.webp` | velvet-blur-lipstick | [/@shamblenstudios](https://unsplash.com/@shamblenstudios) | https://unsplash.com/photos/pink-and-brown-makeup-brush-set-xwM61TPMlYk |
| `products/velvet-blur-lipstick-sh2.webp` | velvet-blur-lipstick | [/@earthtokarly](https://unsplash.com/@earthtokarly) | https://unsplash.com/photos/beige-becca-lipstick-jaV6cvSEqao |
| `products/velvet-blur-lipstick-sh3.webp` | velvet-blur-lipstick | [/@earthtokarly](https://unsplash.com/@earthtokarly) | https://unsplash.com/photos/red-lipstick-and-red-lipstick-t-mgZnfCvrg |
| `products/velvet-blur-lipstick-sh4.webp` | velvet-blur-lipstick | [/@qasimmalick](https://unsplash.com/@qasimmalick) | https://unsplash.com/photos/red-lipstick-on-red-surface-Yh9FrbN5Bts |
| `products/velvet-blur-lipstick-sh5.webp` | velvet-blur-lipstick | [/@anastasia3385437](https://unsplash.com/@anastasia3385437) | https://unsplash.com/photos/red-lipstick-on-white-textile-hTRmdSd9RKU |
| `products/velvet-blur-lipstick-sh6.webp` | velvet-blur-lipstick | [/@mehmetalituran](https://unsplash.com/@mehmetalituran) | https://unsplash.com/photos/a-red-lipstick-sitting-on-top-of-a-table-qJTqZFjL95c |
| `products/velvet-blur-lipstick-sh7.webp` | velvet-blur-lipstick | [Unsplash](https://unsplash.com) | https://unsplash.com |
| `products/weightless-conditioner-1.webp` | weightless-conditioner | [Aleksandrs Karevs](https://images.unsplash.com/photo-1739980129988-a7529a82a34f) | https://images.unsplash.com/photo-1739980129988-a7529a82a34f |
| `products/weightless-conditioner-2.webp` | weightless-conditioner | [Taylor Beach](https://images.unsplash.com/photo-1631729371254-42c2892f0e6e) | https://images.unsplash.com/photo-1631729371254-42c2892f0e6e |
| `products/whipped-body-butter-1.webp` | whipped-body-butter | [/@ohleighann](https://unsplash.com/@ohleighann) | https://unsplash.com/photos/a-hand-holding-a-jar-of-whipped-cream-lIi4yy4_vN8 |
| `products/whipped-body-butter-2.webp` | whipped-body-butter | [Allison Saeng](https://images.unsplash.com/photo-1763668444855-401b58dceb20) | https://images.unsplash.com/photo-1763668444855-401b58dceb20 |
| `editorial/ed1.webp` | editorial | [/@missswiss](https://unsplash.com/@missswiss) | https://unsplash.com/photos/lipstick-smears-in-four-shades-crSkE1CKQL0 |
| `editorial/ed2.webp` | editorial | [/@mariolagr](https://unsplash.com/@mariolagr) | https://unsplash.com/photos/abstract-swirling-red-and-black-patterns-zG0FG4Pg5NM |
| `editorial/ed3.webp` | editorial | [/@kairika](https://unsplash.com/@kairika) | https://unsplash.com/photos/a-close-up-of-a-sandy-beach-with-tracks-in-the-sand-Z-3eKO9s2xU |
