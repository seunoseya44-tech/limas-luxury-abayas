import { brand, enquiryMessage, phoneHref, whatsappLink } from '@/brand'
import { Divider } from '@/components/divider'
import { Heading } from '@/components/heading'
import Image from '@/components/image'
import { Text } from '@/components/text'
import { VectorArrowDown2 } from '@/components/vector-arrow-down'
import { openGraphFor } from '@/metadata'
import type { Metadata } from 'next'
import { ContactForm } from './contact-form'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Get in touch with ${brand.name} — orders, sizing help and custom requests on WhatsApp.`,
  alternates: { canonical: '/contact' },
  openGraph: openGraphFor('/contact'),
}

const linkClass = 'mt-2 block text-sm/6 uppercase hover:underline'

const Page = () => {
  return (
    <div className="container mt-16 sm:mt-24 lg:mt-28">
      <div className="flex flex-col justify-between gap-14 lg:flex-row">
        <div className="flex flex-2/3 flex-col gap-20 overflow-hidden md:gap-24 lg:gap-28 xl:gap-32">
          <Heading level={1} fontSize="text-7xl lg:text-8xl 2xl:text-9xl" className="relative w-fit">
            <span>Contact </span>
            <span data-slot="italic">US</span>
            <VectorArrowDown2 className="absolute -end-20 top-1/2 hidden h-20 sm:block sm:h-32 xl:-end-10 2xl:top-2/3" />
          </Heading>

          <div className="mt-auto flex flex-col gap-8 sm:flex-row lg:gap-6 xl:gap-2.5">
            <div className="flex-1/2 xl:flex-1/3">
              <Image
                src={'/images/hijab/feature-2-1.webp'}
                width={494}
                height={529}
                alt={brand.name}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
              />
            </div>

            <div className="flex flex-1/2 sm:justify-center xl:flex-2/3">
              <div className="flex max-w-sm flex-col gap-7 self-end">
                <div>
                  <Text className="text-zinc-500">WhatsApp</Text>
                  <a href={whatsappLink(enquiryMessage)} target="_blank" rel="noopener" className={linkClass}>
                    Chat with us
                  </a>
                </div>
                <div>
                  <Text className="text-zinc-500">Phone</Text>
                  <a href={phoneHref} className={linkClass}>
                    {brand.phone}
                  </a>
                </div>
                <div>
                  <Text className="text-zinc-500">Email</Text>
                  <a href={`mailto:${brand.email}`} className="mt-2 block text-sm/6 hover:underline">
                    {brand.email}
                  </a>
                </div>
                <div>
                  <Text className="text-zinc-500">Location</Text>
                  <Text className="mt-2">{brand.address}</Text>
                </div>
                <div>
                  <Text className="text-zinc-500">Opening hours</Text>
                  <Text className="mt-2">{brand.hours}</Text>
                </div>
                <div>
                  <Text className="text-zinc-500">Socials</Text>
                  <div className="mt-2 flex gap-x-6">
                    <a href={brand.instagram} target="_blank" rel="noopener" className="text-sm uppercase hover:underline">
                      Instagram
                    </a>
                    <a href={brand.facebook} target="_blank" rel="noopener" className="text-sm uppercase hover:underline">
                      Facebook
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-1/3 lg:self-end">
          <ContactForm />
        </div>
      </div>

      <Divider className="mt-16 sm:mt-24 lg:mt-32" />
    </div>
  )
}

export default Page
