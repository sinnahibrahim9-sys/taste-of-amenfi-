import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { TiltCard } from '@/components/tilt-card'
import { dishes } from '@/lib/site'

export function MenuSection() {
  return (
    <section id="menu" className="relative mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-40">
      <SectionHeading
        eyebrow="The Menu"
        title="Four dishes. Generations of fire."
        body="Every plate is cooked to order over firewood and charcoal, with produce from farms across the Western Region."
      />
      <div className="mt-16 grid gap-8 md:grid-cols-2 md:gap-10">
        {dishes.map((dish, i) => (
          <Reveal key={dish.name} delay={(i % 2) * 150} className={i % 2 === 1 ? 'md:translate-y-16' : undefined}>
            <TiltCard dish={dish} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
