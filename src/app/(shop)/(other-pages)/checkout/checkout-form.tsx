'use client'

import { brand, whatsappLink } from '@/brand'
import { CartEmpty, CartProductItem } from '@/components/aside-sidebar-cart'
import { Button } from '@/components/button'
import { DemoForm, FormError } from '@/components/demo-form'
import { type CartLine, cartTotals, clearCart, formatTotals, useCart } from '@/lib/cart'
import { delivery, deliveryById, type DeliveryId, placedOrder } from '@/lib/checkout'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { ReactNode } from 'react'

const figuresFor = (lines: CartLine[], deliveryId: DeliveryId) =>
  formatTotals(cartTotals(lines, deliveryById(deliveryId).amount))

const text = (data: FormData, name: string) => String(data.get(name) ?? '').trim()

function validate(data: FormData) {
  const errors: Record<string, string> = {}
  const phone = text(data, 'phone').replace(/[\s()-]/g, '')
  if (!/^\+?\d{10,15}$/.test(phone)) errors['phone'] = 'Enter a valid phone number'
  return errors
}

/** The plain-text order that lands in the shop's WhatsApp chat. */
function orderMessage(order: {
  number: string
  name: string
  phone: string
  email: string
  address: string[]
  deliveryTitle: string
  note: string
  lines: CartLine[]
  total: string
}) {
  const items = order.lines
    .map(
      (l, i) =>
        `${i + 1}. ${l.name}${l.color ? ` — ${l.color}` : ''}${l.size ? ` / Size ${l.size}` : ''} x${l.quantity} (${l.price})`
    )
    .join('\n')
  return [
    `Hello ${brand.name}, I'd like to place an order.`,
    ``,
    `Order #${order.number}`,
    items,
    ``,
    `Subtotal: ${order.total} (delivery fee to be confirmed)`,
    `Delivery: ${order.deliveryTitle}`,
    ``,
    `Name: ${order.name}`,
    `Phone: ${order.phone}`,
    order.email ? `Email: ${order.email}` : null,
    `Address: ${order.address.join(', ')}`,
    order.note ? `Note: ${order.note}` : null,
  ]
    .filter((line) => line !== null)
    .join('\n')
}

export function CheckoutForm({ className, children }: { className?: string; children: ReactNode }) {
  const router = useRouter()
  const { lines } = useCart()
  const deliveryId = delivery.useValue()

  const placeOrder = (data: FormData) => {
    if (!lines.length) return { _form: 'Your bag is empty. Add a product before you check out.' }
    const totals = figuresFor(lines, deliveryId)
    const number = String(Date.now()).slice(-6)
    const name = `${text(data, 'first-name')} ${text(data, 'last-name')}`.trim()
    const address = [
      text(data, 'address'),
      text(data, 'city'),
      text(data, 'region'),
      text(data, 'country'),
    ].filter(Boolean)
    const deliveryMethod = deliveryById(deliveryId)
    const message = orderMessage({
      number,
      name,
      phone: text(data, 'phone'),
      email: text(data, 'email'),
      address,
      deliveryTitle: deliveryMethod.title,
      note: text(data, 'note'),
      lines,
      total: totals.subtotal,
    })
    const whatsappUrl = whatsappLink(message)

    placedOrder.set({
      number,
      lines,
      totals,
      email: text(data, 'email'),
      phone: text(data, 'phone'),
      name,
      address,
      note: text(data, 'note'),
      delivery: deliveryId,
      whatsappUrl,
    })

    // Open WhatsApp with the order ready to send, then show the confirmation.
    window.open(whatsappUrl, '_blank', 'noopener')
    clearCart()
    delivery.set('lagos')
    router.push('/order-successful')
  }

  return (
    <DemoForm className={className} validate={validate} onValid={placeOrder}>
      {children}
    </DemoForm>
  )
}

export function CheckoutSummary() {
  const { lines } = useCart()
  const deliveryId = delivery.useValue()
  const figures = figuresFor(lines, deliveryId)
  const method = deliveryById(deliveryId)

  return (
    <>
      <ul role="list" className="divide-y divide-zinc-200">
        {lines.map((product) => (
          <CartProductItem key={product.id} product={product} className="px-4 sm:px-6" />
        ))}
      </ul>
      {lines.length ? null : <CartEmpty />}
      <dl className="space-y-6 border-t border-zinc-200 px-4 py-6 sm:px-6">
        <div className="flex items-center justify-between">
          <dt className="text-sm uppercase">Subtotal</dt>
          <dd className="text-sm font-medium text-zinc-900">{figures.subtotal}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-sm uppercase">{`Delivery (${method.title})`}</dt>
          <dd className="text-sm font-medium text-zinc-900">{method.price}</dd>
        </div>
        <div className="flex items-center justify-between border-t border-zinc-200 pt-6">
          <dt className="text-base font-medium uppercase">Total</dt>
          <dd className="text-base font-medium text-zinc-900">{figures.total} + delivery</dd>
        </div>
      </dl>

      <div className="border-t border-zinc-200 px-4 py-6 sm:px-6">
        <Button className="w-full font-medium" type="submit">
          Send order on WhatsApp
        </Button>
        <FormError />
        <p className="mt-4 text-center text-xs text-zinc-500">
          Your order opens in WhatsApp. We’ll confirm availability, delivery fee and bank details for payment.
        </p>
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
