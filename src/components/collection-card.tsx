import Image from '@/components/image'
import type { TCollection } from '@/data'
import { ArrowUpRightIcon } from '@heroicons/react/24/outline'
import clsx from 'clsx'
import { Text, TextLink } from './text'

interface CollectionCardProps {
  collection: TCollection
  className?: string
  imageRatio?: string
  showArrow?: boolean
  /** Set this on the few cards that sit above the fold — it preloads the image for a better LCP. */
  priority?: boolean
}

export default function CollectionCard({
  collection,
  className,
  imageRatio = 'aspect-3/4',
  showArrow = true,
  priority = false,
}: CollectionCardProps) {
  const { id, title, handle, image } = collection

  return (
    <div className={clsx('group/collection relative w-full', className)}>
      <div className={clsx('relative z-0 w-full overflow-hidden rounded-lg', imageRatio)}>
        <Image
          src={image || '/images/placeholder.webp'}
          alt={title}
          fill
          className="z-0 rounded-lg object-cover"
          sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          priority={priority}
        />

        <span className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover/collection:opacity-100"></span>
      </div>

      <div className="absolute inset-x-4 bottom-4 flex items-center justify-center gap-0.5">
        <div className="flex h-11 grow items-center justify-center rounded-full bg-white px-5 text-zinc-900">
          <Text className="leading-none">{title}</Text>
        </div>

        {showArrow ? (
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-zinc-900">
            <ArrowUpRightIcon className="h-4 w-4" />
          </div>
        ) : null}
      </div>

      <TextLink href={`/collections/${handle}`}>
        <span className="absolute inset-0"></span>
        <span className="sr-only">{title}</span>
      </TextLink>
    </div>
  )
}
