'use client'

import { CartEmpty } from '@/components/aside-sidebar-cart'
import { Button } from '@/components/button'
import { Divider } from '@/components/divider'
import Image from '@/components/image'
import InputNumber from '@/components/input-number'
import { Link } from '@/components/link'
import { Text } from '@/components/text'
import { cartTotals, formatTotals, useCart } from '@/lib/cart'
import { deliveryMethods } from '@/lib/checkout'
import { CheckIcon, ClockIcon, XMarkIcon } from '@heroicons/react/20/solid'
import { HelpCircleIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useState } from 'react'

export function CartLines() {
  const { lines, setQuantity, remove } = useCart()

  return (
    <>
      <ul role="list" className="divide-y divide-zinc-900/10 border-t border-b border-zinc-900/10">
        {lines.map((product) => (
          <li key={product.id} className="flex py-6 sm:py-10">
            <div className="shrink-0">
              <div className="relative aspect-3/4 w-24 sm:w-40">
                <Image
                  alt={product.imageAlt}
                  src={product.imageSrc}
                  sizes="(min-width: 640px) 220px, 140px"
                  className="rounded-lg object-cover"
                  fill
                />
              </div>
            </div>

            <div className="ml-4 flex flex-1 flex-col justify-between sm:ml-6">
              <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                <div>
                  <div className="flex justify-between">
                    <h3 className="text-sm">
                      <Link href={'/products/' + product.handle} className="font-medium uppercase">
                        {product.name}
                      </Link>
                    </h3>
                  </div>
                  <div className="mt-1.5 flex gap-2 text-sm">
                    <Text className="text-zinc-500">{product.color}</Text>
                    {product.size ? <Text className="text-zinc-300">/</Text> : null}
                    {product.size ? <Text className="text-zinc-500">{product.size} </Text> : null}
                  </div>

                  <Text className="mt-1.5">{product.price}</Text>
                </div>

                <div className="mt-4 sm:mt-0 sm:pr-9">
                  <div className="grid w-full grid-cols-1">
                    <InputNumber
                      name={`quantity-${product.id}`}
                      ariaLabel={`Quantity for ${product.name}`}
                      defaultValue={product.quantity}
                      onChange={(value) => setQuantity(product.id, value)}
                    />
                  </div>

                  <div className="absolute top-0 right-0">
                    <button
                      type="button"
                      className="-m-2 inline-flex p-2 text-zinc-400 hover:text-zinc-500"
                      onClick={() => remove(product.id)}
                    >
                      <span className="sr-only">Remove</span>
                      <XMarkIcon aria-hidden="true" className="size-5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center space-x-2 text-zinc-700">
                {product.inStock ? (
                  <CheckIcon aria-hidden="true" className="size-5 shrink-0 text-green-500" />
                ) : (
                  <ClockIcon aria-hidden="true" className="size-5 shrink-0 text-zinc-300" />
                )}

                <Text className="text-xs">{product.inStock ? 'In stock' : `Ships in ${product.leadTime}`}</Text>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {lines.length ? null : (
        <div className="border-b border-zinc-900/10 py-6">
          <CartEmpty />
          <div className="flex justify-center">
            <Button outline href="/collections/all">
              Continue shopping
            </Button>
          </div>
        </div>
      )}
    </>
  )
}

/** A help mark that opens its sentence in place rather than jumping to the top of the page. */
function HelpTip({ label, children }: { label: string; children: string }) {
  const [open, setOpen] = useState(false)
  return (
    // An anchor with no position of its own, as the release drew it, so its focus ring stays the same (a
    // positioned anchor would contain the sr-only label and grow the ring). The sentence opens below it, at the
    // static position of an absolute box.
    <a
      href="#"
      role="button"
      aria-expanded={open}
      onClick={(event) => {
        event.preventDefault()
        setOpen((o) => !o)
      }}
      onBlur={() => setOpen(false)}
      className="ml-2 shrink-0 text-zinc-400 hover:text-zinc-500"
    >
      <span className="sr-only">{label}</span>
      <HugeiconsIcon icon={HelpCircleIcon} size={16} color="currentColor" strokeWidth={1.5} />
      {open ? (
        <span
          role="tooltip"
          className="absolute z-10 mt-2 w-56 -translate-x-1/2 rounded-lg bg-zinc-900 px-3 py-2 text-left text-xs/5 text-white normal-case"
        >
          {children}
        </span>
      ) : null}
    </a>
  )
}

const standard = deliveryMethods[0]

export function CartSummary() {
  const { lines } = useCart()
  const figures = formatTotals(cartTotals(lines, standard.amount))

  return (
    <>
      <dl className="mt-8 space-y-5">
        <div className="flex items-center justify-between">
          <dt className="text-sm text-zinc-600 uppercase">Subtotal</dt>
          <dd className="text-sm font-medium text-zinc-900">{figures.subtotal}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="flex items-center text-sm text-zinc-600">
            <Text>Delivery</Text>
            <HelpTip label="Learn more about how shipping is calculated">
              The delivery fee depends on your location and is confirmed with you on WhatsApp.
            </HelpTip>
          </dt>
          <dd className="text-sm font-medium text-zinc-900">Confirmed on WhatsApp</dd>
        </div>
        <Divider />
        <div className="flex items-center justify-between">
          <dt className="text-base font-medium text-zinc-900 uppercase">Order total</dt>
          <dd className="text-base font-medium text-zinc-900 uppercase">{figures.total}</dd>
        </div>
      </dl>

      <div className="mt-10">
        {lines.length ? (
          <Button className="w-full font-medium" href={'/checkout'}>
            Checkout
          </Button>
        ) : (
          <Button className="w-full font-medium" disabled>
            Checkout
          </Button>
        )}
        <div className="mt-4 flex justify-center text-center text-sm text-zinc-500">
          <span className="text-xs">
            or{' '}
            <span className="text-xs font-medium text-zinc-900 uppercase">
              <Link href="/collections/all">Continue Shopping</Link>
              <span aria-hidden="true"> →</span>
            </span>
          </span>
        </div>
      </div>
    </>
  )
}
