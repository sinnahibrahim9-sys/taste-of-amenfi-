import { Gallery } from '@/components/gallery'
import { Hero } from '@/components/hero'
import { MenuSection } from '@/components/menu-section'
import { OrderSection } from '@/components/order-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SmoothScroll } from '@/components/smooth-scroll'
import { Testimonials } from '@/components/testimonials'
import { ChainBackdrop } from '@/components/three/scenes'

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <ChainBackdrop />
      <SiteHeader />
      <main className="relative z-10">
        <Hero />
        <MenuSection />
        <Gallery />
        <Testimonials />
        <OrderSection />
      </main>
      <div className="relative z-10">
        <SiteFooter />
      </div>
    </>
  )
}
