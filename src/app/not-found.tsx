import { Logo } from '@/app/logo'
import NotFoundContent from '@/components/not-found-content'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you were looking for has been renamed or retired.',
}

// Shown for a URL that matches no route at all. It carries its own minimal chrome
// instead of the shop layout, because this boundary is part of every route: pulling
// the header, footer and drawers in here would put them in the bundle of every page
// to serve one that is almost never seen. A shop page that calls `notFound()` gets
// the full layout from the boundary in `(shop)/(other-pages)`.
export default function NotFound() {
  return (
    <div className="container flex min-h-dvh flex-col">
      <div className="py-8">
        <Link href="/" aria-label="Limas Luxury Abayas — back to home" className="inline-block">
          <Logo />
        </Link>
      </div>

      <div className="flex grow items-center justify-center pb-24">
        <NotFoundContent />
      </div>
    </div>
  )
}
