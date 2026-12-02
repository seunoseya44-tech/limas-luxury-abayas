'use client'

import NextPrevButtons from '@/components/next-prev-btns'
import type { getGroupCollections } from '@/data'
import { useCarouselArrowButtons } from '@/hooks/use-carousel-arrow-buttons'
import type { EmblaOptionsType } from 'embla-carousel'
import useEmblaCarousel from 'embla-carousel-react'
import { useState } from 'react'
import { Button } from '../button'
import CarouselCollections from '../carousel-collections'
import { Divider } from '../divider'
import { Heading } from '../heading'
import { Text } from '../text'

interface SectionCollectionCarouselProps {
  emblaOptions?: EmblaOptionsType
  className?: string
  sectonTitle?: string
  groupCollections: Awaited<ReturnType<typeof getGroupCollections>>
}

const SectionCollectionCarousel = ({
  emblaOptions = {
    slidesToScroll: 'auto',
  },
  className,
  sectonTitle = 'Find your own <span data-slot="italic">signature style,</span> <br /> in every collection.',
  groupCollections,
}: SectionCollectionCarouselProps) => {
  // emblaRef goes on the viewport; emblaApi is what the arrow buttons drive.
  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions)
  const [groupSelected, setGroupSelected] = useState<string>(groupCollections?.[0]?.handle || '')
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } = useCarouselArrowButtons(emblaApi)

  return (
    <div className={className}>
      <div className="flex flex-col justify-between gap-8 lg:flex-row">
        <div className="flex-2/3">
          <Heading className="max-w-2xl" bigger dangerouslySetInnerHTML={{ __html: sectonTitle || '' }} />
        </div>

        <div className="flex-1/3">
          <Text>new arrivals every month</Text>
          <Button outline href={'/collections/all'} className="mt-4">
            SHOP NOW
          </Button>
        </div>

        <Divider className="block lg:hidden" />
      </div>

      <div className="mt-20 flex flex-wrap items-center justify-between gap-5">
        <div className="flex flex-wrap gap-2">
          {groupCollections?.map((group) => (
            <Button
              key={group.handle}
              onClick={() => setGroupSelected(group.handle)}
              // @ts-ignore
              outline={groupSelected !== group.handle}
            >
              {group.title}
            </Button>
          ))}
        </div>

        <NextPrevButtons
          className="ms-auto xl:ms-0"
          onNextClick={onNextButtonClick}
          onPrevClick={onPrevButtonClick}
          nextBtnDisabled={nextBtnDisabled}
          prevBtnDisabled={prevBtnDisabled}
        />
      </div>

      <CarouselCollections
        className="mt-10"
        emblaRef={emblaRef}
        collections={groupCollections?.find((group) => group.handle === groupSelected)?.collections || []}
      />
    </div>
  )
}

export default SectionCollectionCarousel
