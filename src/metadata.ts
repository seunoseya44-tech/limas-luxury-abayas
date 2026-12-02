import { alt, contentType, size } from '@/app/opengraph-image'
import { siteName } from '@/site'

// A page that sets `openGraph` replaces the root layout's object whole, and the site card
// the layout's `opengraph-image` file would add goes with it. So `type`, `siteName` and the
// card are restated beside the page's own `url`. A route with an `opengraph-image` of its
// own (a product, a collection, a post) passes `card: false` and keeps that one.
export function openGraphFor(path: string, { card = true }: { card?: boolean } = {}) {
  return {
    type: 'website' as const,
    siteName,
    url: path,
    ...(card && {
      images: [{ url: '/opengraph-image', width: size.width, height: size.height, alt, type: contentType }],
    }),
  }
}

// The demo records carry no description of their own worth indexing, so the snippet is built
// from what they do have. Metadata only: the page's About text is the record's own.
export function productMetaDescription(product: { title: string; vendor: string; tags: string[] }) {
  const tags = new Intl.ListFormat('en').format(product.tags)
  return `${product.title} by ${product.vendor} — ${tags}. Shop it at ${siteName}.`
}
