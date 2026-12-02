'use client'

// One line of feedback after a press — a form sent, a link copied, a demo
// action that has no page of its own. `toast('Message sent')` from any client
// component; `<Toaster />` is mounted once in the root layout and draws nothing
// until the first toast.

import { createStore } from '@/lib/store'
import { CheckIcon, ExclamationCircleIcon } from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { useEffect } from 'react'

type Toast = { id: number; message: string; tone: 'success' | 'error' }

const toasts = createStore<Toast | null>({ initial: null })
let nextId = 1

export function toast(message: string, tone: Toast['tone'] = 'success') {
  toasts.set({ id: nextId++, message, tone })
}

export function Toaster() {
  const current = toasts.useValue()

  useEffect(() => {
    if (!current) return
    const timer = setTimeout(() => toasts.set((t) => (t?.id === current.id ? null : t)), 4000)
    return () => clearTimeout(timer)
  }, [current])

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4 transition-[bottom] duration-300 ease-out [html[data-bottom-bar]_&]:bottom-28"
    >
      {current ? (
        <div
          key={current.id}
          className={clsx(
            'pointer-events-auto flex max-w-md items-center gap-2.5 rounded-full px-5 py-3 text-xs/5 text-white uppercase shadow-lg',
            current.tone === 'error' ? 'bg-red-600' : 'bg-zinc-900'
          )}
        >
          {current.tone === 'error' ? (
            <ExclamationCircleIcon aria-hidden="true" className="size-4 shrink-0" />
          ) : (
            <CheckIcon aria-hidden="true" className="size-4 shrink-0" />
          )}
          <span>{current.message}</span>
        </div>
      ) : null}
    </div>
  )
}
