'use client'

import { Button } from '@/components/button'
import ProductCard from '@/components/product-card'
import { PastLastPage, QueryPager } from '@/components/query-pager'
import { Text } from '@/components/text'
import type { TProductItem } from '@/data'
import { matches, sortProducts, useFilters, usePage, useSort } from '@/lib/product-filters'

/** The list as the shopper narrowed it: filtered once they press a filter, then sorted. */
function useResults(products: TProductItem[]) {
  const { state, resting, clear } = useFilters()
  const [sort] = useSort()
  const list = sortProducts(resting ? products : products.filter((p) => matches(p, state)), sort)
  return { list, resting, clear }
}

/** "8 products" beside the sort: the whole list at rest, the narrowed one after. */
export function ResultCount({ products, className }: { products: TProductItem[]; className?: string }) {
  const { list } = useResults(products)
  // two text nodes, as the release drew them: the figure, then the word
  return (
    <Text className={className}>
      {list.length}
      {list.length === 1 ? ' product' : ' products'}
    </Text>
  )
}

/**
 * The grid and its pager. The server draws every product in the order typed;
 * the browser narrows, sorts and pages it from the query. A page holds as many
 * cards as the page draws at rest; the pager keeps the release's row of pages.
 */
export function ProductResults({
  products,
  pages,
  gridClassName,
  pagerClassName,
}: {
  products: TProductItem[]
  pages: number
  gridClassName: string
  pagerClassName: string
}) {
  const { list, resting, clear } = useResults(products)
  const [page] = usePage()
  const pageSize = products.length
  const shown = list.slice((page - 1) * pageSize, page * pageSize)

  return (
    <>
      {shown.length ? (
        <div className={gridClassName}>
          {shown.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index === 0} />
          ))}
        </div>
      ) : list.length ? (
        <PastLastPage page={page} total={list.length} noun="products" />
      ) : (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <Text>No products match these filters</Text>
          <Text className="text-xs text-zinc-500">Untick a filter, or clear them all to see every product.</Text>
          <Button outline onClick={clear}>
            Clear filters
          </Button>
        </div>
      )}

      {/* a narrowed list fits on one page, so the release's row of pages goes with the filter */}
      {(resting || list.length === products.length) && <QueryPager pages={pages} className={pagerClassName} />}
    </>
  )
}
