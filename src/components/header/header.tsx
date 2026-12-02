import { Logo } from '@/app/logo'
import { brand } from '@/brand'
import { getCollections } from '@/data'
import clsx from 'clsx'
import Link from 'next/link'
import { TextLink } from '../text'
import CartIconBtn from './cart-icon-btn'
import HamburgerIconMenu from './hamburger-icon-menu'
import MegaMenuPopover, { type MegaMenuPopoverProps } from './mega-menu-popover'
import SearchIconPopover from './search-icon-popover'

interface HeaderProps {
  className?: string
  hasBottomBorder?: boolean
  variant?: 'default' | 'bg-transparent-text-white'
  megamenuVariant?: MegaMenuPopoverProps['variant']
}

const Header = async ({ className, hasBottomBorder = true, variant = 'default', megamenuVariant }: HeaderProps) => {
  const collections = await getCollections()
  const featuredCollections = collections.slice(0, 3)

  const mega_menus = [
    {
      name: 'Collections',
      href: '/collections/all',
      chidren: [
        { name: 'All products', href: '/collections/all' },
        ...collections.map((c) => ({ name: c.title, href: `/collections/${c.handle}` })),
      ],
    },
    {
      name: 'Limas',
      href: '/about-us',
      chidren: [
        { name: 'Our story', href: '/about-us' },
        { name: 'Contact us', href: '/contact' },
        { name: 'Wishlist', href: '/wishlist' },
        { name: 'Shopping bag', href: '/cart' },
      ],
    },
  ]

  return (
    <header
      className={clsx(
        className,
        'group z-10 w-full',
        variant === 'default' && 'relative',
        variant === 'bg-transparent-text-white' &&
          'absolute inset-x-0 top-0 bg-transparent text-white transition-colors duration-300 has-[[data-panel=full][data-open]]:text-zinc-950'
      )}
    >
      <nav aria-label="Global" className="container">
        <div
          className={clsx(
            'flex items-center justify-between border-zinc-950/10 py-6',
            hasBottomBorder && 'border-b',
            !hasBottomBorder && 'has-[[data-panel=full][data-open]]:border-b'
          )}
        >
          {/* LEFT LOGO */}
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">{brand.name} home</span>
              <Logo />
            </Link>
          </div>

          {/* MAIN CENTER MENUS */}
          <div className="hidden lg:flex lg:gap-x-8">
            <TextLink href="/">Home</TextLink>
            <MegaMenuPopover
              megamenu={mega_menus}
              rightImage={{ src: '/images/hijab/feature-1-2.webp', alt: 'Limas Luxury Abayas' }}
              featuredCollections={featuredCollections}
              variant={megamenuVariant}
            >
              Shop
            </MegaMenuPopover>
            <TextLink href="/collections/occasion">Occasion</TextLink>
            <TextLink href="/about-us">About</TextLink>
            <TextLink href="/contact">Contact</TextLink>
          </div>

          {/* RIGHT ICON BUTTONS */}
          <div className="flex flex-1 justify-end gap-x-2.5 md:gap-x-4 xl:gap-x-5">
            <HamburgerIconMenu />
            <SearchIconPopover />
            <CartIconBtn />
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
