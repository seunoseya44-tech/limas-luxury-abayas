'use client'

import { useAside } from '@/components/aside'
import Breadcrumb from '@/components/breadcrumb'
import ButtonLargeWithIcon from '@/components/button-large-with-icon'
import { Heading } from '@/components/heading'
import InputNumber from '@/components/input-number'
import { ProductActionBar } from '@/components/product-action-bar'
import { Text } from '@/components/text'
import type { TProductItem } from '@/data'
import { formatPrice, useCart } from '@/lib/cart'
import { ShoppingBag03Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import clsx from 'clsx'
import { useRef, useState } from 'react'

export function ProductForm({ product }: { product: TProductItem }) {
  const { open: openAside } = useAside()
  const { add } = useCart()
  const { options, selected_options, collections, title, price, handle, images } = product
  const status = 'in stock'

  const collection = collections[0]

  const [quantity, setQuantity] = useState(1)
  const [stateSelectedOption, setStateSelectedOption] = useState<{ name: string; value: string }[]>(selected_options)
  // The heading names the colour picked, which rests on the product's own.
  const currentColor = stateSelectedOption.find((option) => option.name === 'Color')?.value

  // the form's own button: the phone bar comes up once it has scrolled out of view
  const addButton = useRef<HTMLElement>(null)

  const addToCart = () => {
    const picked = (name: string) => stateSelectedOption.find((option) => option.name === name)?.value
    add({
      handle,
      name: title,
      price: formatPrice(price),
      amount: price,
      color: picked('Color') ?? '',
      // the second option: a size, a pack size, a weight
      size: stateSelectedOption.find((option) => option.name !== 'Color')?.value,
      quantity,
      imageSrc: images[0]?.src ?? '/images/placeholder.webp',
      imageAlt: title,
    })
    openAside('cart')
  }

  const breadcrumbs = [
    { id: 1, name: 'Home', href: '/' },
    // a product does not have to belong to a collection
    ...(collection ? [{ id: 2, name: collection.title, href: '/collections/all' }] : []),
  ]
  //
  return (
    <div>
      {/* ---------- HEADING ----------  */}
      <div>
        <Breadcrumb breadcrumbs={breadcrumbs} currentPage={title} />

        <Heading level={1} className="mt-4" title={title} bigger>
          {currentColor ? (
            <>
              <span data-slot="italic">{currentColor}</span>
              <br />
            </>
          ) : null}
          <span className="lowercase" data-slot="dim">
            {title}
          </span>
        </Heading>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <div className="rounded-full bg-zinc-900 px-5 py-2">
            <Text className="text-xs text-white">{product.vendor}</Text>
          </div>
          <Text className="text-xl">{formatPrice(price)}</Text>
        </div>
      </div>

      {/* ---------- ADD TO CART FORM ----------  */}
      <form className="mt-10 block">
        {/* Variants */}
        <div className="flex flex-col gap-7">
          {options?.map(({ name: optionName, optionValues }) => {
            return (
              <div key={optionName}>
                <Text>{optionName}</Text>

                <div
                  className={clsx(
                    'mt-2',
                    optionName === 'Color' ? 'flex items-center gap-x-3' : 'flex flex-wrap gap-3'
                  )}
                >
                  {optionValues.map(({ name, swatch }) => {
                    const selected = stateSelectedOption.some((opt) => opt.name === optionName && opt.value === name)
                    const inStock = true
                    const url = '#'

                    return (
                      <button
                        type="button"
                        key={optionName + name}
                        className={clsx(
                          'block shrink-0 rounded-full [--ring-offset:4px]',
                          inStock ? 'cursor-pointer' : 'cursor-not-allowed'
                        )}
                        disabled={!inStock}
                        aria-pressed={selected}
                        aria-label={`${optionName}: ${name}${inStock ? '' : ' (out of stock)'}`}
                        onClick={() => {
                          setStateSelectedOption((prev) => {
                            const newOptions = [...prev]
                            const optionIndex = newOptions.findIndex((opt) => opt.name === optionName)
                            if (optionIndex !== -1) {
                              newOptions[optionIndex] = { name: optionName, value: name }
                            } else {
                              newOptions.push({ name: optionName, value: name })
                            }
                            return newOptions
                          })
                        }}
                      >
                        <ProductOptionSwatch swatch={swatch} name={name} isSelected={selected} inStock={inStock} />
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Add to cart button */}
        <div className="mt-14 flex flex-col gap-8">
          <InputNumber className="gap-x-5" name="quantity" label="Qty" defaultValue={quantity} onChange={setQuantity} />
          <ButtonLargeWithIcon
            icon={<HugeiconsIcon icon={ShoppingBag03Icon} size={20} color="currentColor" strokeWidth={1.5} />}
            onClick={addToCart}
            ref={addButton}
          >
            Add to cart
          </ButtonLargeWithIcon>
        </div>
      </form>

      {/* Phone: the price and Add to cart follow the reader once the form's button is off the screen */}
      <ProductActionBar
        price={formatPrice(price)}
        detail={stateSelectedOption.map((option) => option.value).join(' / ') + (quantity > 1 ? ` × ${quantity}` : '')}
        watch={addButton}
        onAdd={addToCart}
      />
    </div>
  )
}

type TSwatch = {
  color?: string | null
  image?: {
    src: string
    alt?: string
  } | null
}
function ProductOptionSwatch({
  swatch,
  name,
  isSelected,
  inStock,
}: {
  swatch?: TSwatch | null
  name: string
  isSelected: boolean
  inStock: boolean
}) {
  const image = swatch?.image
  const color = swatch?.color

  if (!image && !color) {
    return (
      <div
        className={clsx(
          inStock ? 'cursor-pointer focus:outline-hidden' : 'cursor-not-allowed opacity-25',
          'flex shrink items-center justify-center rounded-md bg-white px-3 py-3 hover:bg-zinc-50 data-focus:ring-offset-2 sm:min-w-24 sm:flex-1',
          isSelected ? 'ring-2 ring-zinc-900' : 'ring-1 ring-zinc-200'
        )}
      >
        <Text className="line-clamp-1 font-medium">{name}</Text>
      </div>
    )
  }

  return (
    <div
      className={clsx('h-8 w-8 rounded-full', isSelected && 'ring-2 ring-slate-900 ring-offset-2')}
      style={{
        backgroundColor: color || 'transparent',
      }}
      aria-hidden="true"
    ></div>
  )
}
