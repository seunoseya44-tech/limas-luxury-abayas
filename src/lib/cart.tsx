'use client'

// The bag. One store in memory (`lib/store.ts`) holds it from the product page
// to the confirmation: it carries across client navigations, and a reload
// starts the demo over.
//
// Until the shopper first changes it, the store holds nothing and the bag is
// the seed: `getCartProducts()`'s lines exactly as typed, which the shop layout
// hands down as a prop (`CartProvider`) so no client file imports the data.
// While the bag rests, each page prints its own typed totals; from the first
// change every figure on every page comes from the lines through `cartTotals`.
//
// A line carries what it draws — title, price, photograph, colour, size — so a
// product added from a page draws the same everywhere without the client
// shipping the catalogue.

import * as React from 'react'
import { createStore } from './store'

export type CartLine = {
  id: string
  handle: string
  name: string
  /** The price as drawn: the seed's typed text, or the product's price formatted once. */
  price: string
  /** The unit price the totals read. */
  amount: number
  color: string
  size?: string
  quantity: number
  imageSrc: string
  imageAlt: string
  inStock: boolean
  leadTime?: string
}

/** A seed line as `getCartProducts()` types it. */
export type SeedLine = {
  id: number
  name: string
  handle: string
  price: string
  color: string
  size?: string
  inStock: boolean
  leadTime?: string
  imageSrc: string
  imageAlt: string
  quantity: number
}

/** `null` while the bag rests on its seed. */
const cart = createStore<CartLine[] | null>({ initial: null, persist: 'bag' })

const SeedContext = React.createContext<CartLine[]>([])

export const MAX_QUANTITY = 99

export const parsePrice = (price: string) => Number(price.replace(/[^0-9.]/g, '')) || 0

/** One text node, as the template prints a price it was typed with. */
export { formatPrice } from './format'
import { formatPrice } from './format'

export const toCartLines = (seed: SeedLine[]): CartLine[] =>
  seed.map((line) => ({ ...line, id: `typed-${line.id}`, amount: parsePrice(line.price) }))

export function CartProvider({ seed, children }: { seed: SeedLine[]; children: React.ReactNode }) {
  const lines = React.useMemo(() => toCartLines(seed), [seed])
  return <SeedContext.Provider value={lines}>{children}</SeedContext.Provider>
}

export const lineId = (handle: string, color: string, size = '') => [handle, color, size].join('|')

export type NewLine = Omit<CartLine, 'id' | 'inStock' | 'leadTime'>

/** The bag as every page reads it, and the writes that leave the seed. */
export function useCart() {
  const seed = React.useContext(SeedContext)
  const stored = cart.useValue()
  const resting = stored === null
  const lines = stored ?? seed

  const update = (next: (current: CartLine[]) => CartLine[]) => cart.set((current) => next(current ?? seed))

  return {
    lines,
    resting,
    count: lines.reduce((sum, l) => sum + l.quantity, 0),
    add: (line: NewLine) => {
      const id = lineId(line.handle, line.color, line.size)
      update((current) => {
        const existing = current.find((l) => l.id === id)
        return existing
          ? current.map((l) =>
              l.id === id ? { ...l, quantity: Math.min(MAX_QUANTITY, l.quantity + line.quantity) } : l
            )
          : [...current, { ...line, id, inStock: true }]
      })
    },
    setQuantity: (id: string, quantity: number) =>
      update((current) =>
        current.map((l) => (l.id === id ? { ...l, quantity: Math.max(1, Math.min(MAX_QUANTITY, quantity)) } : l))
      ),
    remove: (id: string) => update((current) => current.filter((l) => l.id !== id)),
  }
}

/** Empties the bag once an order is placed. */
export const clearCart = () => cart.set([])

export type Totals = { subtotal: number; shipping: number; tax: number; total: number }

/** The typed figures a page prints while the bag rests, as drawn. */
export type TypedTotals = { subtotal: string; shipping: string; tax: string; total: string }

/** No tax is added on the storefront: prices shown are final. */
export const TAX_RATE = 0

const round2 = (n: number) => Math.round(n * 100) / 100

/**
 * Every figure the bag prints. Each part is rounded before it is added, so the
 * total is the sum of the rows drawn above it. An empty bag ships nothing.
 */
export function cartTotals(lines: Pick<CartLine, 'amount' | 'quantity'>[], shipping: number): Totals {
  const subtotal = round2(lines.reduce((sum, l) => sum + l.amount * l.quantity, 0))
  const ship = lines.length ? shipping : 0
  const tax = round2((subtotal + ship) * TAX_RATE)
  return { subtotal, shipping: ship, tax, total: round2(subtotal + ship + tax) }
}

export const formatTotals = (t: Totals): TypedTotals => ({
  subtotal: formatPrice(t.subtotal),
  shipping: formatPrice(t.shipping),
  tax: formatPrice(t.tax),
  total: formatPrice(t.total),
})
