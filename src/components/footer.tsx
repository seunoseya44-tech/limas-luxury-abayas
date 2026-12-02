import { Logo } from '@/app/logo'
import { brand, enquiryMessage, phoneHref, whatsappLink } from '@/brand'
import clsx from 'clsx'
import Link from 'next/link'
import { Text } from './text'

const navigation = {
  shop: [
    { name: 'All products', href: '/collections/all' },
    { name: 'Luxury Abayas', href: '/collections/abayas' },
    { name: 'Kaftans', href: '/collections/kaftans' },
    { name: 'Jilbabs & Sets', href: '/collections/jilbabs-sets' },
    { name: 'Hijabs & Veils', href: '/collections/hijabs' },
  ],
  help: [
    { name: 'Contact us', href: '/contact' },
    { name: 'Shopping bag', href: '/cart' },
    { name: 'Wishlist', href: '/wishlist' },
    { name: 'Search', href: '/search' },
  ],
  social: [
    {
      name: 'Facebook',
      href: brand.facebook,
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: brand.instagram,
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
  ],
}

interface FooterProps {
  className?: string
}

const linkClass = 'text-sm/6 text-zinc-600 uppercase hover:text-zinc-900'

export default function Footer({ className }: FooterProps) {
  return (
    <footer className={clsx('bg-white pb-8', className)}>
      <div className="xl:grid xl:grid-cols-3 xl:gap-8">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-sm/6 text-zinc-600">{brand.tagline}</p>
          <a
            href={whatsappLink(enquiryMessage)}
            target="_blank"
            rel="noopener"
            className="mt-6 inline-flex rounded-full border border-zinc-900 px-5 py-2.5 text-xs font-medium uppercase hover:bg-zinc-900 hover:text-white"
          >
            Chat with us on WhatsApp
          </a>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-3 xl:col-span-2 xl:mt-0">
          <div>
            <Text className="font-medium">Shop</Text>
            <ul role="list" className="mt-6 space-y-4">
              {navigation.shop.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className={linkClass}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Text className="font-medium">Help</Text>
            <ul role="list" className="mt-6 space-y-4">
              {navigation.help.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className={linkClass}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <Text className="font-medium">Get in touch</Text>
            <ul role="list" className="mt-6 space-y-4 text-sm/6 text-zinc-600">
              <li>
                <a href={phoneHref} className="hover:text-zinc-900">
                  {brand.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${brand.email}`} className="hover:text-zinc-900">
                  {brand.email}
                </a>
              </li>
              <li>{brand.address}</li>
              <li>{brand.hours}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-zinc-900/10 pt-8 md:flex md:items-center md:justify-between">
        <div className="flex gap-x-6 md:order-2">
          {navigation.social.map((item) => (
            <a key={item.name} href={item.href} target="_blank" rel="noopener" className="text-zinc-600 hover:text-zinc-800">
              <span className="sr-only">{item.name}</span>
              <item.icon aria-hidden="true" className="size-6" />
            </a>
          ))}
        </div>
        <Text className="mt-8 text-zinc-600 md:order-1 md:mt-0">
          &copy; {new Date().getFullYear()} {brand.name}. All rights reserved.
        </Text>
      </div>
    </footer>
  )
}
