'use client'

import { createContext, type ReactNode, useContext, useState } from 'react'

export type AsideType = 'search' | 'cart' | 'mobile' | 'closed' | 'sidebar-navigation' | 'category-filters'

type AsideContextValue = {
  type: AsideType
  open: (mode: AsideType) => void
  close: () => void
}

const AsideContext = createContext<AsideContextValue | null>(null)

/**
 * Only the context lives here, with no dependency on the drawer UI — the root
 * layout can mount the provider without pulling Headless UI's Dialog into the
 * bundle that every route loads.
 */
export function AsideProvider({ children }: { children: ReactNode }) {
  const [type, setType] = useState<AsideType>('closed')

  return (
    <AsideContext.Provider
      value={{
        type,
        open: setType,
        close: () => setType('closed'),
      }}
    >
      {children}
    </AsideContext.Provider>
  )
}

export function useAside() {
  const aside = useContext(AsideContext)
  if (!aside) {
    throw new Error('useAside must be used within an AsideProvider')
  }
  return aside
}
