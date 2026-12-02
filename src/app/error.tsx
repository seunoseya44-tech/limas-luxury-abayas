'use client'

import { Heading } from '@/components/heading'
import StarSvg from '@/components/star-svg'
import { Text } from '@/components/text'
import Link from 'next/link'
import { useEffect } from 'react'

// An error boundary is client code that every route carries, so this file styles
// its two controls by hand rather than importing `Button` — that would pull
// Headless UI into the bundle of every page in the shop to serve a page almost
// nobody sees. It also skips the shop layout on purpose: the header reads from
// the data layer, and whatever broke may well be that read.
const buttonBase =
  'inline-flex shrink-0 items-center justify-center rounded-full px-5 py-3.5 text-sm/none uppercase sm:px-6 sm:py-4'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Point this at Sentry, Axiom or whichever reporter you use.
    console.error(error)
  }, [error])

  return (
    <div className="container flex min-h-dvh flex-col items-center justify-center py-24 text-center">
      <StarSvg />

      <Heading bigger level={1} className="mt-5">
        <span data-slot="dim">Something</span>
        <br />
        <span data-slot="italic">came apart</span>
      </Heading>

      <Text className="mt-6 max-w-md text-zinc-500">
        This page failed to load. Trying again usually settles it — if it does not, the rest of the shop is still here.
      </Text>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className={`${buttonBase} cursor-pointer bg-zinc-900 text-white hover:bg-zinc-800`}
        >
          Try again
        </button>
        <Link href="/" className={`${buttonBase} border border-zinc-950/15 text-zinc-950 hover:border-zinc-950/30`}>
          Back to home
        </Link>
      </div>

      {error.digest ? <Text className="mt-8 text-xs text-zinc-400">Reference {error.digest}</Text> : null}
    </div>
  )
}
