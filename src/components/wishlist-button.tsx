'use client'

import { toast } from '@/components/toast'
import { useWishlist } from '@/lib/wishlist'
import { HeartIcon as HeartOutline } from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid'

/**
 * The heart: the round glyph over a product photograph. One toggle with one
 * name, so a screen reader hears the state from `aria-pressed`, not from a
 * label that changes.
 */
export function WishlistButton({ handle, title, className }: { handle: string; title: string; className?: string }) {
  const { has, toggle } = useWishlist()
  const saved = has(handle)
  const Icon = saved ? HeartSolid : HeartOutline

  const press = () => toast(toggle(handle) ? 'Saved to your wishlist' : 'Removed from your wishlist')

  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={press}
      className={
        className ?? 'block cursor-pointer rounded-full bg-white p-1.5 text-zinc-500 aria-pressed:text-zinc-900'
      }
    >
      <span className="sr-only">{`Save ${title} to wishlist`}</span>
      <Icon aria-hidden="true" className="h-4 w-4" />
    </button>
  )
}
