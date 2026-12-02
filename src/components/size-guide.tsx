'use client'

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { Cancel01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useState } from 'react'
import { Button } from './button'
import { Text } from './text'

// demo content — replace with your own measurements
const sizeChart = {
  columns: ['Size', 'Bust', 'Waist', 'Hips', 'Length'],
  rows: [
    ['XS', '80–84', '62–66', '86–90', '136'],
    ['S', '84–88', '66–70', '90–94', '138'],
    ['M', '88–94', '70–76', '94–100', '140'],
    ['L', '94–100', '76–82', '100–106', '142'],
    ['XL', '100–106', '82–88', '106–112', '144'],
    ['2XL', '106–114', '88–96', '112–120', '146'],
  ],
}

/** The "Size guide" button and the chart it opens, in centimetres. */
export function SizeGuideButton({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        outline
        href="#size-guide"
        onClick={(event: React.MouseEvent) => {
          event.preventDefault()
          setOpen(true)
        }}
      >
        {children}
      </Button>

      <Dialog className="relative z-50" open={open} onClose={() => setOpen(false)}>
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-slate-900/50 duration-300 ease-out data-closed:opacity-0"
        />
        <div className="fixed inset-0 flex items-end justify-center p-4 sm:items-center">
          <DialogPanel
            transition
            className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl duration-200 ease-out data-closed:translate-y-4 data-closed:opacity-0 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <DialogTitle className="font-serif text-2xl font-medium italic">Size guide</DialogTitle>
                <Text className="mt-1 text-xs text-zinc-500">Body measurements in centimetres</Text>
              </div>
              <button type="button" className="group -m-2 cursor-pointer p-2" onClick={() => setOpen(false)}>
                <span className="sr-only">Close</span>
                <HugeiconsIcon
                  className="transition-transform duration-200 group-hover:rotate-90"
                  icon={Cancel01Icon}
                  size={24}
                  strokeWidth={1}
                />
              </button>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm/6">
                <thead>
                  <tr className="border-b border-zinc-900/10">
                    {sizeChart.columns.map((column) => (
                      <th key={column} scope="col" className="py-2 pe-4 text-xs font-medium text-zinc-500 uppercase">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900/5">
                  {sizeChart.rows.map(([size, ...cells]) => (
                    <tr key={size}>
                      <th scope="row" className="py-2 pe-4 font-medium uppercase">
                        {size}
                      </th>
                      {cells.map((cell, i) => (
                        <td key={i} className="py-2 pe-4 text-zinc-600 tabular-nums">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Text className="mt-6 text-xs text-zinc-500">
              Between two sizes? Take the larger one for a looser drape.
            </Text>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  )
}
