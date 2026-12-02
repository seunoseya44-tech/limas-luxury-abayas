'use client'

import { Button } from '@/components/button'
import { Text } from '@/components/text'
import { type RefObject, useEffect, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'

const subscribeNever = () => () => {}

/**
 * The price and Add to cart, pinned to the foot of a phone. On a phone the
 * form's own button sits a thousand pixels down the page; the bar comes up
 * while that button is off the screen (not reached yet, or scrolled past) and
 * goes down while it, or the footer, is in view, so it never doubles the
 * button or covers the last line. It sits at `z-5`: above the page, under the
 * header's search panel and under every drawer and dialog (`z-50`). It is
 * drawn in the body, outside the sticky column the form lives in, so that
 * layer is the page's.
 */
export function ProductActionBar({
  price,
  detail,
  watch,
  onAdd,
}: {
  price: string
  /** The choice so far: "Brown / Large × 2". */
  detail: string
  /** The form's own Add to cart button. */
  watch: RefObject<HTMLElement | null>
  onAdd: () => void
}) {
  const mounted = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  )
  // Down until the observers report: the button is in view until we hear it is not.
  const [buttonInView, setButtonInView] = useState(true)
  const [footerInView, setFooterInView] = useState(false)
  const up = !buttonInView && !footerInView

  useEffect(() => {
    const button = watch.current
    const footer = document.querySelector('footer')
    const observers: IntersectionObserver[] = []
    if (button) {
      const io = new IntersectionObserver(([entry]) => setButtonInView(entry.isIntersecting))
      io.observe(button)
      observers.push(io)
    }
    if (footer) {
      const io = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting))
      io.observe(footer)
      observers.push(io)
    }
    return () => observers.forEach((io) => io.disconnect())
  }, [watch])

  // A toast stands above the bar while it is up (tailwind.css reads this).
  useEffect(() => {
    if (!up) return
    document.documentElement.dataset.bottomBar = ''
    return () => {
      delete document.documentElement.dataset.bottomBar
    }
  }, [up])

  if (!mounted) return null

  return createPortal(
    <div
      inert={!up}
      aria-hidden={!up}
      className={
        'fixed inset-x-0 bottom-0 z-5 border-t border-zinc-900/10 bg-white shadow-[0_-8px_24px_-12px_rgb(0_0_0/0.18)] transition-[transform,visibility] duration-300 ease-out lg:hidden ' +
        (up ? 'translate-y-0' : 'invisible translate-y-full')
      }
    >
      <div className="container flex items-center justify-between gap-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="min-w-0">
          <Text className="text-base tabular-nums">{price}</Text>
          {detail ? <Text className="truncate text-xs text-zinc-500">{detail}</Text> : null}
        </div>
        <Button color="dark" type="button" onClick={onAdd} className="shrink-0 cursor-pointer">
          Add to cart
        </Button>
      </div>
    </div>,
    document.body
  )
}
