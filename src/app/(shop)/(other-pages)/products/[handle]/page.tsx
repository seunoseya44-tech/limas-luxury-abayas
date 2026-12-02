import { Divider } from '@/components/divider'
import { Heading } from '@/components/heading'
import { JsonLd } from '@/components/json-ld'
import ProductCardHorizontal from '@/components/product-card-horizontal'
import { ProductImageActions } from '@/components/product-image-actions'
import { Text } from '@/components/text'
import { getProductByHandle, getProducts } from '@/data'
import { openGraphFor, productMetaDescription } from '@/metadata'
import { Tab, TabList, TabPanel, TabPanels } from '@headlessui/react'
import clsx from 'clsx'
import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'
import FeaturedSection from '../featured-section'
import ProductDetailContent from '../product-detail-content'
import ProductFaqsSection from '../product-faqs-section'
import { ProductForm } from '../product-form'
import { ProductGallery } from '../product-gallery'
import { ProductTabs } from '../product-tabs'
import ProductUsageSection from '../product-usage-section'

// The demo catalogue never changes between requests, so every product page is
// rendered once at deploy time instead of on each visit. Swap in your own product
// list and the pages follow; a handle missing from it is a 404.
// Sits at the very bottom of the page; its carousel does not need to be in the
// bundle that blocks first paint.
const ProductRelatedSection = dynamic(() => import('../product-related-section'))

export async function generateStaticParams() {
  const products = await getProducts()
  return [...new Set(products.map((product) => product.handle))].map((handle) => ({ handle }))
}

// No `dynamicParams = false` here: Next would answer an unknown key with the root 404,
// logo only. The page calls `notFound()`, which draws the shop's own 404 with its chrome.

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await params
  const product = await getProductByHandle(handle)
  if (!product) {
    return {
      title: 'Product not found',
      description: 'Product not found',
    }
  }

  const { title } = product
  return {
    title,
    description: productMetaDescription(product),
    alternates: { canonical: `/products/${handle}` },
    openGraph: openGraphFor(`/products/${handle}`, { card: false }),
  }
}

export default async function Product({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params
  const product = await getProductByHandle(handle)
  if (!product?.id) {
    return notFound()
  }

  // Related: products sharing a collection first, then the rest of the catalogue.
  const all = (await getProducts()).filter((p) => p.handle !== product.handle)
  const inCollection = (p: (typeof all)[number]) =>
    p.collections.some((c) => product.collections.some((pc) => pc.handle === c.handle))
  const otherProducts = [...all.filter(inCollection), ...all.filter((p) => !inCollection(p))]
  // Pair an abaya/kaftan with a hijab, and a hijab with an abaya.
  const isHijab = product.collections.some((c) => c.handle === 'hijabs')
  const combineProduct = all.find((p) => p.collections.some((c) => (isHijab ? c.handle === 'abayas' : c.handle === 'hijabs')))
  const relatedProducts = otherProducts.slice(0, 6)

  const { images, description, details } = product

  return (
    <div className={clsx('product-page relative space-y-12 sm:space-y-16')}>
      <div className="absolute inset-x-0 -top-px z-10 h-px bg-white"></div>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.title,
          description,
          image: images.map((image) => image.src),
          brand: { '@type': 'Brand', name: product.vendor },
          offers: {
            '@type': 'Offer',
            price: product.price,
            priceCurrency: 'NGN',
            availability: 'https://schema.org/InStock',
          },
        }}
      />

      <div className="container">
        <div className="lg:flex">
          {/* Galleries */}
          <div className="relative w-full lg:w-1/2">
            <div className="sticky top-0">
              <ProductGallery
                media={images}
                actions={<ProductImageActions handle={product.handle} title={product.title} />}
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="w-full pt-10 lg:w-1/2 lg:pt-16 lg:pl-10 xl:pl-14 2xl:pl-16">
            <div className="sticky top-16">
              {/* Heading, Price, Options,...  */}
              <ProductForm product={product} />

              {combineProduct ? (
                <div className="mt-10 rounded-lg bg-zinc-100 p-5">
                  <Text className="mb-3 font-semibold">PAIR IT WITH</Text>
                  <ProductCardHorizontal product={combineProduct} />
                </div>
              ) : null}

              <FeaturedSection className="mt-10 lg:mt-16" />
            </div>
          </div>
        </div>

        <Divider className="my-16 sm:my-24 lg:my-28" />

        {/* THE CONTENT OF PRODUCT  */}
        <Heading bigger className="text-center">
          <span data-slot="italic">all about the</span> <br />
          <span>PRODUCT</span>
        </Heading>

        {/* MAIN TAB GROUP */}
        <ProductTabs className="mt-14 lg:mt-16 xl:mt-20">
          <TabList className="flex w-full justify-center gap-4 rounded-full bg-zinc-50 p-1">
            <Tab className="w-full rounded-full focus-visible:outline-none data-selected:bg-zinc-900 data-selected:text-white">
              <Text className="py-4">About</Text>
            </Tab>
            <Tab className="w-full rounded-full focus-visible:outline-none data-selected:bg-zinc-900 data-selected:text-white">
              <Text className="py-4">Care</Text>
            </Tab>
            <Tab className="w-full rounded-full focus-visible:outline-none data-selected:bg-zinc-900 data-selected:text-white">
              <Text className="py-4">Faqs</Text>
            </Tab>
          </TabList>
          <TabPanels className="mt-10 lg:mt-16">
            <TabPanel>
              <ProductDetailContent
                content={description}
                details={details}
                imageSrc={images[1]?.src ?? images[0].src}
                imageAlt={product.title}
              />
            </TabPanel>
            <TabPanel>
              <ProductUsageSection imageSrc="/images/hijab/feature-2-1.webp" />
            </TabPanel>
            <TabPanel>
              <ProductFaqsSection imageSrc="/images/hijab/product-detail-img.webp" />
            </TabPanel>
          </TabPanels>
        </ProductTabs>

        <Divider className="my-16 sm:my-24 lg:my-28" />

        {/* RELATED PRODUCT */}
        {relatedProducts ? <ProductRelatedSection products={relatedProducts} /> : null}
      </div>
    </div>
  )
}
