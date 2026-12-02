'use client'

import { formatPrice } from '@/lib/format'

import Image from '@/components/image'
import type { TProductItem } from '@/data'
import { PlusSignIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import clsx from 'clsx'
import { useQuickAdd } from './add-to-cart-button'
import { ButtonCircle } from './button'
import { Text, TextLink } from './text'

interface ProductCardProps {
  product: TProductItem
  className?: string
  imageRatio?: string
}

export default function ProductCardHorizontal({ product, className, imageRatio = 'aspect-[1/1]' }: ProductCardProps) {
  const { title, price, selected_options, featured_image, handle, images } = product
  const quickAdd = useQuickAdd({
    handle,
    title,
    price,
    imageSrc: images[0]?.src ?? '/images/placeholder.webp',
    selected_options,
  })

  // find the product color
  const color = selected_options.find((option) => option.name === 'Color')?.value
  // // find the product size
  const size = selected_options.find((option) => option.name === 'Size')?.value

  return (
    <div className={clsx('group/prd relative flex w-full justify-between', className)}>
      {/* Product Image */}
      <div className="flex gap-4">
        <div className={clsx('relative w-24', imageRatio)}>
          <Image
            src={images[0] || '/images/placeholder.webp'}
            alt={title}
            fill
            className="z-0 rounded-lg object-cover"
            sizes="6rem"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <TextLink className="leading-tight sm:leading-6" href={`/products/${handle}`}>
            <span className="absolute inset-0"></span>
            {title}
          </TextLink>
          <Text className="mt-0.5 text-xs text-zinc-500">{color ?? size ?? ''}</Text>
          <Text className="mt-auto leading-tight sm:leading-6">{formatPrice(price)}</Text>
        </div>
      </div>

      <div className="relative self-center">
        <ButtonCircle className="!sm:p-3 !p-2.5" onClick={quickAdd}>
          <span className="sr-only">Add to cart</span>
          <HugeiconsIcon icon={PlusSignIcon} size={20} color="currentColor" strokeWidth={1} />
        </ButtonCircle>
      </div>
    </div>
  )
}
