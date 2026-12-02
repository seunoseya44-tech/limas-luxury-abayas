import { formatPrice } from '@/lib/format'
import Image from '@/components/image'
import type { TProductItem } from '@/data'
import { productData } from '@/lib/product-filters'
import { ShoppingBagIcon } from '@heroicons/react/24/outline'
import clsx from 'clsx'
import { CardAddButton } from './add-to-cart-button'
import { Text, TextLink } from './text'
import { WishlistButton } from './wishlist-button'

interface ProductCardProps {
  product: TProductItem
  className?: string
  imageRatio?: string
  /** Set this on the few cards that sit above the fold — it preloads the image for a better LCP. */
  priority?: boolean
}

export default function ProductCard({
  product,
  className,
  imageRatio = 'aspect-3/4',
  priority = false,
}: ProductCardProps) {
  const { id, title, price, featured_image, handle, images, tags, vendor, selected_options } = product

  // find the product color
  const color = selected_options.find((option) => option.name === 'Color')?.value
  // // find the product size
  const size = selected_options.find((option) => option.name === 'Size')?.value

  return (
    <div className={clsx('group/prd relative w-full', className)} {...productData(product)}>
      {/* Product Image */}
      <div className={clsx('relative w-full', imageRatio)}>
        <Image
          src={images[0] || '/images/placeholder.webp'}
          alt={title}
          fill
          className="z-0 rounded-lg object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          priority={priority}
        />
        {images[1]?.src ? (
          <Image
            src={images[1]}
            alt={title}
            fill
            className="z-0 rounded-lg object-cover opacity-0 transition-opacity duration-300 group-hover/prd:opacity-100"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          />
        ) : null}
      </div>

      {/* Category Label */}
      <div className="absolute top-3 left-3">
        <div className="rounded-full bg-white px-3.5 py-1.5 text-xs leading-none text-zinc-900 uppercase">{vendor}</div>
      </div>

      {/* Shopping Bag Icon: adds the default variant; sits above the card's stretched link */}
      <div className="absolute top-3 right-3 z-1">
        <CardAddButton
          product={{ handle, title, price, imageSrc: images[0]?.src ?? '/images/placeholder.webp', selected_options }}
          className="block cursor-pointer rounded-full bg-white p-1.5 text-zinc-500"
        >
          <ShoppingBagIcon aria-hidden="true" className="h-4 w-4" />
        </CardAddButton>
      </div>

      {/* Heart: saves the product to the wishlist; under the bag glyph, over the stretched link. It comes up on
          hover or keyboard focus and stays once saved, so a card at rest is the release's */}
      <div className="absolute top-13 right-3 z-1 opacity-0 transition-opacity duration-300 group-hover/prd:opacity-100 has-focus-visible:opacity-100 has-aria-pressed:opacity-100">
        <WishlistButton handle={handle} title={title} />
      </div>

      {/* Product Info */}
      <div className="pt-3">
        <div className="flex justify-between">
          <TextLink href={`/products/${handle}`}>
            <span className="absolute inset-0"></span>
            {title}
          </TextLink>
          <Text className="">{formatPrice(price)}</Text>
        </div>
        <Text className="mt-0.5 text-xs text-zinc-500">{color ?? size ?? ''}</Text>
      </div>
    </div>
  )
}
