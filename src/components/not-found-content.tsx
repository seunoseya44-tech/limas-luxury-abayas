import { Heading } from '@/components/heading'
import StarSvg from '@/components/star-svg'
import { Text } from '@/components/text'
import Link from 'next/link'

// Rendered by both 404 boundaries — the root one for a URL that matches no route,
// and the shop one for a product, post or order that no longer exists. The two
// pills are styled by hand rather than with `Button`: the root boundary ships with
// every route, so anything it imports lands in the bundle of every page.
const pill =
  'inline-flex shrink-0 items-center justify-center rounded-full border px-5 py-3.5 text-sm/none uppercase sm:px-6 sm:py-4'

export default function NotFoundContent() {
  return (
    <div className="flex flex-col items-center text-center">
      <StarSvg />

      <Heading bigger level={1} className="mt-5">
        <span data-slot="dim">404</span>
        <br />
        <span data-slot="italic">nothing here</span>
      </Heading>

      <Text className="mt-6 max-w-md text-zinc-500">
        This page has been renamed or retired. The rest of the shop is still where you left it.
      </Text>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className={`${pill} border-zinc-950/90 bg-zinc-900 text-white hover:bg-zinc-800`}>
          Back to home
        </Link>
        <Link href="/collections/all" className={`${pill} border-zinc-950/15 text-zinc-950 hover:bg-zinc-950/[2.5%]`}>
          Browse all products
        </Link>
      </div>

      <Text className="mt-8 text-zinc-500">
        Looking for something specific?{' '}
        <Link href="/search" className="underline underline-offset-4 hover:text-zinc-900">
          Search the shop
        </Link>
      </Text>
    </div>
  )
}
