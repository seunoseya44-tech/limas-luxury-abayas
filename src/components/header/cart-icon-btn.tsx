'use client'

import { useCart } from '@/lib/cart'
import { ShoppingBag03Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useAside } from '../aside'

const CartIconBtn = () => {
  const { open: openAside } = useAside()
  const { count } = useCart()
  return (
    <button
      type="button"
      className="-m-2.5 inline-flex cursor-pointer items-center justify-center rounded-md p-2.5"
      onClick={() => openAside('cart')}
    >
      <span className="sr-only">{`Open cart, ${count} items`}</span>
      <HugeiconsIcon icon={ShoppingBag03Icon} size={24} color="currentColor" strokeWidth={1} />
      <span aria-hidden="true" className="text-xs leading-none">
        {`(${count})`}
      </span>
    </button>
  )
}

export default CartIconBtn
