import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const shots = [
  { src: '/images/gallery-interior.png', alt: 'Candlelit dining room with amber pendant lights and dark wood tables', caption: 'The dining room', span: 'md:col-span-7 md:row-span-2' },
  { src: '/images/gallery-chef.png', alt: 'Chef carefully plating a dish in the kitchen', caption: 'At the pass', span: 'md:col-span-5' },
  { src: '/images/gallery-spices.png', alt: 'Scotch bonnet peppers, ginger and spices in brass bowls', caption: 'From the market', span: 'md:col-span-5' },
  { src: '/images/gallery-table.png', alt: 'Friends toasting over a table of Ghanaian dishes', caption: 'Shared tables', span: 'md:col-span-12' },
]

export function Gallery() {
  return (
    <section id="gallery" className="relative mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-40">
      <SectionHeading
        eyebrow="Gallery"
        title="An evening in Amenfi."
        body="Low light, warm brass and the scent of smoke — a room built for long dinners."
      />
      <div className="mt-16 grid auto-rows-[260px] gap-4 md:grid-cols-12 md:auto-rows-[300px] md:gap-6">
        {shots.map((shot, i) => (
          <Reveal key={shot.src} as="figure" delay={i * 120} className={`group relative overflow-hidden rounded-3xl ${shot.span}`}>
            <Image
              src={shot.src || '/placeholder.svg'}
              alt={shot.alt}
              fill
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <figcaption className="absolute bottom-5 left-6 font-serif text-2xl italic text-foreground">{shot.caption}</figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
