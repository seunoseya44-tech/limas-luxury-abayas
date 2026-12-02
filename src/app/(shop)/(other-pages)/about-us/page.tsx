import { Heading } from '@/components/heading'
import Image from '@/components/image'
import { Text } from '@/components/text'
import { VectorArrowDown2 } from '@/components/vector-arrow-down'
import { openGraphFor } from '@/metadata'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Limas Luxury Abayas brings premium abayas, kaftans and modest wear to women across Nigeria — elegant, comfortable and made to last.',
  alternates: { canonical: '/about-us' },
  openGraph: openGraphFor('/about-us'),
}

const Page = () => {
  return (
    <div className="container mt-16 pb-16 sm:mt-24 lg:mt-28">
      {/* SECTION1 */}
      <div className="flex flex-col justify-between gap-8 overflow-hidden lg:flex-row lg:gap-6 xl:gap-2.5">
        <div className="flex flex-2/3 flex-col gap-20 md:gap-24 lg:gap-28 xl:gap-32">
          <div className="relative">
            <Heading level={1} fontSize="text-7xl lg:text-8xl 2xl:text-9xl" className="relative w-fit">
              <span>About </span>
              <span data-slot="italic">US</span>

              <VectorArrowDown2 className="absolute -end-32 top-1/2 hidden h-20 sm:block sm:h-32 lg:-end-16 2xl:top-2/3" />
            </Heading>
          </div>

          <div className="mt-auto flex flex-col gap-8 sm:flex-row lg:gap-6 xl:gap-2.5">
            <div className="flex-1/2 xl:flex-1/3">
              <Image
                src={'/images/hijab/hero-1-2.webp'}
                width={494}
                height={529}
                alt={'Limas Luxury Abayas model in a flowing abaya'}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
              />
            </div>

            <div className="flex flex-1/2 sm:justify-center xl:flex-2/3">
              <div className="max-w-sm self-end">
                <Text>
                  Modesty and luxury belong together. That simple belief is behind every piece we offer.
                </Text>
                <br />
                <Text>
                  Limas Luxury Abayas was created for women who want to look elegant while staying true to their values.
                  From everyday abayas to show-stopping occasion kaftans, we choose fabrics that feel rich, drape
                  beautifully and stand up to everyday life.
                </Text>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-1/3">
          <Image
            src={'/images/hijab/feature-1-1.webp'}
            width={494}
            height={529}
            alt={'Our studio team at work'}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </div>

      {/* SECTION 2 */}
      <div className="mt-24 sm:mt-28 lg:mt-40">
        <Heading level={2} bigger>
          Some interesting information <br />
          about <span data-slot="italic">Limas Abayas</span>
        </Heading>
        <div className="mt-14 flex flex-col justify-between gap-10 lg:flex-row">
          <div className="flex-4/9">
            <div className="">
              <Image
                src={'/images/hijab/feature-2-1.webp'}
                width={700}
                height={440}
                alt={'Our studio team at work'}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </div>

          <div className="flex-5/9 self-end">
            <div className="mx-auto max-w-sm">
              <Text className="mt-8">
                We serve customers across Lagos, all over Nigeria and abroad — with personal help on sizing and styling, one
                WhatsApp message away.
              </Text>

              <div className="mt-24">
                <Heading bigger>
                  <span>100%</span>
                  {` `}
                  <span data-slot="dim">checked</span>
                </Heading>
                <Text className="mt-8">
                  Every order is inspected by hand before it is packed and sent to you.
                </Text>
              </div>

              <div className="mt-11">
                <Heading bigger>
                  <span>36</span>
                  {` `}
                  <span data-slot="dim">states</span>
                </Heading>
                <Text className="mt-8">We deliver nationwide — and internationally on request.</Text>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page
