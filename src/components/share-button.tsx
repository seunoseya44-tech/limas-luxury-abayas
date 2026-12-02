'use client'

import { toast } from '@/components/toast'
import { ArrowUpOnSquareIcon } from '@heroicons/react/24/outline'
import { useRef, useState } from 'react'

/**
 * Shares a page: the device's share sheet where there is one, else the link
 * on the clipboard. An embedded browser refuses both, so the last resort is
 * the link selected in a field, opened under the button, to copy by hand.
 */
export function ShareButton({ url, title, className }: { url: string; title: string; className?: string }) {
  const [manual, setManual] = useState(false)
  const field = useRef<HTMLInputElement>(null)

  const share = async () => {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, url })
        return
      } catch (error) {
        // closing the sheet is an answer, not a failure
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      toast('Link copied')
    } catch {
      setManual(true)
      // the field mounts on the next render
      requestAnimationFrame(() => field.current?.select())
    }
  }

  return (
    <div className="relative">
      <button type="button" onClick={share} className={className}>
        <span className="sr-only">{`Share ${title}`}</span>
        <ArrowUpOnSquareIcon aria-hidden="true" />
      </button>
      {manual ? (
        <div className="absolute top-full right-0 mt-2 w-64">
          <label htmlFor="share-link" className="sr-only">
            Link to copy
          </label>
          <input
            id="share-link"
            ref={field}
            readOnly
            value={url}
            onFocus={(event) => event.currentTarget.select()}
            onBlur={() => setManual(false)}
            className="w-full rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs/6 text-zinc-700 outline-none focus:border-zinc-950"
          />
        </div>
      ) : null}
    </div>
  )
}
