import { siteUrl } from '@/site'
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Nothing useful to index behind these, and they are per-visitor pages.
      disallow: ['/cart', '/checkout', '/order-successful', '/search', '/wishlist'],
    },
    sitemap: new URL('/sitemap.xml', siteUrl).toString(),
  }
}
