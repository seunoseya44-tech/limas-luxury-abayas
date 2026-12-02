'use client'

import { Button } from '@/components/button'
import { Divider } from '@/components/divider'
import { Heading } from '@/components/heading'
import ProductCard from '@/components/product-card'
import { Text } from '@/components/text'
import type { TProductItem } from '@/data'
import { matchesSearch } from '@/lib/product-filters'
import { useQuery } from '@/lib/query'
import { Search01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useRouter } from 'next/navigation'
import type { FormEvent } from 'react'

/**
 * The search box, its count and its results. The route is prerendered once,
 * as "Nothing searched yet"; the browser reads `?q=` after hydration and
 * narrows the catalogue the server handed it. A search from the box moves in
 * place, so the bag and everything else in memory comes along.
 */
export function SearchView({ catalogue }: { catalogue: TProductItem[] }) {
  const router = useRouter()
  const query = (useQuery().get('q') ?? '').trim()
  const products = catalogue.filter((p) => matchesSearch(p, query))

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const term = String(new FormData(event.currentTarget).get('q') ?? '').trim()
    router.push(term ? `/search?q=${encodeURIComponent(term)}` : '/search')
  }

  return (
    <>
      <div className="flex flex-col items-center py-14 text-center lg:py-20">
        <Heading bigger level={1}>
          <span data-slot="dim">Search the</span>
          <br />
          <span data-slot="italic">whole shop</span>
        </Heading>

        {/* A GET form: a search is an address that survives a refresh and can be shared as a link */}
        <form action="/search" onSubmit={handleSubmit} className="mt-10 w-full max-w-xl">
          <label htmlFor="search-field" className="sr-only">
            Search for products
          </label>
          <div className="flex items-center gap-x-3 rounded-full border border-zinc-950/15 px-5 py-3 focus-within:border-zinc-950">
            <HugeiconsIcon icon={Search01Icon} size={22} color="currentColor" strokeWidth={1} />
            <input
              id="search-field"
              type="search"
              name="q"
              key={query}
              defaultValue={query}
              placeholder="Try “serum”, “chiffon” or “tote”"
              autoComplete="off"
              className="w-full bg-transparent py-1 text-sm/6 uppercase placeholder:normal-case focus-visible:outline-none"
            />
            <button type="submit" className="cursor-pointer text-sm/6 font-medium uppercase">
              Search
            </button>
          </div>
        </form>

        {query ? (
          <Text className="mt-6 text-zinc-500">
            {products.length} {products.length === 1 ? 'result' : 'results'} for “{query}”
          </Text>
        ) : (
          <Text className="mt-6 max-w-md text-zinc-500">
            Type a product, a brand or an ingredient and we will pull up everything that matches.
          </Text>
        )}
      </div>

      <Divider />

      <div className="pt-10 pb-16 sm:pt-12 sm:pb-24">
        {products.length ? (
          <div className="grid grid-cols-1 gap-y-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-7 xl:grid-cols-4">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index === 0} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center py-10 text-center sm:py-16">
            <Heading fontSize="text-2xl">
              {query ? (
                <>
                  Nothing matched <span data-slot="italic">“{query}”</span>
                </>
              ) : (
                <span data-slot="italic">Nothing searched yet</span>
              )}
            </Heading>
            <Text className="mt-4 max-w-md text-zinc-500">
              {query
                ? 'Try a shorter word — “serum” rather than “vitamin c serum” — or take a look at everything we carry.'
                : 'Or skip the typing and browse the full catalogue.'}
            </Text>
            <Button outline href="/collections/all" className="mt-8">
              Browse all products
            </Button>
          </div>
        )}
      </div>
    </>
  )
}
