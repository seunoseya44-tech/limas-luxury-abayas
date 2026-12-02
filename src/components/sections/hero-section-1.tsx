import Image from '@/components/image'
import clsx from 'clsx'
import ButtonLargeWithIcon from '../button-large-with-icon'
import { Text } from '../text'

interface HeroSection1Props {
  className?: string
}

const HeroSection1 = ({ className }: HeroSection1Props) => {
  return (
    <div className={clsx('flex flex-col items-center gap-16', className)}>
      <div className="flex w-full flex-col justify-between gap-6 md:flex-row">
        <div className="w-full">
          <Image
            src="/images/hijab/hero-1-1.webp"
            alt="Limas Luxury Abayas collection"
            width={450}
            height={340}
            className="w-full"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <Text className="mt-2.5 max-w-xs">Graceful cuts that flatter every figure, from everyday wear to Eid.</Text>
        </div>
        <div className="w-full">
          <Image
            src="/images/hijab/hero-1-2.webp"
            alt="Model wearing a flowing luxury abaya"
            width={450}
            className="w-full"
            height={440}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority
          />
        </div>
        <div className="flex w-full flex-col justify-end gap-2.5">
          <Text className="max-w-xs self-end text-right">
            Premium fabrics that breathe — made for the Nigerian climate.
          </Text>
          <Image
            src="/images/hijab/hero-1-3.webp"
            alt="Close-up of premium abaya fabric"
            className="w-full"
            width={450}
            height={280}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <Text className="max-w-xs">Modest. Elegant. Timeless.</Text>
        </div>
      </div>
      <ButtonLargeWithIcon href="/collections/all">shop the collection</ButtonLargeWithIcon>
    </div>
  )
}

export default HeroSection1
