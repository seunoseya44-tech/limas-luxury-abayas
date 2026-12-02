import { ShareButton } from '@/components/share-button'
import { WishlistButton } from '@/components/wishlist-button'
import { siteUrl } from '@/site'
import clsx from 'clsx'

const round =
  'flex size-8 cursor-pointer items-center justify-center rounded-full bg-white text-zinc-900 [&>svg]:size-4'

/** Save and Share as two round glyphs over the top-right corner of a product's gallery. */
export function ProductImageActions({
  handle,
  title,
  className,
}: {
  handle: string
  title: string
  className?: string
}) {
  return (
    <div className={clsx(className, 'absolute top-3 right-3 z-1 flex flex-col gap-2')}>
      <WishlistButton handle={handle} title={title} className={round} />
      <ShareButton url={new URL(`/products/${handle}`, siteUrl).toString()} title={title} className={round} />
    </div>
  )
}
