import { AiIdeaIcon, BoatIcon, CoinsDollarIcon, Mailbox01Icon, Plant03Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import clsx from 'clsx'
import { Text } from '../text'

const data = [
  {
    id: 1,
    title: 'PREMIUM QUALITY',
    description: 'Carefully selected fabrics and neat, lasting finishing.',
    icon: AiIdeaIcon,
  },
  {
    id: 2,
    title: 'NATIONWIDE DELIVERY',
    description: 'Fast delivery within Lagos, across Nigeria and abroad.',
    icon: BoatIcon,
  },
  {
    id: 3,
    title: 'WHATSAPP SUPPORT',
    description: 'Questions about sizing or styling? Chat with us on WhatsApp.',
    icon: Mailbox01Icon,
  },
  {
    id: 4,
    title: 'EASY PAYMENT',
    description: 'Secure bank transfer, confirmed personally with you.',
    icon: CoinsDollarIcon,
  },
  {
    id: 5,
    title: 'MADE TO MEASURE',
    description: 'Custom sizing available on request for selected styles.',
    icon: Plant03Icon,
  },
]

interface FeatureSection4Props {
  className?: string
}

const FeatureSection4 = ({ className }: FeatureSection4Props) => {
  return (
    <div className={clsx('grid grid-cols-1 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5', className)}>
      {data.map((item, index, arr) => (
        <div
          key={item.id}
          className={clsx(
            'flex-col gap-2 border border-zinc-100 border-l-transparent px-4 py-5 sm:px-8 sm:py-10',
            index === arr.length - 1 ? 'sm:border-r-transparent' : 'bg-white'
          )}
        >
          <Text className="text-zinc-500">({index + 1})</Text>
          <Text className="mt-2 font-medium">{item.title}</Text>
          <HugeiconsIcon icon={item.icon} size={40} className="mt-10 text-zinc-700 sm:mt-14" strokeWidth={1} />
          <Text
            className="mt-4 line-clamp-3 text-zinc-500"
            dangerouslySetInnerHTML={{ __html: item.description }}
          ></Text>
        </div>
      ))}
    </div>
  )
}

export default FeatureSection4
