'use client'

import { MinusIcon, PlusIcon } from '@heroicons/react/24/solid'
import { type FC, useState } from 'react'
import { Text } from './text'

export interface NcInputNumberProps {
  className?: string
  /** Renders a hidden field so the quantity reaches the surrounding form. */
  name?: string
  /** Accessible name for the whole control when no visible label is shown. */
  ariaLabel?: string
  defaultValue?: number
  min?: number
  max?: number
  onChange?: (value: number) => void
  label?: string
  desc?: string
}

const InputNumber: FC<NcInputNumberProps> = ({
  className = 'w-full justify-between space-x-5',
  name,
  ariaLabel,
  defaultValue = 1,
  min = 1,
  max = 99,
  onChange,
  label,
  desc,
}) => {
  const [value, setValue] = useState(defaultValue)
  const [lastDefaultValue, setLastDefaultValue] = useState(defaultValue)

  // React's own pattern for resetting state when a prop changes: adjust during
  // render rather than in an effect, so the browser never paints the stale count
  // first. An effect here would render twice for every quantity that arrives.
  if (defaultValue !== lastDefaultValue) {
    setLastDefaultValue(defaultValue)
    setValue(defaultValue)
  }

  const handleClickDecrement = () => {
    if (min >= value) return
    const next = value - 1
    setValue(next)
    onChange?.(next)
  }
  const handleClickIncrement = () => {
    if (max && max <= value) return
    const next = value + 1
    setValue(next)
    onChange?.(next)
  }

  const renderLabel = () => {
    return (
      <div className="flex flex-col">
        <Text className="">{label}</Text>
        {desc && <Text className="text-xs font-normal text-neutral-500 dark:text-neutral-400">{desc}</Text>}
      </div>
    )
  }

  return (
    <div className={`flex items-center text-sm ${className}`}>
      {label && renderLabel()}

      <div className="flex w-24 items-center justify-between sm:w-28" role="group" aria-label={ariaLabel ?? label}>
        {name ? <input type="hidden" name={name} value={value} readOnly /> : null}
        <button
          className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-950/15 bg-white hover:border-zinc-950/20 focus:outline-none disabled:cursor-default dark:border-neutral-500 dark:bg-neutral-900 dark:hover:border-neutral-400"
          type="button"
          onClick={handleClickDecrement}
          disabled={min >= value}
        >
          <span className="sr-only">Decrease quantity</span>
          <MinusIcon aria-hidden="true" className="h-4 w-4" />
        </button>
        <span aria-live="polite" className="block flex-1 text-center leading-none select-none">
          {value}
        </span>
        <button
          className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-950/15 bg-white hover:border-zinc-950/20 focus:outline-none disabled:cursor-default dark:border-neutral-500 dark:bg-neutral-900 dark:hover:border-neutral-400"
          type="button"
          onClick={handleClickIncrement}
          disabled={max ? max <= value : false}
        >
          <span className="sr-only">Increase quantity</span>
          <PlusIcon aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

export default InputNumber
