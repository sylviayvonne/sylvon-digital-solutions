import { ArrowUpRight, LifeBuoy, MessagesSquare, Puzzle, RefreshCw, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Link from 'next/link'
import { reasons } from '../lib/content'

const reasonIcons: Record<string, LucideIcon> = {
  'Reliable technical support': LifeBuoy,
  'Responsive communication': MessagesSquare,
  'Customized solutions': Puzzle,
  'Website security and maintenance': ShieldCheck,
  'Ongoing technical support': RefreshCw,
}

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" aria-labelledby="why-heading" className="scroll-mt-24 bg-background">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-sky">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            Why choose us
          </p>
          <h2
            id="why-heading"
            className="mt-4 font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            A tech team that <span className="text-accent">has your back.</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            We keep things simple, answer when you reach out, and build around your business —
            not the other way round.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-base font-semibold text-accent-foreground transition-colors hover:bg-foreground hover:text-background outline-sky focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Let&apos;s talk
            <ArrowUpRight aria-hidden="true" className="size-5" />
          </Link>
        </div>

        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
          {reasons.map((reason) => {
            const Icon = reasonIcons[reason.title]

            return (
              <li key={reason.title} className="flex gap-5 px-6 py-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                    {reason.title}
                  </h3>
                  <p className="mt-1.5 text-base leading-relaxed text-muted-foreground">
                    {reason.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
