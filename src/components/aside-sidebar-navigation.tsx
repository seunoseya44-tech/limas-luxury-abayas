'use client'

import { brand, whatsappLink } from '@/brand'
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { ArrowDown01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Aside from './aside'
import { Text, TextLink } from './text'

// Kept in step with the collections in src/data.ts (a client file cannot import the data).
const shop_menu = [
  { name: 'All products', href: '/collections/all' },
  { name: 'Luxury Abayas', href: '/collections/abayas' },
  { name: 'Kaftans', href: '/collections/kaftans' },
  { name: 'Jilbabs & Sets', href: '/collections/jilbabs-sets' },
  { name: 'Hijabs & Veils', href: '/collections/hijabs' },
  { name: 'Occasion Wear', href: '/collections/occasion' },
]

const links = [
  { name: 'Home', href: '/' },
  { name: 'About us', href: '/about-us' },
  { name: 'Contact', href: '/contact' },
  { name: 'Wishlist', href: '/wishlist' },
  { name: 'Shopping bag', href: '/cart' },
]

const linkClass = '-mx-3 block rounded-lg px-3 py-2 text-base/7 font-medium hover:bg-zinc-50'

const AsideSidebarNavigation = ({ className }: { className?: string }) => {
  return (
    <Aside openFrom="right" type="sidebar-navigation" logoOnHeading contentMaxWidthClassName="max-w-sm">
      <div className={className}>
        <div className="mt-6 flow-root">
          <div className="-my-6 divide-y divide-zinc-900/10">
            <div className="space-y-2 py-6">
              <TextLink href="/" className={linkClass}>
                Home
              </TextLink>
              <Disclosure as="div" className="-mx-3" defaultOpen>
                <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 ps-3 pe-3.5 text-base/7 font-medium hover:bg-zinc-50">
                  <Text>Shop</Text>
                  <HugeiconsIcon
                    className="group-data-open:rotate-180"
                    icon={ArrowDown01Icon}
                    size={24}
                    strokeWidth={1}
                  />
                </DisclosureButton>
                <DisclosurePanel className="ps-6 pe-3 pb-2">
                  {shop_menu.map((item) => (
                    <DisclosureButton
                      key={item.name}
                      as={TextLink}
                      href={item.href}
                      className="block rounded-lg py-1 text-sm/7 font-medium hover:bg-zinc-50"
                    >
                      {item.name}
                    </DisclosureButton>
                  ))}
                </DisclosurePanel>
              </Disclosure>
              {links.slice(1).map((item) => (
                <TextLink key={item.name} href={item.href} className={linkClass}>
                  {item.name}
                </TextLink>
              ))}
            </div>
            <div className="py-6">
              <a href={whatsappLink(`Hello ${brand.name}, I'd like to make an enquiry.`)} target="_blank" rel="noopener" className={linkClass}>
                <Text>Chat on WhatsApp</Text>
              </a>
              <a href={brand.instagram} target="_blank" rel="noopener" className={linkClass}>
                <Text>Instagram</Text>
              </a>
              <a href={brand.facebook} target="_blank" rel="noopener" className={linkClass}>
                <Text>Facebook</Text>
              </a>
            </div>
          </div>
        </div>
      </div>
    </Aside>
  )
}

export default AsideSidebarNavigation
