import { JsonLd } from '@/components/json-ld'
import { siteUrl } from '@/site'
import clsx from 'clsx'
import Link from 'next/link'

const demoBreadcrumbs = [{ id: 1, name: 'Home', href: '/' }]

interface BreadcrumbProps {
  className?: string
  breadcrumbs?: { id: number; name: string; href: string }[]
  currentPage?: string
}

const Breadcrumb = ({ breadcrumbs = demoBreadcrumbs, className, currentPage = 'current page' }: BreadcrumbProps) => {
  // Google reads the trail from this rather than from the markup, and shows it in
  // place of the raw URL under the search result. The last item carries no `item`
  // on purpose — that is how the spec marks the page you are already on.
  const itemListElement = [
    ...breadcrumbs.map((breadcrumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: breadcrumb.name,
      item: new URL(breadcrumb.href, siteUrl).toString(),
    })),
    { '@type': 'ListItem', position: breadcrumbs.length + 1, name: currentPage },
  ]

  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement }} />

      <nav aria-label="Breadcrumb" className={clsx('text-xs/6 font-medium', className)}>
        <ol role="list" className="flex flex-wrap items-center gap-2">
          {breadcrumbs.map((breadcrumb) => (
            <li key={breadcrumb.id}>
              <div className="flex items-center gap-x-2">
                <Link href={breadcrumb.href} className="text-zinc-900 uppercase">
                  {breadcrumb.name}
                </Link>
                <svg viewBox="0 0 6 20" aria-hidden="true" className="h-5 w-auto text-zinc-300">
                  <path d="M4.878 4.34H3.551L.27 16.532h1.327l3.281-12.19z" fill="currentColor" />
                </svg>
              </div>
            </li>
          ))}
          <li>
            <span aria-current="page" className="text-zinc-500 uppercase hover:text-zinc-600">
              {currentPage}
            </span>
          </li>
        </ol>
      </nav>
    </>
  )
}

export default Breadcrumb
