import { cache } from 'react'

// ------------------------------------------------------------------
//  LIMAS LUXURY ABAYAS — CATALOGUE
//  This file is the whole "backend". To add or change a product:
//   1. Put its photos in /public/images/limas/ (portrait, ~1200x1800, .webp or .jpg)
//   2. Copy one entry in PRODUCTS below and edit title, handle, price (₦), photos, colours, sizes.
//   3. `handle` must be unique, lower-case, words joined by dashes (it becomes the URL).
//   4. `collections` decides which collection pages the product appears on.
//  Then rebuild (`npm run build`) and redeploy.
//
//  The photos currently used are placeholders from the template. Replace them with
//  Limas Luxury Abayas' own product photos.
// ------------------------------------------------------------------

type Img = { src: string; width: number; height: number; alt: string }
type Swatch = { name: string; hex: string }

const img = (src: string, alt: string): Img => ({ src, width: 1200, height: 1800, alt })

// Collections. `handle` is the URL: /collections/<handle>
const COLLECTIONS = [
  {
    id: '1',
    title: 'Luxury Abayas',
    handle: 'abayas',
    description: 'Flowing, refined abayas in premium crepe, nida and silk — the heart of the Limas wardrobe.',
    image: '/images/hijab/c1.webp',
  },
  {
    id: '2',
    title: 'Kaftans',
    handle: 'kaftans',
    description: 'Embellished and embroidered kaftans for Eid, weddings and every celebration in between.',
    image: '/images/hijab/c2.webp',
  },
  {
    id: '3',
    title: 'Jilbabs & Sets',
    handle: 'jilbabs-sets',
    description: 'Prayer-ready jilbabs and coordinated two-piece sets, cut for comfort and full coverage.',
    image: '/images/hijab/c3.webp',
  },
  {
    id: '4',
    title: 'Hijabs & Veils',
    handle: 'hijabs',
    description: 'Chiffon, jersey and silk hijabs to complete every abaya — breathable and easy to style.',
    image: '/images/hijab/c4.webp',
  },
  {
    id: '5',
    title: 'Occasion Wear',
    handle: 'occasion',
    description: 'Statement pieces with stonework, lace and beading for weddings, Eid and special nights.',
    image: '/images/hijab/c5.webp',
  },
] as const

type CollectionHandle = (typeof COLLECTIONS)[number]['handle']

type ProductInput = {
  id: number
  title: string
  handle: string
  price: number
  tags: string[]
  photos: string[]
  colors: Swatch[]
  sizes: string[]
  collections: CollectionHandle[]
  description: string
  details: string[]
}

const ABAYA_SIZES = ['52', '54', '56', '58', '60']

const PRODUCTS: ProductInput[] = [
  {
    id: 1001,
    title: 'Noor Classic Black Abaya',
    handle: 'noor-classic-black-abaya',
    price: 45000,
    tags: ['Abayas', 'Everyday'],
    photos: ['/images/hijab/hijab-mosaic-1.webp', '/images/hijab/hijab-mosaic-2.webp'],
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Navy Blue', hex: '#1e2a4a' },
    ],
    sizes: ABAYA_SIZES,
    collections: ['abayas'],
    description:
      'Our signature everyday abaya in soft premium nida. A clean, open silhouette that drapes beautifully and moves with you from morning to night.',
    details: ['Premium nida fabric', 'Wide flowing sleeves', 'Comes with matching shayla', 'Hand wash or gentle machine wash'],
  },
  {
    id: 1002,
    title: 'Amira Embroidered Abaya',
    handle: 'amira-embroidered-abaya',
    price: 68000,
    tags: ['Abayas', 'Embroidered'],
    photos: ['/images/hijab/essential-modal-2.webp', '/images/hijab/essential-modal-1-1.webp'],
    colors: [
      { name: 'Beige', hex: '#d9c3a5' },
      { name: 'Black', hex: '#0a0a0a' },
    ],
    sizes: ABAYA_SIZES,
    collections: ['abayas', 'occasion'],
    description:
      'Delicate tone-on-tone embroidery along the sleeves and hem turns this flowing abaya into a quietly luxurious statement.',
    details: ['Crepe fabric with fine embroidery', 'Belted waist option', 'Matching shayla included', 'Dry clean recommended'],
  },
  {
    id: 1003,
    title: 'Zahra Butterfly Abaya',
    handle: 'zahra-butterfly-abaya',
    price: 52000,
    tags: ['Abayas', 'Butterfly'],
    photos: ['/images/hijab/hijab-white-1.webp', '/images/hijab/hijab-white-2.webp'],
    colors: [
      { name: 'White', hex: '#f5f5f0' },
      { name: 'Dusty Pink', hex: '#d8a7a7' },
      { name: 'Sage Green', hex: '#9caf88' },
    ],
    sizes: ['Standard'],
    collections: ['abayas'],
    description:
      'The butterfly cut gives a soft, cape-like fall that flatters every figure. Light enough for Lagos heat, elegant enough for any gathering.',
    details: ['Free size butterfly cut', 'Lightweight chiffon-crepe', 'Inner tie for shape', 'Gentle hand wash'],
  },
  {
    id: 1004,
    title: 'Layla Open Front Abaya',
    handle: 'layla-open-front-abaya',
    price: 58000,
    tags: ['Abayas', 'Open front'],
    photos: ['/images/hijab/printed-modal-2.webp', '/images/hijab/printed-modal-2-2.jpg'],
    colors: [
      { name: 'Brown', hex: '#7a5a43' },
      { name: 'Black', hex: '#0a0a0a' },
    ],
    sizes: ABAYA_SIZES,
    collections: ['abayas'],
    description:
      'A kimono-style open abaya to layer over a slip dress or set. Effortless, modern and endlessly versatile.',
    details: ['Open front kimono style', 'Premium linen-blend', 'Pairs with our inner slip dresses', 'Machine wash cold'],
  },
  {
    id: 1005,
    title: 'Safiya Pleated Abaya',
    handle: 'safiya-pleated-abaya',
    price: 62000,
    tags: ['Abayas', 'Pleated'],
    photos: ['/images/hijab/essential-modal-3.webp', '/images/hijab/hijab-haze-1.webp'],
    colors: [
      { name: 'Emerald Green', hex: '#14532d' },
      { name: 'Black', hex: '#0a0a0a' },
    ],
    sizes: ABAYA_SIZES,
    collections: ['abayas', 'occasion'],
    description:
      'Fine pleated sleeves and a fluid body in rich jewel tones — a polished piece for dinners, Jumu’ah and family events.',
    details: ['Pleated sleeve detail', 'Satin-touch crepe', 'Matching shayla included', 'Dry clean recommended'],
  },
  {
    id: 1006,
    title: 'Hayat Royal Kaftan',
    handle: 'hayat-royal-kaftan',
    price: 85000,
    tags: ['Kaftans', 'Embellished'],
    photos: ['/images/hijab/hero-1-2.webp', '/images/hijab/hero-1-3.webp'],
    colors: [
      { name: 'Gold', hex: '#c9a54c' },
      { name: 'Champagne', hex: '#e8d9b5' },
    ],
    sizes: ['Standard'],
    collections: ['kaftans', 'occasion'],
    description:
      'Hand-finished stonework on a flowing silk-touch kaftan. Made for Eid, nikah and the moments you want to remember.',
    details: ['Hand-applied stonework', 'Silk-touch fabric', 'Free size', 'Dry clean only'],
  },
  {
    id: 1007,
    title: 'Mariam Lace Kaftan',
    handle: 'mariam-lace-kaftan',
    price: 78000,
    tags: ['Kaftans', 'Lace'],
    photos: ['/images/hijab/feature-1-1.webp', '/images/hijab/feature-1-2.webp'],
    colors: [
      { name: 'Ivory', hex: '#f4efe3' },
      { name: 'Blush Pink', hex: '#f2c4c4' },
    ],
    sizes: ['Standard'],
    collections: ['kaftans', 'occasion'],
    description: 'Soft lace panels over a lined body give this kaftan a romantic, bridal-ready finish.',
    details: ['Lace overlay with full lining', 'Free size', 'Wide sleeves', 'Dry clean only'],
  },
  {
    id: 1008,
    title: 'Sumayyah Prayer Jilbab',
    handle: 'sumayyah-prayer-jilbab',
    price: 35000,
    tags: ['Jilbabs', 'Prayer'],
    photos: ['/images/hijab/premium-rayon-1.webp', '/images/hijab/premium-rayon-2.webp'],
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Grey', hex: '#8a8a8a' },
      { name: 'Navy Blue', hex: '#1e2a4a' },
    ],
    sizes: ['Standard'],
    collections: ['jilbabs-sets'],
    description: 'A two-piece prayer jilbab that slips on in seconds and gives graceful, complete coverage.',
    details: ['Two-piece: khimar + skirt', 'Breathable nida', 'Elastic waist skirt', 'Machine wash cold'],
  },
  {
    id: 1009,
    title: 'Aisha Two-Piece Set',
    handle: 'aisha-two-piece-set',
    price: 48000,
    tags: ['Sets', 'Everyday'],
    photos: ['/images/hijab/premium-rayon-3.webp', '/images/hijab/premium-rayon-4.webp'],
    colors: [
      { name: 'Beige', hex: '#d9c3a5' },
      { name: 'Sage Green', hex: '#9caf88' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    collections: ['jilbabs-sets'],
    description: 'A relaxed long top and wide-leg trouser set — modest, comfortable and polished for work or travel.',
    details: ['Long tunic + wide-leg pants', 'Crinkle crepe, no ironing needed', 'Side pockets', 'Machine wash cold'],
  },
  {
    id: 1010,
    title: 'Premium Chiffon Hijab',
    handle: 'premium-chiffon-hijab',
    price: 8500,
    tags: ['Hijabs', 'Chiffon'],
    photos: ['/images/hijab/essential-modal-1.webp', '/images/hijab/keffiyeh-modal-1.webp'],
    colors: [
      { name: 'Blush Pink', hex: '#f2c4c4' },
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Beige', hex: '#d9c3a5' },
    ],
    sizes: ['Standard'],
    collections: ['hijabs'],
    description: 'Lightweight, non-slip premium chiffon that holds its shape all day.',
    details: ['180 x 70 cm', 'Premium chiffon', 'Non-slip texture', 'Hand wash'],
  },
  {
    id: 1011,
    title: 'Silk Touch Shayla',
    handle: 'silk-touch-shayla',
    price: 12000,
    tags: ['Hijabs', 'Silk'],
    photos: ['/images/hijab/hijab-coral-1.webp', '/images/hijab/hijab-coral-2.webp'],
    colors: [
      { name: 'Coral Pink', hex: '#f08a7a' },
      { name: 'Ivory', hex: '#f4efe3' },
    ],
    sizes: ['Standard'],
    collections: ['hijabs', 'occasion'],
    description: 'A satin-soft shayla with a gentle sheen to elevate any abaya.',
    details: ['190 x 70 cm', 'Silk-touch satin', 'Light sheen finish', 'Hand wash cold'],
  },
  {
    id: 1012,
    title: 'Jersey Instant Hijab',
    handle: 'jersey-instant-hijab',
    price: 7000,
    tags: ['Hijabs', 'Jersey'],
    photos: ['/images/hijab/hijab-yellow-1.webp', '/images/hijab/essential-modal-4.webp'],
    colors: [
      { name: 'Mustard', hex: '#d4a72c' },
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'White', hex: '#f5f5f0' },
    ],
    sizes: ['Standard'],
    collections: ['hijabs'],
    description: 'Slip-on stretch jersey hijab — no pins, no fuss, all-day comfort.',
    details: ['Pre-shaped, no pins needed', 'Stretch jersey', 'Breathable', 'Machine wash cold'],
  },
]

// ------------------------------------------------------------------
// Everything below shapes the catalogue for the pages. No need to edit.
// ------------------------------------------------------------------

const collectionRef = (handle: CollectionHandle) => {
  const c = COLLECTIONS.find((c) => c.handle === handle)!
  return { title: c.title, id: Number(c.id), handle: c.handle }
}

function toProduct(p: ProductInput) {
  const images = p.photos.flatMap((src, i) => [img(src, i === 0 ? p.title : `${p.title} — view ${i + 1}`)])
  // The gallery looks best with four photos; repeat the ones we have.
  while (images.length < 4) images.push({ ...images[images.length % p.photos.length], alt: `${p.title} — view ${images.length + 1}` })
  return {
    id: p.id,
    title: p.title,
    handle: p.handle,
    vendor: 'Limas Luxury Abayas',
    tags: p.tags,
    price: p.price,
    images,
    featured_image: images[0],
    options: [
      {
        name: 'Color',
        optionValues: p.colors.map((c) => ({ name: c.name, swatch: { color: c.hex, image: null } })),
      },
      {
        name: 'Size',
        optionValues: p.sizes.map((s) => ({ swatch: null, name: s })),
      },
    ],
    selected_options: [
      { name: 'Color', value: p.colors[0].name },
      { name: 'Size', value: p.sizes[0] },
    ],
    collections: p.collections.map(collectionRef),
    description: p.description,
    details: p.details,
  }
}

export const getProducts = cache(async function getProducts() {
  return PRODUCTS.map(toProduct)
})

export async function getCollections(_theme?: string) {
  const products = await getProducts()
  return COLLECTIONS.map((c) => ({
    ...c,
    updatedAt: '2026-12-01T10:00:00+01:00',
    products: products.filter((p) => p.collections.some((pc) => pc.handle === c.handle)),
  }))
}

const rotate = <T,>(items: T[], by: number) => items.map((_, i) => items[(i + by) % items.length])

export async function getGroupCollections(_theme?: string) {
  const collections = await getCollections()
  return [
    { title: 'New Arrivals', handle: 'new-arrivals', description: '', collections: rotate(collections, 0) },
    { title: 'Best Sellers', handle: 'best-sellers', description: '', collections: rotate(collections, 1) },
    { title: 'Eid Edit', handle: 'eid-edit', description: '', collections: rotate(collections, 4) },
  ]
}

export const getCollectionByHandle = cache(async function getCollectionByHandle(handle: string) {
  if (handle === 'all') {
    return {
      id: '0',
      title: 'All Products',
      handle: 'all',
      description: 'Every abaya, kaftan, jilbab and hijab in the Limas Luxury Abayas collection.',
      updatedAt: '2026-12-01T10:00:00+01:00',
      image: '/images/hijab/c1.webp',
      products: await getProducts(),
    }
  }
  return (await getCollections()).find((c) => c.handle === handle)
})

export const getProductByHandle = cache(async function getProductByHandle(handle: string) {
  const all = await getProducts()
  return all.find((p) => p.handle === handle.toLowerCase()) ?? null
})

export async function searchProducts(query: string) {
  const term = query.trim().toLowerCase()
  if (!term) return []
  const all = await getProducts()
  return all.filter((p) => [p.title, p.vendor, ...p.tags].some((f) => f.toLowerCase().includes(term)))
}

/** The bag starts empty. */
export function getCartProducts(): {
  id: number
  name: string
  handle: string
  price: string
  color: string
  size?: string
  inStock: boolean
  leadTime?: string
  imageSrc: string
  imageAlt: string
  quantity: number
}[] {
  return []
}

export type TCollection = Awaited<ReturnType<typeof getCollections>>[number]
export type TProductItem = Awaited<ReturnType<typeof getProducts>>[number]
