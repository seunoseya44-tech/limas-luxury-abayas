import { Heading } from '@/components/heading'
import { openGraphFor } from '@/metadata'
import type { Metadata } from 'next'
import { CartLines, CartSummary } from './cart-view'

export const metadata: Metadata = {
  title: 'Shopping Cart',
  description: 'Review the items in your cart and head to checkout.',
  // A page behind a basket or a login has nothing to rank for.
  robots: { index: false, follow: true },
  alternates: { canonical: '/cart' },
  openGraph: openGraphFor('/cart'),
}

export default function Page() {
  return (
    <div className="container">
      <div className="mx-auto max-w-7xl pt-16">
        <Heading level={1}>
          Shopping {` `}
          <span data-slot="italic">Cart</span>
        </Heading>
        <form className="mt-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12 xl:gap-x-14">
          <section aria-labelledby="cart-heading" className="lg:col-span-7">
            <h2 id="cart-heading" className="sr-only">
              Items in your shopping cart
            </h2>

            <CartLines />
          </section>

          {/* Order summary */}
          <section
            aria-labelledby="summary-heading"
            className="mt-16 rounded-lg border border-zinc-900/10 px-4 py-6 sm:p-6 lg:col-span-5 lg:mt-0 lg:p-8"
          >
            <Heading id="summary-heading" fontSize="text-2xl text-zinc-950" level={3}>
              <span data-slot="italic">Order</span> summary
            </Heading>

            <CartSummary />
          </section>
        </form>
      </div>
    </div>
  )
}
