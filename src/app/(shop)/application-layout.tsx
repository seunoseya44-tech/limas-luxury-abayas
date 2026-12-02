import AsideSidebarCart from '@/components/aside-sidebar-cart'
import AsideSidebarNavigation from '@/components/aside-sidebar-navigation'
import Footer from '@/components/footer'
import Header from '@/components/header/header'
import FeatureSection4 from '@/components/sections/feature-section-4'
import NewsletterSection from '@/components/sections/newsletter-section-1'
import { getCartProducts } from '@/data'
import { CartProvider } from '@/lib/cart'
import React, { type ReactNode } from 'react'
interface ComponentProps {
  children: ReactNode
  header?: ReactNode
  footer?: ReactNode
}

const ApplicationLayout: React.FC<ComponentProps> = ({ children, header, footer }) => {
  // The bag every shop page opens on, handed to the client store as its seed.
  return (
    <CartProvider seed={getCartProducts()}>
      <div>
        {/* Hidden until it takes focus, so the first Tab press skips the whole header */}
        <a
          href="#main-content"
          className="fixed top-0 left-4 z-50 -translate-y-full rounded-full bg-zinc-900 px-5 py-3 text-sm text-white transition-transform focus:translate-y-4 focus:outline-2 focus:outline-offset-2 focus:outline-zinc-900"
        >
          Skip to content
        </a>

        {/* HEADER */}
        {header ? header : <Header />}

        {/* MAIN CONTENT */}
        <main id="main-content">
          {children}
          <NewsletterSection className="container mt-16 pt-5 sm:mt-28 lg:mt-32" />
          <FeatureSection4 className="container mt-16 sm:mt-28 lg:mt-40" />
        </main>

        {/* FOOTER */}
        {footer ? footer : <Footer className="container mt-16 sm:mt-28 lg:mt-32" />}

        {/* ASIDES */}
        <AsideSidebarNavigation />
        <AsideSidebarCart />
      </div>
    </CartProvider>
  )
}

export { ApplicationLayout }
