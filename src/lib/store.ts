// What a shopper changes across pages — the bag, the wishlist, the order just
// sent — is a small store read through `useSyncExternalStore`. A store given a
// `persist` key is also saved to `localStorage`, so it survives reloads and
// return visits. The server always draws `initial`; the browser switches to the
// saved value right after hydration, so server and browser renders agree.
//
//   export const wishlist = createStore({ initial: [] as string[], persist: 'wishlist' })
//   const handles = wishlist.useValue()
//   wishlist.set((handles) => [...handles, 'noor-classic-black-abaya'])

import * as React from 'react'

export type Store<T> = {
  get: () => T
  set: (next: T | ((current: T) => T)) => void
  useValue: () => T
}

const STORAGE_PREFIX = 'limas:'

export function createStore<T>({ initial, persist }: { initial: T; persist?: string }): Store<T> {
  const listeners = new Set<() => void>()
  let value = initial
  let loaded = !persist

  const load = () => {
    if (loaded || typeof window === 'undefined') return
    loaded = true
    try {
      const raw = window.localStorage.getItem(STORAGE_PREFIX + persist)
      if (raw !== null) value = JSON.parse(raw) as T
    } catch {
      // Private mode or corrupt data: keep `initial`.
    }
  }

  const get = () => {
    load()
    return value
  }

  const set = (next: T | ((current: T) => T)) => {
    load()
    value = typeof next === 'function' ? (next as (current: T) => T)(value) : next
    if (persist && typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_PREFIX + persist, JSON.stringify(value))
      } catch {
        // Storage full or blocked: the value still lives in memory.
      }
    }
    listeners.forEach((onChange) => onChange())
  }

  const subscribe = (onChange: () => void) => {
    listeners.add(onChange)
    // Another tab changed the saved value: pick it up.
    const onStorage = (e: StorageEvent) => {
      if (persist && e.key === STORAGE_PREFIX + persist) {
        loaded = false
        load()
        onChange()
      }
    }
    if (persist) window.addEventListener('storage', onStorage)
    return () => {
      listeners.delete(onChange)
      if (persist) window.removeEventListener('storage', onStorage)
    }
  }

  const serverSnapshot = () => initial

  return {
    get,
    set,
    useValue: () => React.useSyncExternalStore(subscribe, get, serverSnapshot),
  }
}
