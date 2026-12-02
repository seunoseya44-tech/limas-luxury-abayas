'use client'

import { createStore } from '@/lib/store'
import { TabGroup } from '@headlessui/react'
import { type ReactNode, useEffect } from 'react'

// The product page's tabs (About / Care / FAQs).
const selectedTab = createStore({ initial: 0 })

export function ProductTabs({ className, children }: { className?: string; children: ReactNode }) {
  const selectedIndex = selectedTab.useValue()

  // the next product opens on its first tab
  useEffect(() => () => selectedTab.set(0), [])

  return (
    <TabGroup className={className} selectedIndex={selectedIndex} onChange={selectedTab.set}>
      {children}
    </TabGroup>
  )
}
