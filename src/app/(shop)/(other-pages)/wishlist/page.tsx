import Breadcrumb from '@/components/breadcrumb'
import { Divider } from '@/components/divider'
import { getProducts } from '@/data'
import { openGraphFor } from '@/metadata'
import type { Metadata } from 'next'
import { WishlistView } from './wishlist-view'

export const metadata: Metadata = {
  title: 'Wishlist',
  description: 'The products you saved while browsing.',
  alternates: { canonical: '/wishlist' },
  openGraph: openGraphFor('/wishlist'),
  robots: { index: false, follow: true },
}

export default async function Page() {
  const breadcrumbs = [{ id: 1, name: 'Home', href: '/' }]

  return (
    <div className="container">
      <Breadcrumb breadcrumbs={breadcrumbs} currentPage="Wishlist" className="py-3.5" />

      <Divider />

      <div>
        <WishlistView catalogue={await getProducts()} />
      </div>

      <Divider />
    </div>
  )
}
