import { enquiryMessage, whatsappLink } from '@/brand'
import { Divider } from '@/components/divider'
import { Heading } from '@/components/heading'
import { Text } from '@/components/text'
import { openGraphFor } from '@/metadata'
import type { Metadata } from 'next'
import Link from 'next/link'
import { PlacedOrder } from './placed-order'

export const metadata: Metadata = {
  title: 'Order sent',
  description: 'Your order has been sent to Limas Luxury Abayas on WhatsApp.',
  robots: { index: false, follow: true },
  alternates: { canonical: '/order-successful' },
  openGraph: openGraphFor('/order-successful'),
}

export default function Page() {
  return (
    <>
      <div className="container">
        <div className="mx-auto max-w-2xl py-16 sm:py-24 lg:max-w-3xl">
          <div className="flex w-fit items-center justify-center rounded-full border border-zinc-900 px-6 py-2.5 text-sm font-medium">
            <span className="text-xs uppercase">Thank you for your order</span>
          </div>
          <Heading level={1} bigger className="mt-4">
            Order <span data-slot="italic">sent!</span>
          </Heading>

          <Text className="mt-2.5 text-sm !normal-case text-zinc-500">
            Your order has been sent to us on WhatsApp. We’ll reply shortly to confirm availability, the delivery fee
            and payment details.
          </Text>

          <PlacedOrder>
            <div className="mt-16 rounded-lg border border-zinc-200 p-6 text-sm text-zinc-600">
              <p>
                Haven’t sent your order yet, or have a question? Message us directly and we’ll be happy to help.
              </p>
              <a
                href={whatsappLink(enquiryMessage)}
                target="_blank"
                rel="noopener"
                className="mt-6 inline-flex rounded-full bg-zinc-900 px-6 py-3 text-xs font-medium text-white uppercase hover:bg-zinc-700"
              >
                Chat on WhatsApp
              </a>
            </div>
          </PlacedOrder>

          <div className="mt-16 border-t border-zinc-200 py-6 text-right">
            <Link href="/collections/all" className="text-sm font-medium text-zinc-950 uppercase">
              Continue Shopping
              <span aria-hidden="true"> &rarr;</span>
            </Link>
          </div>
        </div>
      </div>
      <Divider />
    </>
  )
}
