'use client'

import { useAside } from '@/components/aside'
import { formatPrice, useCart } from '@/lib/cart'
import type { ReactNode } from 'react'

/** What a card hands the bag: the product as it rests, in its default colour and size. */
export type QuickAddProduct = {
  handle: string
  title: string
  price: number
  imageSrc: string
  selected_options: { name: string; value: string }[]
}

/** Adds one of a product in its default variant and opens the bag. */
export function useQuickAdd(product: QuickAddProduct) {
  const { add } = useCart()
  const { open } = useAside()
  return () => {
    const { handle, title, price, imageSrc, selected_options } = product
    add({
      handle,
      name: title,
      price: formatPrice(price),
      amount: price,
      color: selected_options.find((o) => o.name === 'Color')?.value ?? '',
      size: selected_options.find((o) => o.name !== 'Color')?.value,
      quantity: 1,
      imageSrc,
      imageAlt: title,
    })
    open('cart')
  }
}

/** The bag glyph on a product card, drawn as the release drew it, as a real button. */
export function CardAddButton({
  product,
  className,
  children,
}: {
  product: QuickAddProduct
  className?: string
  children: ReactNode
}) {
  const quickAdd = useQuickAdd(product)
  return (
    <button type="button" className={className} onClick={quickAdd}>
      <span className="sr-only">{`Add ${product.title} to cart`}</span>
      {children}
    </button>
  )
}
