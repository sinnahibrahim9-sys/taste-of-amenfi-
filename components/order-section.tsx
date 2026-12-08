import { MessageCircle } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { whatsappLink } from '@/lib/site'

export function OrderSection() {
  return (
    <section id="order" className="relative mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-40">
      <Reveal className="relative overflow-hidden rounded-[2.5rem] border border-primary/30 bg-card/80 px-6 py-20 text-center backdrop-blur-md md:px-16 md:py-28">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,164,78,0.18),transparent_65%)]" />
        <div className="relative flex flex-col items-center gap-8">
          <p className="text-xs uppercase tracking-[0.5em] text-primary">Order direct</p>
          <h2 className="max-w-3xl font-serif text-5xl font-medium leading-none text-balance md:text-7xl">
            Your table is one message away.
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-muted-foreground text-pretty">
            Send us your order on WhatsApp for pickup, delivery around Amenfi, or to reserve a table. We reply within minutes.
          </p>
          <a
            href={whatsappLink('Hello Taste of Amenfi, I would like to place an order.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-full bg-primary px-10 py-5 text-sm font-semibold uppercase tracking-[0.25em] text-primary-foreground shadow-[0_0_60px_rgba(214,164,78,0.4)] transition-transform hover:scale-[1.04]"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Order on WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  )
}
