# Limas Luxury Abayas — website

Storefront for **Limas Luxury Abayas** (limasabayas.com.ng), built with Next.js 16 (App Router) and Tailwind CSS v4.

Pages: Home · Shop (all products + 5 collections) · Product pages · Search · Wishlist · Bag · Checkout · Order sent · About · Contact.

Ordering works with **no backend**: checkout turns the bag into a WhatsApp message to the shop
(customer details, items, sizes, colours, delivery choice). Payment is by bank transfer, arranged on WhatsApp.
The bag and wishlist are saved in the visitor's browser.

---

## 1. Edit the business details (do this first)

| What | File |
| --- | --- |
| WhatsApp number, phone, email, address, opening hours, Instagram / Facebook links | `src/brand.ts` |
| Products, prices (₦), sizes, colours, collections | `src/data.ts` |
| Product & banner photos | `public/images/limas/` (then point to them in `src/data.ts`) |
| Delivery options | `src/lib/checkout.ts` |
| Site address used for SEO | `.env.production` (`NEXT_PUBLIC_SITE_URL`) |

> The WhatsApp number in `src/brand.ts` must be in international format, digits only, e.g. `2348012345678`.
> The photos in `public/images/hijab/` are template placeholders. Replace them with the shop's own pictures.

## 2. Work on it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## 3. Build the cPanel upload

```bash
npm run package:cpanel
```

This builds the site and creates **`deploy/limas-abayas-cpanel.zip`** (~11 MB).
The zip is a self-contained Next.js server with only the files it needs (about 2,000 files in total,
instead of 10,000+ from a normal `npm install`), so it is gentle on the hosting inode limit.
**No `npm install` is needed on the server.**

## 4. Deploy on Namecheap (cPanel → Setup Node.js App)

1. **Domain**: make sure `limasabayas.com.ng` is added to the hosting (Domains / Addon Domains).
2. **cPanel → Setup Node.js App → Create Application**
   - Node.js version: **20** or newer (22 recommended)
   - Application mode: **Production**
   - Application root: `limasabayas` (a folder in your home directory, *not* inside `public_html`)
   - Application URL: `limasabayas.com.ng`
   - Application startup file: `app.js`
   - Click **Create**, then **Stop App**.
3. **Upload**: cPanel → File Manager → open `~/limasabayas` → Upload `limas-abayas-cpanel.zip`.
4. **One-time install** — cPanel → Terminal, run:

   ```bash
   cd ~/limasabayas && unzip -oq limas-abayas-cpanel.zip && rm -f limas-abayas-cpanel.zip && mkdir -p tmp && touch tmp/restart.txt
   ```

5. Back in **Setup Node.js App**, click **Start App** (or Restart). Visit https://limasabayas.com.ng.

Do **not** click "Run NPM Install" — everything is already in the zip.

### Updating the site later

Make your changes, run `npm run package:cpanel`, upload the new zip to `~/limasabayas`, and run the same
Terminal command from step 4. Then restart the app.

### Troubleshooting

- **503 / app not starting**: check the Node.js version is 20+ and the startup file is `app.js`.
  Logs: `~/limasabayas/stderr.log` (if present) or the "Passenger log" path shown in Setup Node.js App.
- **SSL**: cPanel → SSL/TLS Status → Run AutoSSL for `limasabayas.com.ng`.

---

## Project structure

```
src/brand.ts            business details (one place)
src/data.ts             catalogue: products & collections
src/app/(shop)/         pages
src/components/         UI components
src/lib/                bag, wishlist, checkout, filters
public/images/          photos
scripts/package-cpanel.mjs   builds the cPanel zip
```
