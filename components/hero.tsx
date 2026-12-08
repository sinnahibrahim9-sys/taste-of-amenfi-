import { ArrowDown, MessageCircle } from 'lucide-react'
import { HeroPlate } from '@/components/three/scenes'
import { whatsappLink } from '@/lib/site'

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(214,164,78,0.16),transparent_60%)]" />
      <div className="absolute inset-0">
        <HeroPlate />
      </div>

      <div className="pointer-events-none relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-16 pt-32 md:justify-center md:px-10 md:pb-24">
        <div className="max-w-xl">
          <p className="animate-in fade-in slide-in-from-bottom-4 text-xs uppercase tracking-[0.5em] text-primary duration-1000">
            Est. in the heart of Amenfi
          </p>
          <h1 className="mt-6 animate-in fade-in slide-in-from-bottom-8 font-serif text-6xl font-medium leading-[0.95] text-balance duration-1000 md:text-8xl">
            The fire
            <br />
            <em className="text-gold-sheen">behind the flavour.</em>
          </h1>
          <p className="mt-8 max-w-md animate-in fade-in slide-in-from-bottom-8 text-base leading-relaxed text-pretty text-muted-foreground delay-200 duration-1000 fill-mode-both md:text-lg">
            Firewood Jollof, hand-pounded Fufu and charcoal-kissed Tilapia — Ghanaian heritage plated with
            uncompromising craft.
          </p>
          <div className="pointer-events-auto mt-10 flex animate-in flex-wrap items-center gap-4 fade-in slide-in-from-bottom-8 delay-300 duration-1000 fill-mode-both">
            <a
              href={whatsappLink('Hello Taste of Amenfi, I would like to place an order.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground shadow-[0_0_40px_rgba(214,164,78,0.35)] transition-transform hover:scale-[1.03]"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Order on WhatsApp
            </a>
            <a
              href="#menu"
              className="flex items-center gap-2 rounded-full border border-border px-7 py-4 text-sm uppercase tracking-[0.2em] text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              View menu
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative mx-auto hidden w-full max-w-7xl items-center justify-between px-10 pb-8 text-xs uppercase tracking-[0.3em] text-muted-foreground md:flex">
        <span>Open daily · 11:00 — 23:00</span>
        <span>Scroll to explore</span>
      </div>
    </section>
  )
}
