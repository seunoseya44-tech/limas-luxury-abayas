# Limas Luxury Abayas — notes for coding agents

Frontend storefront for limasabayas.com.ng, built from the Bitpan Next.js template (hijab demo).
See `README.md` for setup and the cPanel deployment.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, `output: 'standalone'`, images unoptimised (shared hosting)
- Tailwind CSS v4, configured in CSS at `src/styles/tailwind.css` — there is no `tailwind.config.js`
- Headless UI, Heroicons, Hugeicons, embla-carousel

## Where things live

- `src/brand.ts` — every business detail (WhatsApp, phone, email, socials). Use it; never hard-code contact info.
- `src/data.ts` — the whole catalogue. Edit the `PRODUCTS` / `COLLECTIONS` arrays; types derive from them.
- `src/lib/checkout.ts`, `src/app/(shop)/(other-pages)/checkout/` — checkout builds a WhatsApp order message.
- `src/lib/store.ts` — small client stores; `persist` saves to localStorage (bag, wishlist, last order).
- `src/lib/format.ts` — `formatPrice` (₦). Safe in server and client components.
- `scripts/package-cpanel.mjs` — `npm run package:cpanel` → `deploy/limas-abayas-cpanel.zip`.

## Conventions

- `DESIGN.md` is the design language. Headings use `data-slot="italic"` / `data-slot="dim"` spans.
- `Text` is uppercase by default; use `!normal-case` for body copy.
- Import `Image` from `@/components/image`.
- Only leaf interactive pieces are `'use client'`, and no client component imports from `src/data.ts`.
- Don't invent ratings, review counts or testimonials — the shop has none on the site yet.

## Commands

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm run package:cpanel
```
