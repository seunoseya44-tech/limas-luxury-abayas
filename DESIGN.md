---
version: alpha
name: bitpan
colors:
  zinc-50: "oklch(98.5% 0 0)"
  zinc-100: "oklch(96.7% 0.001 286.375)"
  zinc-200: "oklch(92% 0.004 286.32)"
  zinc-300: "oklch(87.1% 0.006 286.286)"
  zinc-400: "oklch(70.5% 0.015 286.067)"
  zinc-500: "oklch(55.2% 0.016 285.938)"
  zinc-600: "oklch(44.2% 0.017 285.786)"
  zinc-700: "oklch(37% 0.013 285.805)"
  zinc-800: "oklch(27.4% 0.006 286.033)"
  zinc-900: "oklch(21% 0.006 285.885)"
  zinc-950: "oklch(14.1% 0.005 285.823)"
  page: "rgb(255, 255, 255)"
  lime-ground: "#ECFF9F"
  destructive: "oklch(57.7% 0.245 27.325)"
  star: "oklch(85.2% 0.199 91.936)"
typography:
  heading:
    fontFamily: DM Sans
    fontSize: "40px"
    fontWeight: 500
    lineHeight: 1
  heading-large:
    fontFamily: DM Sans
    fontSize: "48px"
    fontWeight: 500
    lineHeight: 1
  title:
    fontFamily: DM Sans
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.6
  accent:
    fontFamily: Playfair Display
    fontStyle: italic
    fontWeight: 400
  body:
    fontFamily: DM Sans
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.7143
  caption:
    fontFamily: DM Sans
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.3333
rounded:
  chip: "6px"
  card: "8px"
  dialog: "16px"
  pill: "9999px"
omitted:
  - section: spacing
    reason: "Tailwind's default 4px scale; the rules for using it are under Layout & Spacing"
  - section: components
    reason: "Each component's look lives in its file under src/components; the rules are under Components"
---

# Design language

Read this before adding or changing anything a visitor sees, and build in it.
The stylesheet is `src/styles/tailwind.css`, and it defines no colour: its
`@theme` holds only the two font stacks, beside the `container` utilities and
the focus ring. Every colour is Tailwind's own, mostly the `zinc` scale, so the
front matter above is copied by hand from `node_modules/tailwindcss/theme.css`
(the zinc steps, `red-600`, `yellow-400`), and the type and radius values from
the classes that draw them. `lime-ground` is the one value written inside
components (`hero-section-2.tsx`, `feature-section-5.tsx`, `opengraph-image.tsx`).
The fonts load in `src/app/layout.tsx`. When you change a font stack or the
focus ring in the CSS, or a value above, change this file in the same commit.
Below, after the Overview, are the rules for using the values in twelve
sections — the first seven are what a component needs to look right, the last
five what a page needs to not look templated — then the Do's and Don'ts.

## Overview

A shop where the photograph is the colour. The page is white and the ink is
`zinc`, with one acid-lime ground (`#ECFF9F`) behind the skincare hero and one
feature block. Nothing else is tinted. Text is small and set in capitals, 14px
`DM Sans`, so a heading carries the page: a two-line statement whose first line
is quiet and whose second is a Playfair Display italic, tight on its leading.
The call to action is a thin outlined pill, or a solid near-black pill; a
product card is a plain photograph with a pill for its brand and a round white
glyph for its cart. Panels are square and flat, images are barely rounded.
Sections sit 80px to 160px apart and breathe; the page is mostly white space.

The voice is a considered shopkeeper, short and a little formal, who names the
material and the use — "Minimalist design, easy to coordinate, suitable for many
body shapes.", "Clean, Beyond Reproach Skincare.", "The fabric is comfortable to
wear in any season of the year." When you replace the demo copy, write your own
shop's voice and keep it in every new string.

## Colors

- **One scale: Tailwind's `zinc`**, unmodified. Surfaces `bg-white`, a tinted
  well `bg-zinc-50` or `bg-zinc-100`, a quiet chip on a photograph `bg-white`.
- **Ink:** headings and strong text `text-zinc-900` or `text-zinc-950`; body and
  meta `text-zinc-500` (a card's colour line, a caption, a label); a nav link
  `text-zinc-600`. `zinc-400` and `zinc-300` are under 3:1 on white, so they
  draw icons, rules and the dim half of a heading (ADR 0002) and never carry
  words a visitor must read.
- **Lines:** `border-zinc-200` for a hairline, `border-zinc-950` or
  `border-zinc-900` for an outlined control, `Divider` between sections of a
  page.
- **The call to action is ink, not colour.** `Button` is `dark/zinc` (a near-black
  fill) by default, `outline` for the secondary action, `plain` for a quiet one.
  The other named colours in `button.tsx` (`indigo`, `rose`, …) come from the
  Catalyst kit and are not the brand; do not reach for one.
- **Lime is a ground, not an accent.** `bg-[#ECFF9F]` backs `HeroSection2` and
  `FeatureSection5`; it is allowed there and nowhere else, and it never colours
  text or a button. A new tinted block takes `bg-zinc-50`.
- **Red means an error:** `text-red-600` for a message (`ErrorMessage`,
  `FormError`), `data-invalid:border-red-500` on a field, `bg-red-600` on the
  error toast.
- **A rating star is `text-yellow-400`**, its empty half `text-zinc-200`. The
  pair is 1.24:1 on purpose (ADR 0002); the number beside it carries the score
  for a screen reader.
- **Overlays:** the drawer and dialog backdrop is `bg-slate-900/50`; text over a
  photograph sits on `bg-black/30`.
- **Colours by hand in the source:** the lime above, the card brand's `#224DBA`
  and its white mark in the order pages, the `rgb(0 0 0/0.18)` shadow of
  `ProductActionBar`, and `og-card.tsx` / `opengraph-image.tsx`, which are
  images and cannot read a class. Any other hex is a finding.

## light-dark

Dark mode is off. `src/styles/tailwind.css` remaps the `dark` variant to
`[data-theme=not-yet]`, which nothing sets, so every `dark:` class in the tree
(27 files, inherited from Catalyst) is inert. There is no theme switch, no
saved choice and no head script; the site is light.

**A new class string carries no `dark:` partner.** Writing one does nothing and
suggests a mode that does not exist. Leave the inherited ones as they are.
Turning dark on is a project of its own: re-point the variant, paint the ground
in `layout.tsx`, and audit every surface; until then it stays off.

## Typography

- **Two faces, loaded by `next/font/google` in `layout.tsx`.** DM Sans
  (weights 400–700) is the one sans, bound to `--font-sans`; Playfair Display
  italic 400 is bound to `--font-serif`. `@theme` binds each by family *name*
  (`'DM sans'`, `'Playfair Display'`), not by the `--font-dm-sans` /
  `--font-playfair-display` variables `layout.tsx` also sets, so a new font
  needs both its loader and its name in `@theme`.
- **Capitals are the body voice.** `Text`, `TextLink`, `Strong` and `Button`
  set `uppercase` themselves, so type sentence case in the source ("Add to
  cart"). Opt out with `!capitalize` where the words are not a label (a
  review's text, an address).
- **A heading is two faces in one element.** `Heading` and `Subheading`
  (`@/components/heading`) style their child spans by `data-slot`:
  `data-slot="italic"` is Playfair italic, `data-slot="dim"` is `zinc-300`.
  Build the house two-line heading this way, dim or plain first, italic second:

  ```tsx
  <Heading bigger>
    <span data-slot="dim">Explore</span> <br />
    <span data-slot="italic">{collection.title}</span>
  </Heading>
  ```

- **The scale.** Section heading: `Heading`, `text-[2rem] sm:text-4xl
  xl:text-[2.5rem]` at `font-medium` and `leading-none`; `bigger` for page
  headings (`text-3xl` to `xl:text-5xl`); `Subheading` is `text-xl/8`. Body,
  label, nav and price: `text-sm/6`. Caption, chip and meta: `text-xs`. Weights
  in use: `font-normal`, `font-medium` (headings, labels), `font-semibold`
  (the hero headings only). `font-bold` is not part of the language.
- **Headings that leave the scale** pass `fontSize` to `Heading` and are the only
  ones that do: the page titles of About and Contact (`text-7xl` to `text-9xl`),
  the three heroes, `FeatureSection5`, and `SectionBiggestHeading`'s
  `text-[4.75rem]`.

## Layout & Spacing

- **The column is `container`**, this project's own utility in `tailwind.css`:
  centred, 1.25rem side padding, 2rem from `sm`, no `max-width`. A slider that
  starts on the column edge and runs off the other uses `pl-container`
  (`pr-container` the other way).
- **A section takes its own spacing from its caller.** Every `Section*` /
  `FeatureSection*` accepts `className`, and the page passes
  `container mt-20 sm:mt-28 lg:mt-32` (or `mt-24 sm:mt-28 lg:mt-40`). Pick one
  of those two rhythms so a new section sits with its neighbours; inner pages
  (About, Contact, Cart) open on `container mt-16 sm:mt-24 lg:mt-28`.
- **`ApplicationLayout` adds the tail.** `src/app/(shop)/application-layout.tsx`
  puts `NewsletterSection` and `FeatureSection4` after every shop page's
  content, then the footer. A page ends where its own content ends; it does not
  add those.
- **Grids:** product cards sit in an Embla slider (`CarouselProducts`) or a grid
  that goes two, three and four columns; a product page stacks blocks with
  `space-y-12 sm:space-y-16`.
- **Sides are written physically and logically alike** (`ml-`, `right-`, and
  `ms-`, `end-`); the template has no right-to-left build. Match the file you
  are in.

## icons

- **Two families sit side by side, and either is fine.** Heroicons
  (`@heroicons/react/24/outline`, `24/solid`, `20/solid`) draws cards, buttons,
  toasts and form parts: `<StarIcon className="size-5" />`. Hugeicons
  (`HugeiconsIcon` from `@hugeicons/react` with a glyph from
  `@hugeicons/core-free-icons`, `size` 16, 20, 24 or 32, `strokeWidth` 1.5 or 1)
  draws the header, the drawers, filters and the feature rows.
- **Pick the family of the file you are in**, and Hugeicons for a new file.
  Never a third family, and never an emoji standing in for an icon.
- **A Hugeicons glyph name ends in `Icon`** and must exist before you import it:
  `ls node_modules/@hugeicons/core-free-icons/dist/esm/Cancel01Icon.js` (one
  file per glyph; a plausible name may not be there).
- An icon-only control has an `sr-only` name or an `aria-label`; an icon beside
  a label is `aria-hidden="true"`.
- A Heroicon inside `Button` takes its colour from `--btn-icon`, not from
  `text-*`: set `[--btn-icon:var(--color-zinc-950)]` on the button to recolour
  it.

## Shapes

- **Pills** — `rounded-full`: every `Button`, `Input`, `Select`, the brand chip
  on a card, the round white glyphs over a photograph (cart and heart on a card,
  Save and Share over the product gallery), the count pill in a menu row, the
  toast, a radio.
- **Images and cards** — `rounded-lg` (8px) on a product, collection or post
  photograph; no frame, no border around a card.
- **Menus, mega menu and drawers are square and flat:** `bg-white` and
  `shadow-lg` (`shadow-xl` for the mega menu and a drawer), no radius, no ring.
- **Dialogs** (size guide, review) are `rounded-2xl bg-white shadow-xl`.
- **Smaller parts** — a `Textarea` and a `Listbox` are `rounded-lg`, a
  `Checkbox` is `rounded`, an icon button in the header is `rounded-md`, a `kbd`
  is `rounded-sm`.
- **Shadow is for what floats** (a menu, a drawer, a dialog, the phone action
  bar, the toast); nothing at rest on the page has one.

## Components

One folder holds the vocabulary. Read the nearest piece before drawing a new one.

- **`src/components/`** — the Catalyst kit, adapted (pill buttons, uppercase
  labels): `button` (`Button`, `ButtonCircle`), `input`, `textarea`, `select`,
  `listbox`, `checkbox`, `radio`, `fieldset` (`Field`, `Label`, `Description`,
  `ErrorMessage`), `divider`, `pagination`, `text` (`Text`, `TextLink`),
  `heading`, `link`. They read Headless UI's state attributes (`data-hover`,
  `data-focus`, `data-disabled`, `data-invalid`, `data-open`, `data-closed`),
  so style a state with its attribute: `data-hover:bg-zinc-50`. The shop's own
  pieces beside them: `ProductCard`, `ProductCardHorizontal`, `CollectionCard`,
  `BlogPostCart`, `Breadcrumb`, `ButtonLargeWithIcon`, `NextPrevButtons`,
  `QueryPager`, `WishlistButton`, `ShareButton`, `ProductImageActions`,
  `SizeGuide`, `WriteReview`, `ProductActionBar`, `NotFoundContent`.
  `alert`, `avatar`, `combobox`, `description-list`, `dialog`, `dropdown`,
  `marquee`, `sidebar`, `sidebar-layout`, `stacked-layout`, `switch`, `table`
  ship unused; they are Catalyst's and carry its look.
- **`src/components/sections/`** — the blocks the three home pages assemble:
  `HeroSection1–3`, `FeatureSection1–5`, `NewsletterSection`,
  `SectionProductCarousel`, `SectionCollectionCarousel`, `SectionBiggestHeading`.
- **`src/components/header/`, `aside/`, `footer.tsx`** — the chrome.
- **Every control does something.** A heart toggles and is remembered while the
  shopper moves between pages, a filter narrows, a cart button adds, a submit
  shows its result, on state, since there is no backend. A form with nothing
  behind it uses `DemoForm` (`@/components/demo-form`) with `FieldError` under a
  `Field`, and says its result through `toast()` from `@/components/toast`.
- **Every control has its states:** rest, hover, active, keyboard focus,
  disabled; a list has an empty state, a form an error state.
- **Keyboard focus** is one global rule at the end of `tailwind.css`, outside
  every `@layer`: `a[href]`, `button` and `[role='button']` get a 2px `zinc-950`
  outline offset by `var(--ring-offset, 2px)`. A component does not draw its own
  ring for a link or button. A control that needs another reach sets
  `--ring-offset` on itself (`[--ring-offset:-2px]` inside an `overflow-hidden`
  parent; the Embla viewport and a card's stretched link already do). A text
  field keeps its own focus look, because `:focus-visible` matches a field on a
  mouse click.
- **Popovers, dialogs, menus, listboxes and tabs are Headless UI**, animated with
  its `transition` prop and `data-closed:` classes. A Headless `Button` inside a
  form takes `type="submit"`.
- **Drawers are one context.** `Aside` (`@/components/aside`) holds a single
  active `type`; each drawer renders `<Aside type="cart" openFrom="right">`, and
  anything opens one with `useAside().open('cart')`. A drawer that only one
  route needs is mounted in that route's `layout.tsx`, like
  `AsideCategoryFilters` in `collections/layout.tsx`.
- **Inside any popover, menu or drawer use `Link` / `TextLink`** from
  `@/components/link` and `@/components/text`: they close the surrounding
  overlay on click. Elsewhere `next/link` is fine.
- **A card that goes to a page is one link**, stretched over the card with
  `<span className="absolute inset-0" />`; the cart and heart glyphs sit above it
  at `z-1`. A glyph that is not the release's comes up on hover
  (`group-hover/prd:`) or keyboard focus, so a card at rest stays as drawn.
- **Every choice a filter or a swatch reads carries `data-value`**, and every
  card carries the `data-*` that `productData()` returns.
- **A price is `$` plus a number** as the surrounding file prints it
  (`${price.toFixed(2)}`); there is no currency picker or price component. A
  cart figure goes through `cartTotals` and `formatPrice` in `@/lib/cart`.

## motion

- **Hover and open are quick:** `transition` with `duration-200` or `duration-300`
  and `ease-out`. A menu enters with `data-closed:translate-y-1
  data-closed:opacity-0`; a drawer slides in over 100ms and out over 300ms; a
  dialog panel rises with `data-closed:translate-y-4`.
- **A card answers a pointer** by cross-fading to its second photograph
  (`opacity-0 group-hover/prd:opacity-100`, `duration-300`); a close glyph turns
  with `hover:rotate-90`.
- **Carousels are Embla** (`useCarouselArrowButtons`), and the phone bar slides
  in 300ms ease-out.
- **Add `motion-reduce:transition-none`** to a new transition or animation. The
  inherited ones do not carry it.

## sections

- **A section is a heading and one idea:** the two-face `Heading` above a
  carousel or a split of picture and text, with a `Text` line and one outlined
  button ("Explore collection").
- **A product list is `SectionProductCarousel`** (Embla, with arrows) on home
  pages and a grid on collection, search and wishlist pages; a collection tile is
  `CollectionCard` in `SectionCollectionCarousel`.
- **The three homes are `(home-skincare)/page.tsx` (`/`), `(home-fashion)` and
  `(home-hijab)`.** They differ only in the `Header` variant their `layout.tsx`
  hands to `ApplicationLayout` and in the sections their `page.tsx` assembles.
  Build a new section by copying the nearest `*-section-*.tsx` and changing its
  content before writing a layout.
- **A section's data comes from `src/data.ts`**, read by the page and passed to
  the section as props. Fixed copy of a few lines (a feature row, a founder's
  note) may stay in the section, as `FeatureSection4` does.

## ornaments

- **`VectorArrowDown` / `VectorArrowDown2`** — the drawn arrow beside a big
  heading (`vector-arrow-down.tsx`); one per heading, `hidden lg:block`.
- **The lime ground** of `HeroSection2` and `FeatureSection5` is the only
  tinted block.
- **Photography is the decoration** otherwise. There are no patterns, blobs or
  illustrated backgrounds.

## imagery

- **Every photograph goes through `Image` from `@/components/image`**, never
  `next/image`: it is `next/image` with the blur-up wired to `src/blur-data.ts`
  by path. A path missing from that table loads without the fade; nothing breaks.
- **A `sizes` on every image** that matches its real width. `container` has no
  `max-width`, so `100vw` inside it is the viewport. The shared strings are
  `(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw` for a half or third
  column and `(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width:
  1280px) 33vw, 25vw` for a product grid card.
- **`priority` goes on the route's LCP** only: the hero image, the product
  gallery's first photograph, and the first card of a list the page opens on
  (`priority={index === 0}`). Not on every card.
- **Photographs are static files** in `public/images/{skincare,fashion,hijab}/`,
  referenced as `/images/...webp`. They ship as `.webp` quality 82 (ADR 0001);
  a photograph that is a JPEG stays one. Resize to the size it renders at.
- **A remote photograph** comes from `images.unsplash.com`, the one host in
  `images.remotePatterns` in `next.config.mjs`; add a host there first.
- **Cards crop to a ratio** (`aspect-3/4` default) with `object-cover` and
  `fill`; a hero or feature image keeps its `width` and `height`.
- **Alt text names what is in the photograph** ("Folded hijabs in muted tones"),
  not "image" or the file name.

## copy

- **Headings are short and concrete**, ten words or fewer — "Clean, Beyond
  Reproach Skincare." The line under one is a single sentence in `Text`.
- **Labels say the action:** "Explore collection", "Add to cart", "Shop similar".
  A button never reads "Submit" or "Click here".
- **Write sentence case.** `Text`, `Button` and `TextLink` capitalise on screen.
- **The shop's noun is *cart*** — "Add to cart", "View cart", "Your cart"; the
  code and comments call the same thing *the bag*. Visitor-facing strings say cart
  (the checkout's empty-cart error still says bag; leave it, or fix it to match).
- **Numbers carry their unit:** "$99.00", "100g", "4.8 out of 5 stars".
- **Empty states say what to do next**, in one sentence and with a way out: the
  wishlist's "Nothing saved yet" has a button to `/collections/all`.
- **Demo data is believable:** real-sounding products and totals that agree across
  the card, the cart and the checkout.
- **The shop's name is `siteName`** in `src/site.ts`; a string that names the
  shop reads it from there.

## Do's and Don'ts

- **Do** build `src/components/` first: reuse a control or a section before you
  write a new one.
- **Do** take colours from Tailwind's `zinc` and the few named uses in § Colors;
  a hex or `bg-[#…]` is a finding unless § Colors allows it.
- **Do** declare `generateStaticParams` on a new dynamic route, and call
  `notFound()` for a handle the data lacks. **Don't** export
  `dynamicParams = false`: Next then answers an unknown key with the root 404
  (logo only) instead of the shop's own 404 in `(other-pages)/not-found.tsx`. Link
  only to handles that exist in `src/data.ts`; `npm run check` runs a link scan
  after the build and finds every broken one.
- **Do** keep every route static. A filter, sort, search or page lives in the URL
  through `src/lib/query.ts` and `src/lib/product-filters.ts`; never read
  `searchParams` or `useSearchParams`, never pass `ssr: false`, never add a
  mounted guard. A page at rest draws the demo exactly as typed.
- **Do** keep what carries from page to page in a store from `createStore`
  (`src/lib/store.ts`), read with `store.useValue()`: the cart (`lib/cart.tsx`),
  the wishlist, the placed order (`lib/checkout.ts`), posted reviews. A store is
  in memory and a reload starts the demo over. A toggle that only its own section
  shows is plain `useState`.
- **Do** let the render win when a store rests. The cart holds `null` until the
  shopper first changes it, and each page prints its own typed figures
  meanwhile; the seed (`getCartProducts()`) reaches the client as a prop through
  `CartProvider`, never by a client file importing `src/data.ts`.
- **Do** make every submit set state and show its result: `toast()`, or a view
  that replaces the form. A `console.log` is not a result.
- **Do** keep a client component's data in props: the server component reads the
  getter, and a `'use client'` file imports from `@/data` for types only.
- **Do** keep the data types derived from the getters' return values
  (`TProductItem = Awaited<ReturnType<typeof getProducts>>[number]`): adding a
  field means editing the data literal, not a type.
- **Do** leave `new Date()` out of render: a prerendered page bakes the build
  moment into its HTML. Call it in an event handler, as `lib/reviews.ts` does.
- **Do** write one template string where text sits beside a value
  (`{`${name} reviews`}`), as the existing cards do; two adjacent text nodes
  re-kern against each other.
- **Do** keep the images' weight honest (ADR 0001): `.webp` for photographs with
  alpha, resized to the largest size they render.
- **Don't** add `tailwind.config.js`; Tailwind v4 is CSS-first, and the theme is
  `@theme` in `src/styles/tailwind.css`.
- **Don't** write a `dark:` class; dark is off (§ light-dark).
- **Don't** add a third icon family, a `font-bold`, or a `text-[15px]`.
- **Don't** import `next/image`; use `@/components/image`.
- **Don't** use `redirect()` in a client event handler; it only throws. Navigate
  with `useRouter().push`.
- **Don't** raise the contrast of the dim heading half, the rating star or the
  hero's text overlay. ADR 0002 records them as the product's look.
