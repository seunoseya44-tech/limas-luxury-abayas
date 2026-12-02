import clsx from 'clsx'

/** Wordmark: "Limas" in Playfair italic with a small-caps line beneath. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={clsx('flex flex-col leading-none select-none', className)}>
      <span className="font-serif text-[1.75rem] italic tracking-tight">Limas</span>
      <span className="mt-0.5 text-[0.55rem] font-medium tracking-[0.35em] uppercase">Luxury Abayas</span>
    </span>
  )
}
