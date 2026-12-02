import { getCollections, getProducts } from '@/data'
import { siteUrl } from '@/site'
import type { MetadataRoute } from 'next'

// Alternate layouts of the same page are left out on purpose — they point their
// canonical at the primary route, so listing them here would contradict it.
const staticPaths = ['/', '/collections/all', '/about-us', '/contact']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date()

  const [collections, products] = await Promise.all([getCollections(), getProducts()])

  const entries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    lastModified,
    changeFrequency: path === '/' ? 'daily' : 'weekly',
    priority: path === '/' ? 1 : 0.7,
  }))

  for (const collection of collections ?? []) {
    entries.push({
      url: new URL(`/collections/${collection.handle}`, siteUrl).toString(),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    })
  }

  for (const product of products) {
    entries.push({
      url: new URL(`/products/${product.handle}`, siteUrl).toString(),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    })
  }

  return entries
}
