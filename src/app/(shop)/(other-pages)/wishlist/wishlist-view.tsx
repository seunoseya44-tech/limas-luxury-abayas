'use client'

import { Button } from '@/components/button'
import { Divider } from '@/components/divider'
import { Heading } from '@/components/heading'
import ProductCard from '@/components/product-card'
import { Text } from '@/components/text'
import type { TProductItem } from '@/data'
import { useWishlist } from '@/lib/wishlist'

/**
 * The saved products. The route is prerendered empty; the browser reads the
 * wishlist store after hydration and picks the saved handles out of the
 * catalogue the server handed it, newest first.
 */
export function WishlistView({ catalogue }: { catalogue: TProductItem[] }) {
  const { handles } = useWishlist()
  const products = [...handles]
    .reverse()
    .map((handle) => catalogue.find((p) => p.handle === handle))
    .filter((p): p is TProductItem => Boolean(p))

  return (
    <>
      <div className="flex flex-col items-center py-14 text-center lg:py-20">
        <Heading bigger level={1}>
          <span data-slot="dim">Your</span>
          <br />
          <span data-slot="italic">wishlist</span>
        </Heading>

        <Text className="mt-6 max-w-md text-zinc-500">
          {products.length
            ? `${products.length} ${products.length === 1 ? 'product' : 'products'} saved for later.`
            : 'Tap the heart on any product and it waits for you here.'}
        </Text>
      </div>

      <Divider />

      <div className="pt-10 pb-16 sm:pt-12 sm:pb-24">
        {products.length ? (
          <div className="grid grid-cols-1 gap-y-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-7 xl:grid-cols-4">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index === 0} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center py-10 text-center sm:py-16">
            <Heading fontSize="text-2xl">
              <span data-slot="italic">Nothing saved yet</span>
            </Heading>
            <Text className="mt-4 max-w-md text-zinc-500">
              Browse the shop and press the heart on a product to keep it here.
            </Text>
            <Button outline href="/collections/all" className="mt-8">
              Browse all products
            </Button>
          </div>
        )}
      </div>
    </>
  )
}
