// A product list a shopper narrows: the filters, the sort and the page, each
// held in the URL query, so `/collections/all?color=black&sort=price-asc`
// lands already narrowed, a reload keeps it, and the route stays static.
//
// The server draws every list whole, as it rests: no filter, the typed order,
// page 1. A list whose query holds no filter key is at rest — its controls show
// the ticks the release drew and its count the whole list. From the first
// filter the shopper presses, every tick and count is theirs.
//
// Each filter's query key is its section id. `matches` is the one matcher, and
// `productData` beside it returns as `data-*` exactly what `matches` and
// `sortProducts` read, so a card carries what decides whether it shows. Keep
// the three in step.

import type { TProductItem } from '@/data'
import { oneOf, page as pageCodec, useQuery, useQueryParam, writeQuery } from './query'

export const FILTER_KEYS = ['category', 'brand', 'color', 'sizes'] as const
export type FilterKey = (typeof FILTER_KEYS)[number]
export type FilterState = Record<FilterKey, string[]>

export const sortOptions = [
  { value: 'popular', name: 'Most Popular' },
  { value: 'rating', name: 'Best Rating' },
  { value: 'newest', name: 'Newest' },
  { value: 'price-asc', name: 'Price: Low to High' },
  { value: 'price-desc', name: 'Price: High to Low' },
] as const
export type SortValue = (typeof sortOptions)[number]['value']

/** Lower-case words joined by dashes: "Light Blue" → "light-blue". */
export const slug = (name: string) =>
  name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const optionValues = (p: TProductItem, name: string) =>
  p.options?.find((o) => o.name === name)?.optionValues.map((v) => v.name) ?? []

/** The colour words a product comes in: "Light Blue" is light and blue. */
const colorWords = (p: TProductItem) => [...new Set(optionValues(p, 'Color').flatMap((c) => slug(c).split('-')))]
const sizesOf = (p: TProductItem) => optionValues(p, 'Size').map(slug)
/** A product's categories: its collections and its tags, as slugs. */
const categoriesOf = (p: TProductItem) => [
  ...new Set([...(p.collections ?? []).map((c) => c.handle), ...(p.tags ?? []).map(slug)]),
]

/** True when the product passes every filter that has a pick. */
export function matches(p: TProductItem, filters: FilterState) {
  const read: Record<FilterKey, string[]> = {
    category: categoriesOf(p),
    brand: [slug(p.vendor)],
    color: colorWords(p),
    sizes: sizesOf(p),
  }
  return FILTER_KEYS.every((key) => !filters[key].length || filters[key].some((v) => read[key].includes(v)))
}

const sorts: Record<SortValue, ((a: TProductItem, b: TProductItem) => number) | null> = {
  // The shop's own order: this demo has no sales or ratings to rank on.
  popular: null,
  rating: null,
  newest: (a, b) => b.id - a.id,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
}

export const sortProducts = (products: TProductItem[], sort: SortValue | null) => {
  const compare = sort && sorts[sort]
  return compare ? [...products].sort(compare) : products
}

/** The words a search matches: the title, the brand and the tags. */
export const searchText = (p: TProductItem) => [p.title, p.vendor, ...(p.tags ?? [])].join(' ').toLowerCase()

/** True when the whole phrase is in the product's words, as the shop's search has always matched. */
export const matchesSearch = (p: TProductItem, q: string) => {
  const term = q.trim().toLowerCase()
  return !!term && [p.title, p.vendor, ...(p.tags ?? [])].some((field) => field.toLowerCase().includes(term))
}

/** What `matches`, `matchesSearch` and `sortProducts` read, as `data-*`, spread on a card's root. */
export function productData(p: TProductItem) {
  return {
    'data-handle': p.handle,
    'data-id': p.id,
    'data-category': categoriesOf(p).join(' '),
    'data-brand': slug(p.vendor),
    'data-color': colorWords(p).join(' '),
    'data-sizes': sizesOf(p).join(' '),
    'data-price': p.price,
    'data-search': searchText(p),
  }
}

// ---------------------------------------------------------------- the query

const parseList = (raw: string | null) => (raw === null ? [] : raw.split(',').filter(Boolean))

/** The filters as the query holds them, and whether it holds none (at rest). */
export function useFilters() {
  const query = useQuery()
  const resting = FILTER_KEYS.every((key) => !query.has(key))
  const state = Object.fromEntries(FILTER_KEYS.map((key) => [key, parseList(query.get(key))])) as FilterState

  /** Ticks or unticks one option. The first press starts from no ticks: the
   *  ones drawn at rest are the release's picture, not the shopper's. */
  const toggle = (key: FilterKey, value: string) => {
    const current = state[key]
    const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value]
    // an empty key still says "the shopper has filtered", so the list stays theirs
    writeQuery({ [key]: next.join(','), page: null })
  }

  /** Unticks everything and shows the whole list. */
  const clear = () =>
    writeQuery({ ...Object.fromEntries(FILTER_KEYS.map((key) => [key, null])), category: '', page: null })

  return { state, resting, toggle, clear }
}

/** How many ticks a section shows: the release's while at rest, the shopper's after. */
export const tickCount = (resting: boolean, typed: number, picked: string[]) => (resting ? typed : picked.length)

const sortCodec = oneOf(sortOptions.map((o) => o.value))

export function useSort(): [SortValue | null, (next: SortValue) => void] {
  const [sort] = useQueryParam<SortValue | null>('sort', null, {
    parse: sortCodec.parse,
    format: (v) => v ?? '',
  })
  return [sort, (next) => writeQuery({ sort: next, page: null })]
}

export const usePage = () => useQueryParam('page', 1, pageCodec)
