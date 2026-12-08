import { Star } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const reviews = [
  {
    quote: 'The Jollof has that real party smoke at the bottom of the pot. I drove from Takoradi just for it — and I will again.',
    name: 'Akosua Mensah',
    place: 'Takoradi',
  },
  {
    quote: 'Banku and tilapia done with finesse. The pepper is fierce, the fish is perfect, and the service feels like a five-star hotel.',
    name: 'Kwame Asante',
    place: 'Kumasi',
  },
  {
    quote: 'We booked for an anniversary dinner. The fufu was silky, the light soup was deep, and the room was simply beautiful.',
    name: 'Efua & Daniel Owusu',
    place: 'Accra',
  },
]

export function Testimonials() {
  return (
    <section id="reviews" className="relative mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-40">
      <SectionHeading eyebrow="Testimonials" title="Spoken of from Accra to Kumasi." />
      <ul className="mt-16 grid gap-6 md:grid-cols-3">
        {reviews.map((r, i) => (
          <Reveal key={r.name} as="li" delay={i * 150}>
            <figure className="flex h-full flex-col justify-between gap-10 rounded-3xl border border-border bg-card/70 p-8 backdrop-blur-md">
              <div className="flex flex-col gap-6">
                <div className="flex gap-1 text-primary" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, s) => (
                    <Star key={s} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="font-serif text-2xl leading-snug text-pretty">{`“${r.quote}”`}</blockquote>
              </div>
              <figcaption className="flex flex-col gap-1">
                <span className="text-sm font-semibold">{r.name}</span>
                <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{r.place}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
