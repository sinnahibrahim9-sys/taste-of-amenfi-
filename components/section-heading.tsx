import { Reveal } from '@/components/reveal'

export function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <Reveal className="flex max-w-2xl flex-col gap-6">
      <p className="flex items-center gap-4 text-xs uppercase tracking-[0.5em] text-primary">
        <span className="h-px w-10 bg-primary" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="font-serif text-5xl font-medium leading-none text-balance md:text-7xl">{title}</h2>
      {body ? <p className="text-base leading-relaxed text-muted-foreground text-pretty md:text-lg">{body}</p> : null}
    </Reveal>
  )
}
