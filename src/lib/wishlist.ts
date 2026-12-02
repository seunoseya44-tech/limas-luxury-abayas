// The handles the shopper has saved, in the order they were saved. Held in
// memory like the bag (`lib/store.ts`): it carries from page to page, and a
// reload starts the demo with nothing saved. The server draws the empty list.

import { createStore } from './store'

const saved = createStore<string[]>({ initial: [], persist: 'wishlist' })

export function useWishlist() {
  const handles = saved.useValue()

  return {
    handles,
    count: handles.length,
    has: (handle: string) => handles.includes(handle),
    /** Saves or drops a product; returns whether it is saved now. */
    toggle: (handle: string) => {
      const on = !saved.get().includes(handle)
      saved.set((current) => (on ? [...current, handle] : current.filter((h) => h !== handle)))
      return on
    },
  }
}
