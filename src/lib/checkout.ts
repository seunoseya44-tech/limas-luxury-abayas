// Checkout: the delivery the shopper picks, and the order "Send order on
// WhatsApp" places from the bag and the form. Payment is arranged directly with
// Limas Luxury Abayas on WhatsApp (bank transfer), so no card details are taken.

import { type CartLine, type TypedTotals } from './cart'
import { createStore } from './store'

export const deliveryMethods = [
  { id: 'lagos', title: 'Within Lagos', turnaround: '1–3 business days', price: 'Fee confirmed on WhatsApp', amount: 0 },
  { id: 'nationwide', title: 'Nationwide', turnaround: '3–7 business days', price: 'Fee confirmed on WhatsApp', amount: 0 },
  { id: 'international', title: 'International', turnaround: '7–14 business days', price: 'Fee confirmed on WhatsApp', amount: 0 },
  { id: 'pickup', title: 'Pickup', turnaround: 'Collect your order in person', price: 'Free', amount: 0 },
] as const

export type DeliveryId = (typeof deliveryMethods)[number]['id']

export const delivery = createStore<DeliveryId>({ initial: 'lagos' })

export const deliveryById = (id: DeliveryId) => deliveryMethods.find((m) => m.id === id) ?? deliveryMethods[0]

/** An order as sent: the lines it held and the figures the checkout printed. */
export type PlacedOrder = {
  number: string
  lines: CartLine[]
  totals: TypedTotals
  email: string
  phone: string
  name: string
  address: string[]
  note: string
  delivery: DeliveryId
  whatsappUrl: string
}

export const placedOrder = createStore<PlacedOrder | null>({ initial: null, persist: 'last-order' })
