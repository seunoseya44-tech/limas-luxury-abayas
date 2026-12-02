import Breadcrumb from '@/components/breadcrumb'
import { Divider } from '@/components/divider'
import { Heading } from '@/components/heading'
import { Text } from '@/components/text'
import { getCollectionByHandle, getCollections } from '@/data'
import { openGraphFor } from '@/metadata'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CategoryFilters2 from '../category-filters-2'
import { ProductResults, ResultCount } from '../product-results'
import ProductSortDropdown from '../product-sort-dropdown'
import StarSvg from '../star-svg'

// Built once at deploy time. `all` is synthesised in the data layer rather than
// stored with the rest, so it is listed by hand.
export async function generateStaticParams() {
  const collections = (await getCollections('all')) ?? []
  return [...new Set(['all', ...collections.map((collection) => collection.handle)])].map((handle) => ({ handle }))
}

// No `dynamicParams = false` here: Next would answer an unknown key with the root 404,
// logo only. The page calls `notFound()`, which draws the shop's own 404 with its chrome.

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await params
  const collection = await getCollectionByHandle(handle)
  if (!collection) {
    return {
      title: 'Collection not found',
      description: 'The collection you are looking for does not exist.',
    }
  }
  const { title, description } = collection
  return {
    title,
    description,
    alternates: { canonical: `/collections/${handle}` },
    openGraph: openGraphFor(`/collections/${handle}`, { card: false }),
  }
}

export default async function Collection({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params
  const collection = await getCollectionByHandle(handle)
  if (!collection) notFound()
  const products = collection.products
  const breadcrumbs = [{ id: 1, name: 'Home', href: '/' }]

  return (
    <div className="container">
      <div>
        <Breadcrumb breadcrumbs={breadcrumbs} currentPage={collection.title} className="py-3.5" />

        <Divider />

        <div className="">
          <div className="flex flex-col items-center py-14 text-center lg:py-20">
            <StarSvg />
            <Heading bigger level={1} className="mt-5">
              <span data-slot="dim">Collection</span>
              <br />
              <span data-slot="italic" className="underline">
                {collection.title}
              </span>
            </Heading>
            <Text className="mt-5 max-w-xl">{collection.description}</Text>
          </div>

          <div className="flex flex-wrap justify-between gap-4">
            <div className="flex gap-2.5">
              <ResultCount products={products} className="text-zinc-500" />
              <Text className="text-zinc-300">/</Text>
              <ProductSortDropdown />
            </div>

            <CategoryFilters2 className="ml-auto" />
          </div>

          <Divider className="mt-5" />

          <div className="pt-10 pb-16 sm:pt-12 sm:pb-24">
            <section>
              <ProductResults
                products={products}
                pages={4}
                gridClassName="grid grid-cols-1 gap-y-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-7 xl:grid-cols-4"
                pagerClassName="mx-auto mt-14 sm:mt-20"
              />
            </section>
          </div>
        </div>
      </div>

      <Divider />
    </div>
  )
}
