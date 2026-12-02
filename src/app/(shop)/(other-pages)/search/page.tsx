import Breadcrumb from '@/components/breadcrumb'
import { Divider } from '@/components/divider'
import { getProducts } from '@/data'
import { openGraphFor } from '@/metadata'
import type { Metadata } from 'next'
import { SearchView } from './search-view'

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search the whole shop by product name, brand or ingredient.',
  alternates: { canonical: '/search' },
  openGraph: openGraphFor('/search'),
  robots: { index: false, follow: true },
}

export default async function Page() {
  const breadcrumbs = [{ id: 1, name: 'Home', href: '/' }]

  return (
    <div className="container">
      <Breadcrumb breadcrumbs={breadcrumbs} currentPage="Search" className="py-3.5" />

      <Divider />

      <div>
        <SearchView catalogue={await getProducts()} />
      </div>

      <Divider />
    </div>
  )
}
