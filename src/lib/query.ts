// The query is the state a filter, a search and a pager share. A link carries
// it — `/stays?type=cabins` lands on the page already filtered — and so do a
// copied address and a reload, while the route stays static: the server draws
// the page as it stands with no query, and the browser reads the address once
// it has hydrated.
//
//   const [type, setType] = useQueryParam("type", "all", oneOf(TYPE_KEYS));
//   <FilterRail options={TYPES} value={type} onValueChange={setType} />
//
// A key the address leaves out reads as its fallback, and writing the fallback
// takes the key out again, so a page at rest keeps a bare address.
//
// `useSearchParams` would read the query too, but on a prerendered page it
// hands everything under the nearest Suspense boundary to the browser, and the
// server's HTML holds the boundary's fallback where the list should be.

// `React.` rather than a named import, as in lib/today.ts: a server component
// may import a codec from this file.
import * as React from 'react'

/** How one key's text becomes a control's value and back. `parse` returns
 *  undefined for text it does not accept — a hand-typed `?page=0` — and the
 *  key then reads as its fallback. */
export type Codec<T> = {
  parse: (text: string) => T | undefined
  format: (value: T) => string
}

const listeners = new Set<() => void>()

// A write the address has not taken yet. A slider writes on every step of a
// drag, and Safari throws once a page replaces its address a hundred times in
// a few seconds, so the page follows each step at once and the address takes
// the last one when the drag rests. `from` is the address it was written over:
// a link followed in the meantime wins.
let held: { path: string; from: string; search: string } | null = null
let timer: ReturnType<typeof setTimeout> | undefined

function current() {
  const { pathname, search } = window.location
  return held && held.path === pathname && held.from === search ? held.search : search
}

function flush() {
  const write = held
  held = null
  const { pathname, search, hash } = window.location
  if (!write || write.path !== pathname || write.from !== search || write.search === search) return
  // Next.js keeps its router in step with a native `replaceState`, so a later
  // link or refresh starts from this query. Never call it while the page
  // mounts: the router takes history over in its own first effect, and a
  // write before that wipes the entry Back returns to.
  window.history.replaceState(null, '', `${pathname}${write.search}${hash}`)
}

// Every way the address changes: a write from this file; Back and Forward;
// and, where the browser has the Navigation API, a link the router follows to
// this same page with another query, which remounts nothing.
function subscribe(onChange: () => void) {
  const nav = (window as Window & { navigation?: EventTarget }).navigation
  listeners.add(onChange)
  window.addEventListener('popstate', onChange)
  nav?.addEventListener('currententrychange', onChange)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('popstate', onChange)
    nav?.removeEventListener('currententrychange', onChange)
  }
}

const empty = () => ''

/** The address's query: empty on the server and through hydration, the
 *  address's own on every render after. */
export function useQuery(): URLSearchParams {
  const search = React.useSyncExternalStore(subscribe, current, empty)
  return React.useMemo(() => new URLSearchParams(search), [search])
}

/** Sets keys in the query in place: no navigation, no scroll and no history
 *  entry, so Back still leaves the page. `null` takes a key out. Call it from
 *  what a visitor does, never from an effect that runs on mount. */
export function writeQuery(changes: Record<string, string | null>) {
  const params = new URLSearchParams(current())
  for (const [key, value] of Object.entries(changes)) {
    if (value === null) params.delete(key)
    else params.set(key, value)
  }
  const query = params.toString()
  const { pathname, search } = window.location
  held = { path: pathname, from: search, search: query ? `?${query}` : '' }
  listeners.forEach((onChange) => onChange())
  clearTimeout(timer)
  timer = setTimeout(flush, 200)
}

/** One key of the query as a control's state, `[value, set]` as `useState`
 *  gives it: the fallback on the server, through hydration and while the
 *  address leaves the key out; what the address says after that. */
export function useQueryParam<T>(key: string, fallback: T, codec: Codec<T>): [T, (next: T) => void] {
  const text = useQuery().get(key)
  const value = text === null ? fallback : (codec.parse(text) ?? fallback)
  const set = (next: T) => {
    const out = codec.format(next)
    writeQuery({ [key]: out === codec.format(fallback) ? null : out })
  }
  return [value, set]
}

/** One of a fixed set — a tab, a sort, a single-pick rail: `?type=cabins`. */
export function oneOf<T extends string>(values: readonly T[]): Codec<T> {
  return {
    parse: (text) => values.find((v) => v === text),
    format: (value) => value,
  }
}

/** Any number of a fixed set, comma-separated in the set's own order:
 *  `?amenities=wifi,kitchen`. An empty `?amenities=` is none picked, which is
 *  not the same as no key. */
export function someOf<T extends string>(values: readonly T[]): Codec<T[]> {
  return {
    parse: (text) => {
      const picked = new Set(text.split(','))
      return values.filter((v) => picked.has(v))
    },
    format: (value) => values.filter((v) => value.includes(v)).join(','),
  }
}

/** A stretch of a scale, both ends inside `[min, max]`: `?price=80-320`. */
export function span(min: number, max: number): Codec<[number, number]> {
  return {
    parse: (text) => {
      const m = /^(-?\d+(?:\.\d+)?)-(-?\d+(?:\.\d+)?)$/.exec(text)
      if (!m) return undefined
      const [lo, hi] = [Number(m[1]), Number(m[2])]
      return min <= lo && lo <= hi && hi <= max ? [lo, hi] : undefined
    },
    format: ([lo, hi]) => `${lo}-${hi}`,
  }
}

/** Words as typed — a search box's `?q=`. */
export const text: Codec<string> = {
  parse: (t) => t,
  format: (value) => value.trim(),
}

/** A page of results, counted from 1: `?page=3`. A page past the last is the
 *  pager's to clamp, since only it knows how many there are. */
export const page: Codec<number> = {
  parse: (t) => (/^[1-9]\d*$/.test(t) ? Number(t) : undefined),
  format: (value) => String(value),
}
