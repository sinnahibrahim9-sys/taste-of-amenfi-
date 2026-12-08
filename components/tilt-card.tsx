'use client'

import Image from 'next/image'
import { useRef, type PointerEvent } from 'react'
import { MessageCircle } from 'lucide-react'
import { whatsappLink, type Dish } from '@/lib/site'

export function TiltCard({ dish }: { dish: Dish }) {
  const ref = useRef<HTMLDivElement>(null)

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el || e.pointerType === 'touch') return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    el.style.setProperty('--rx', `${(0.5 - y) * 16}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 18}deg`)
    el.style.setProperty('--gx', `${x * 100}%`)
    el.style.setProperty('--gy', `${y * 100}%`)
    el.style.setProperty('--glare', '1')
  }

  function onLeave() {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--glare', '0')
  }

  return (
    <div className="[perspective:1200px]">
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="group relative rounded-3xl border border-border bg-card/80 p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-md transition-transform duration-300 ease-out [transform-style:preserve-3d] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl [transform:translateZ(30px)]">
          <Image
            src={dish.image || '/placeholder.svg'}
            alt={`${dish.name} — ${dish.local}`}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full border border-primary/40 bg-background/60 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-primary backdrop-blur">
            {dish.tag}
          </span>
        </div>

        <div className="flex flex-col gap-4 p-5 [transform:translateZ(50px)] md:p-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{dish.local}</p>
              <h3 className="mt-1 font-serif text-3xl font-medium md:text-4xl">{dish.name}</h3>
            </div>
            <p className="shrink-0 font-serif text-3xl text-primary">
              <span className="mr-1 align-top text-xs font-sans tracking-widest">GHS</span>
              {dish.price}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{dish.description}</p>
          <a
            href={whatsappLink(`Hello Taste of Amenfi, I'd like to order ${dish.name} (GHS ${dish.price}).`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary transition-colors hover:text-foreground"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Order this dish
          </a>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300 [opacity:var(--glare,0)] [background:radial-gradient(circle_at_var(--gx,50%)_var(--gy,50%),rgba(243,212,143,0.18),transparent_45%)]"
        />
      </div>
    </div>
  )
}
