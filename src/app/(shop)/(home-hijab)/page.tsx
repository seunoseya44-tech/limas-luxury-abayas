import { brand } from '@/brand'
import { Divider } from '@/components/divider'
import FeatureSection1 from '@/components/sections/feature-section-1'
import FeatureSection2 from '@/components/sections/feature-section-2'
import FeatureSection3 from '@/components/sections/feature-section-3'
import HeroSection1 from '@/components/sections/hero-section-1'
import SectionBiggestHeading from '@/components/sections/section-biggest-heading'
import SectionCollectionCarousel from '@/components/sections/section-collection-carousel'
import SectionProductCarousel from '@/components/sections/section-product-carousel'
import { getCollections, getGroupCollections } from '@/data'
import { openGraphFor } from '@/metadata'
import clsx from 'clsx'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: `${brand.name} — Abayas, Kaftans & Modest Wear in Nigeria` },
  description: brand.description,
  alternates: { canonical: '/' },
  openGraph: openGraphFor('/'),
}

export default async function Home() {
  const [collections, groupCollections] = await Promise.all([getCollections(), getGroupCollections()])
  return (
    <div>
      <HeroSection1 className="container mt-14" />
      <SectionBiggestHeading className="container mt-20 sm:mt-28 lg:mt-32 2xl:mt-20" />
      {collections
        .filter((c) => c.products.length)
        .slice(0, 3)
        .map((collection, index) => (
          <SectionProductCarousel
            key={collection.handle}
            className={clsx('container', index === 0 ? 'mt-44' : 'mt-36')}
            products={collection.products}
            collectionTitle={collection.title}
            collectionHandle={collection.handle}
            collectionDescription={collection.description}
          />
        ))}
      <FeatureSection1 className="container mt-24 sm:mt-28 lg:mt-40" />
      <FeatureSection2 className="container mt-20 sm:mt-28 lg:mt-32" />
      <div className="container mt-24 sm:mt-28 lg:mt-40">
        <Divider />
      </div>
      <FeatureSection3
        className="mt-20 sm:mt-28 lg:mt-32"
        heading={`Elegance for the <span data-slot="italic">Modern Muslimah</span> , from Everyday Abayas to Occasion Kaftans.`}
        collection1={{
          title: '<span data-slot="italic">Luxury</span> Abayas',
          desciption: 'Premium crepe and nida abayas that drape beautifully and feel light all day.',
          images: [
            '/images/hijab/premium-rayon-1.webp',
            '/images/hijab/premium-rayon-2.webp',
            '/images/hijab/premium-rayon-3.webp',
            '/images/hijab/premium-rayon-4.webp',
            '/images/hijab/premium-rayon-1.webp',
          ],
        }}
        collection2={{
          title: '<span data-slot="italic">Occasion</span> Kaftans',
          desciption: 'Stonework, lace and embroidery for Eid, weddings and every celebration.',
          images: [
            '/images/hijab/essential-modal-1-1.webp',
            '/images/hijab/essential-modal-1-1.webp',
            '/images/hijab/essential-modal-1.webp',
            '/images/hijab/essential-modal-3.webp',
            '/images/hijab/essential-modal-4.webp',
          ],
        }}
      />
      <div className="container mt-20 sm:mt-28 lg:mt-32">
        <Divider />
      </div>
      <SectionCollectionCarousel className="container mt-20" groupCollections={groupCollections} />
    </div>
  )
}
