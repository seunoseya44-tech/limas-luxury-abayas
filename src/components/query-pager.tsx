'use client'

// A pager that reads `?page` and keeps the rest of the query on every link, so
// a filtered, sorted list pages as it stands. The row of pages is the one the
// release drew; Previous and Next step one page and stop at the ends.

import { Button } from '@/components/button'
import { Pagination, PaginationList, PaginationNext, PaginationPage, PaginationPrevious } from '@/components/pagination'
import { Text } from '@/components/text'
import { usePage } from '@/lib/product-filters'
import { useQuery } from '@/lib/query'
import { Children, type ReactNode } from 'react'

export function QueryPager({ pages, className }: { pages: number; className?: string }) {
  const query = useQuery()
  const [page] = usePage()
  const current = Math.min(page, pages)
  const href = (n: number) => {
    const params = new URLSearchParams(query)
    params.set('page', String(n))
    return `?${params.toString()}`
  }

  return (
    <Pagination className={className}>
      <PaginationPrevious href={href(Math.max(1, current - 1))} />
      <PaginationList>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <PaginationPage key={n} href={href(n)} current={n === current}>
            {String(n)}
          </PaginationPage>
        ))}
      </PaginationList>
      <PaginationNext href={href(Math.min(pages, current + 1))} />
    </Pagination>
  )
}

/** What a page past the last one says, with the way back to the first. */
export function PastLastPage({ page, total, noun }: { page: number; total: number; noun: string }) {
  const query = useQuery()
  const params = new URLSearchParams(query)
  params.delete('page')
  const first = params.toString()
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <Text>{`Nothing on page ${page}`}</Text>
      <Text className="text-xs text-zinc-500">{`All ${total} ${noun} fit on page 1.`}</Text>
      <Button outline href={first ? `?${first}` : '?page=1'}>
        Back to page 1
      </Button>
    </div>
  )
}

/** Server-drawn items cut to the page the query names; page 1 is the whole list as drawn. */
export function PagedItems({
  pageSize,
  noun,
  className,
  children,
}: {
  pageSize: number
  noun: string
  className?: string
  children: ReactNode
}) {
  const [page] = usePage()
  const items = Children.toArray(children)
  const shown = items.slice((page - 1) * pageSize, page * pageSize)
  if (!shown.length) return <PastLastPage page={page} total={items.length} noun={noun} />
  return <div className={className}>{shown}</div>
}
