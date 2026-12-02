'use client'

import '@/styles/tailwind.css'

// The last line of defence: an error thrown by the root layout itself, before any
// of the shop chrome exists. It has to supply its own <html> and <body>, and it
// cannot rely on the fonts the root layout loads — so it asks for none.
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en" className="text-zinc-950 antialiased">
      <body>
        <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
          <h1 className="text-3xl leading-none font-medium sm:text-4xl">
            <span className="text-zinc-300">Something</span>
            <br />
            <span className="font-serif italic">came apart</span>
          </h1>

          <p className="mt-6 max-w-md text-sm/6 text-zinc-500 uppercase">
            The page could not be loaded at all. Reloading is the first thing to try.
          </p>

          <button
            type="button"
            onClick={reset}
            className="mt-10 cursor-pointer rounded-full bg-zinc-900 px-6 py-4 text-sm/none text-white uppercase hover:bg-zinc-800"
          >
            Try again
          </button>

          {error.digest ? <p className="mt-8 text-xs text-zinc-400 uppercase">Reference {error.digest}</p> : null}
        </div>
      </body>
    </html>
  )
}
