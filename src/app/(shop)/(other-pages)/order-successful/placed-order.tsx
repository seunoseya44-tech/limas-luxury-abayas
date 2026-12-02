'use client'

import Image from '@/components/image'
import { Text } from '@/components/text'
import { deliveryById, placedOrder } from '@/lib/checkout'
import Link from 'next/link'
import type { ReactNode } from 'react'

/** Right after "Send order on WhatsApp": the order just sent. Otherwise `children`. */
export function PlacedOrder({ children }: { children: ReactNode }) {
  const order = placedOrder.useValue()
  if (!order) return children

  const { lines, totals } = order
  const deliveryMethod = deliveryById(order.delivery)

  return (
    <>
      <dl className="mt-16 text-sm">
        <dt className="text-zinc-500 uppercase">Order reference</dt>
        <dd className="mt-2 font-medium text-zinc-950">{`# ${order.number}`}</dd>
      </dl>

      <a
        href={order.whatsappUrl}
        target="_blank"
        rel="noopener"
        className="mt-6 inline-flex rounded-full bg-zinc-900 px-6 py-3 text-xs font-medium text-white uppercase hover:bg-zinc-700"
      >
        WhatsApp didn’t open? Send the order again
      </a>

      <ul
        role="list"
        className="mt-10 divide-y divide-zinc-200 border-t border-zinc-200 text-sm font-medium text-zinc-500"
      >
        {lines.map((product) => (
          <li key={product.id} className="flex space-x-6 py-6">
            <div className="relative aspect-3/4 w-24 flex-none">
              <Image
                alt={product.imageAlt}
                src={product.imageSrc}
                fill
                sizes="200px"
                className="rounded-md bg-zinc-100 object-cover"
              />
            </div>
            <div className="flex flex-auto flex-col space-y-1">
              <h3 className="text-zinc-900 uppercase">
                <Link href={'/products/' + product.handle}>{product.name}</Link>
              </h3>
              <div className="flex items-center space-x-2 text-zinc-500">
                <Text className="text-xs text-zinc-500">{product.color}</Text>
                {product.size ? <Text className="text-xs text-zinc-300">/</Text> : null}
                {product.size ? <Text className="text-xs text-zinc-500">{product.size}</Text> : null}
              </div>
              <Text className="mt-auto text-xs text-zinc-500">{`Qty ${product.quantity}`}</Text>
            </div>
            <p className="flex-none font-medium text-zinc-900">{product.price}</p>
          </li>
        ))}
      </ul>

      <dl className="space-y-6 border-t border-zinc-200 pt-6 text-sm font-medium text-zinc-500">
        <div className="flex justify-between">
          <dt className="uppercase">Subtotal</dt>
          <dd className="text-zinc-900">{totals.subtotal}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="uppercase">{`Delivery (${deliveryMethod.title})`}</dt>
          <dd className="text-zinc-900">{deliveryMethod.price}</dd>
        </div>
      </dl>

      <dl className="mt-16 grid grid-cols-2 gap-x-4 text-sm text-zinc-600">
        <div>
          <dt className="font-medium text-zinc-900 uppercase">Delivery address</dt>
          <dd className="mt-2">
            <address className="uppercase not-italic">
              <span className="block">{order.name}</span>
              {order.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-2 uppercase">{`${deliveryMethod.title} · ${deliveryMethod.turnaround}`}</p>
          </dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-900 uppercase">Payment</dt>
          <dd className="mt-2">
            <p className="text-zinc-900 uppercase">Bank transfer</p>
            <p className="mt-1">Account details will be shared on WhatsApp.</p>
            <p className="mt-2">{order.phone}</p>
          </dd>
        </div>
      </dl>
    </>
  )
}
