import { Heading } from '@/components/heading'
import Image from '@/components/image'
import clsx from 'clsx'

interface ProductDetailContentProps {
  className?: string
  content: string
  details?: string[]
  imageSrc?: string
  imageAlt?: string
}

const ProductDetailContent = ({ content, details = [], className, imageAlt, imageSrc }: ProductDetailContentProps) => {
  return (
    <div className={clsx('max-w-none', className)}>
      <div className="flex flex-col-reverse justify-between gap-14 lg:flex-row lg:gap-12 xl:gap-20 2xl:gap-32">
        <div className="flex flex-3/7">
          <Image
            src={imageSrc || '/images/hijab/feature-1-2.webp'}
            width={494}
            height={529}
            alt={imageAlt || 'Product detail'}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
            className="w-full object-cover"
          />
        </div>

        <div className="flex flex-4/7 flex-col gap-5 lg:gap-10 2xl:gap-14">
          <Heading>
            <span>Details &</span>
            <br />
            <span data-slot="italic">features</span>
          </Heading>

          <div className="max-w-xl space-y-8 leading-relaxed">
            <p>{content}</p>
            {details.length ? (
              <div>
                <p className="mb-3 text-sm text-zinc-500 uppercase">Product Details</p>
                <ul className="list-inside list-disc *:marker:text-zinc-300">
                  {details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div>
              <p className="mb-3 text-sm text-zinc-500 uppercase">Sizing</p>
              <ul className="list-inside list-disc *:marker:text-zinc-300">
                <li>Abaya sizes 52–60 are the length in inches, shoulder to hem.</li>
                <li>Not sure? Send your height on WhatsApp and we’ll recommend a size.</li>
                <li>Custom lengths available on request for selected styles.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailContent
