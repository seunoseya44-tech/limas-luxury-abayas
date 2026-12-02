'use client'

import { filterOptions } from '@/lib/filter-options'
import { useAside } from '@/components/aside'
import { Checkbox, CheckboxField, CheckboxGroup } from '@/components/checkbox'
import { Fieldset, Label } from '@/components/fieldset'
import { Text } from '@/components/text'
import { type FilterKey, tickCount, useFilters } from '@/lib/product-filters'
import { Popover, PopoverButton, PopoverGroup, PopoverPanel } from '@headlessui/react'
import { ArrowDown01Icon, PlusSignIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

const filters = filterOptions

interface Props {
  className?: string
}

/** Unticks every filter; shown once the shopper has filtered. */
export function ClearFilters({ onClear, className }: { onClear: () => void; className?: string }) {
  return (
    <div className={className}>
      <button type="button" onClick={onClear} className="cursor-pointer text-xs/6 text-zinc-500 uppercase underline">
        Clear all filters
      </button>
    </div>
  )
}

export default function CategoryFilters2({ className }: Props) {
  const { open: openAside } = useAside()
  const { state, resting, toggle, clear } = useFilters()

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => openAside('category-filters')}
        className="inline-flex items-center sm:hidden"
      >
        <span className="text-sm font-medium text-zinc-700 uppercase">Filters</span>
        <HugeiconsIcon
          icon={PlusSignIcon}
          className="ml-1 size-5 shrink-0 text-zinc-400"
          size={16}
          color="currentColor"
          strokeWidth={1.5}
        />
      </button>

      <PopoverGroup className="hidden sm:flex sm:items-baseline sm:space-x-8">
        {filters.map((section, sectionIdx) => {
          const key = section.id as FilterKey
          const bage = tickCount(resting, section.options.filter((option) => option.checked).length, state[key])
          return (
            <Popover key={section.name} className="relative inline-block text-left">
              <div>
                <PopoverButton className="group inline-flex items-center justify-center focus-visible:outline-none">
                  <Text>{section.name}</Text>
                  {bage ? (
                    <span className="ml-1 text-xs font-semibold text-zinc-950 tabular-nums underline">({bage})</span>
                  ) : null}

                  <HugeiconsIcon
                    icon={ArrowDown01Icon}
                    className="-mr-1 ml-1 size-5 shrink-0 text-zinc-400 group-hover:text-zinc-500"
                    size={16}
                    color="currentColor"
                    strokeWidth={1.5}
                  />
                </PopoverButton>
              </div>

              <PopoverPanel
                transition
                className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white p-4 shadow-2xl ring-1 ring-black/5 transition focus:outline-hidden data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
              >
                <Fieldset>
                  <CheckboxGroup className="space-y-4">
                    {section.options.map((option, optionIdx) => (
                      <CheckboxField key={option.value}>
                        <Checkbox
                          value={option.value}
                          data-value={option.value}
                          checked={resting ? !!option.checked : state[key].includes(option.value)}
                          onChange={() => toggle(key, option.value)}
                          name={`${section.id}[]`}
                        />
                        <Label>
                          <Text>{option.label}</Text>
                        </Label>
                      </CheckboxField>
                    ))}
                  </CheckboxGroup>
                </Fieldset>
                {resting ? null : <ClearFilters onClear={clear} className="mt-4 border-t border-zinc-100 pt-3" />}
              </PopoverPanel>
            </Popover>
          )
        })}
      </PopoverGroup>
    </div>
  )
}
