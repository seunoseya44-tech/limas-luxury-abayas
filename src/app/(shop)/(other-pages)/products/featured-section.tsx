import { Text } from '@/components/text'
import { BoatIcon, FavouriteIcon, MoneyReceiveCircleIcon, Plant03Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import clsx from 'clsx'

const data = [
  {
    title: 'Easy exchanges',
    description: 'Wrong size? Exchange within 3 days of delivery (unworn, tags on).',
    icon: MoneyReceiveCircleIcon,
  },
  {
    title: 'Nationwide delivery',
    description: 'Fast delivery within Lagos and to every state in Nigeria.',
    icon: BoatIcon,
  },
  {
    title: 'Premium quality',
    description: 'Every piece is checked by hand before it is packed.',
    icon: FavouriteIcon,
  },
  {
    title: 'Order on WhatsApp',
    description: 'Personal help with sizing, colours and styling.',
    icon: Plant03Icon,
  },
]

const FeaturedSection = ({ className }: { className?: string }) => {
  return (
    <div className={clsx('grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4', className)}>
      {data.map((item, index) => {
        return (
          <div key={item.title} className="flex flex-col items-center justify-start gap-5 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-zinc-100">
              <HugeiconsIcon icon={item.icon} size={28} color="currentColor" strokeWidth={1} />
            </div>
            <Text className="max-w-xs text-center leading-snug text-zinc-600">{item.title}</Text>
          </div>
        )
      })}
    </div>
  )
}

export default FeaturedSection
