import NotFoundContent from '@/components/not-found-content'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you were looking for has been renamed or retired.',
}

// Catches `notFound()` from a product, post or order page. It sits below the shop
// layout, so the header, footer and drawers come for free — and cost nothing extra,
// since every page under this segment already loads them.
export default function NotFound() {
  return (
    <div className="container py-24 lg:py-32">
      <NotFoundContent />
    </div>
  )
}
