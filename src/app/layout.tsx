import { AsideProvider } from '@/components/aside/aside-context'
import { JsonLd } from '@/components/json-ld'
import { Toaster } from '@/components/toast'
import { siteDescription, siteName, siteUrl } from '@/site'
import '@/styles/tailwind.css'
import clsx from 'clsx'
import type { Metadata } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'

const dm_sans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal'],
  variable: '--font-dm-sans',
})
const playfair_display = Playfair_Display({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  style: 'italic',
  variable: '--font-playfair-display',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: `%s - ${siteName}`,
    default: siteName,
  },
  description: siteDescription,
  keywords: ['Abaya', 'Luxury abayas', 'Kaftan', 'Jilbab', 'Hijab', 'Modest wear', 'Lagos', 'Nigeria'],
  // Only `type` and `siteName` belong here. A title, description or url set at this
  // level is inherited whole by every page that does not declare its own, so each
  // page would announce itself as the home page. Left out, Next fills them in from
  // each page's own `title` and `description`.
  openGraph: {
    type: 'website',
    siteName,
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={clsx(
        'text-zinc-950 antialiased dark:bg-zinc-900 dark:text-white dark:lg:bg-zinc-950',
        dm_sans.variable,
        playfair_display.variable
      )}
    >
      <body>
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: siteName,
            description: siteDescription,
            url: siteUrl,
          }}
        />
        <AsideProvider>{children}</AsideProvider>
        <Toaster />
      </body>
    </html>
  )
}
