'use client'

import { CloseButton, Popover, PopoverButton, PopoverPanel, useClose } from '@headlessui/react'
import { Cancel01Icon, Search01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Divider } from '../divider'

const SearchIconPopover = () => {
  return (
    <Popover data-panel="full">
      <PopoverButton className="-m-2.5 flex cursor-pointer items-center justify-center rounded-md p-2.5 focus-visible:outline-0">
        <span className="sr-only">Search</span>
        <HugeiconsIcon icon={Search01Icon} size={24} color="currentColor" strokeWidth={1} />
      </PopoverButton>

      <PopoverPanel
        transition
        className="absolute inset-x-0 top-0 -z-10 bg-white pt-[5.1rem] text-zinc-950 shadow-xl transition data-closed:-translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-100 data-leave:ease-in dark:bg-zinc-800 dark:text-zinc-100"
      >
        <SearchForm />
      </PopoverPanel>
    </Popover>
  )
}

// Kept in its own component so it can call useClose() from inside the panel.
function SearchForm() {
  const router = useRouter()
  const close = useClose()
  const [query, setQuery] = useState('')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const term = query.trim()
    if (!term) {
      return
    }
    close()
    router.push(`/search?q=${encodeURIComponent(term)}`)
  }

  return (
    <div className="container flex justify-center py-4">
      <form onSubmit={handleSubmit} className="flex w-full max-w-xl flex-col">
        <div className="flex w-full items-center">
          <HugeiconsIcon icon={Search01Icon} size={26} color="currentColor" strokeWidth={1} />
          <input
            data-autofocus
            autoFocus
            type="text"
            className="w-full !border-none px-4 py-2 text-sm/6 uppercase !ring-0 focus-visible:outline-none"
            name="q"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search for products"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
            aria-autocomplete="list"
          />
          <CloseButton className="-m-2.5 inline-flex cursor-pointer items-center justify-center rounded-md p-2.5 transition-transform duration-300 hover:rotate-90">
            <span className="sr-only">Close search</span>
            <HugeiconsIcon icon={Cancel01Icon} size={24} color="currentColor" strokeWidth={1} />
          </CloseButton>
        </div>
        <Divider className="my-4 block md:hidden" />
        <div className="block text-xs/6 text-zinc-500 uppercase md:hidden">
          Press <kbd className="rounded-sm bg-zinc-100 px-1.5 py-0.5 text-xs font-medium text-zinc-900">Enter</kbd> to
          search or <kbd className="rounded-sm bg-zinc-100 px-1.5 py-0.5 text-xs font-medium text-zinc-900">Esc</kbd> to
          cancel
        </div>
      </form>
    </div>
  )
}

export default SearchIconPopover
