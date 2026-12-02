import { brand } from './brand'

// Set NEXT_PUBLIC_SITE_URL at build time (see .env.production). Canonical URLs,
// sitemap and social images resolve against it.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export const siteName = brand.name

export const siteDescription = brand.description
