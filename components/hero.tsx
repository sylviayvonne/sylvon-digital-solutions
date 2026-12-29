import { ArrowRight, ArrowUpRight, Asterisk, Database, Globe, LifeBuoy, PenTool } from 'lucide-react'
import Link from 'next/link'
import { company } from '../lib/content'

const mockTiles = [
  { icon: Globe, label: 'Websites' },
  { icon: PenTool, label: 'WordPress' },
  { icon: Database, label: 'Software' },
]

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-primary text-primary-foreground"
    >
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div>
          <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground/90 sm:px-4">
            <Asterisk aria-hidden="true" className="size-4 shrink-0 text-accent" />
            Technology solutions provider
          </p>
          <h1
            id="hero-heading"
            className="animate-rise mt-6 font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-balance sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '90ms' }}
          >
            Websites, WordPress &amp; custom software{' '}
            <span className="mt-2 inline-block text-accent">built to work.</span>
          </h1>
          <p
            className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80"
            style={{ animationDelay: '180ms' }}
          >
            {company.description}
          </p>
          <div
            className="animate-rise mt-9 flex flex-wrap gap-3"
            style={{ animationDelay: '270ms' }}
          >
            <Link
              href="/contact"
              className="inline-flex h-13 items-center gap-2 rounded-full bg-accent px-7 text-base font-semibold text-accent-foreground transition-colors hover:bg-foreground hover:text-background outline-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Start a project
              <ArrowUpRight aria-hidden="true" className="size-5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex h-13 items-center gap-2 rounded-full border border-primary-foreground/30 px-7 text-base font-semibold text-primary-foreground transition-colors hover:border-primary-foreground hover:bg-primary-foreground hover:text-primary outline-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              See services
              <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </div>
        </div>

        <div
          className="animate-rise relative mx-auto w-full max-w-[420px] pb-12 sm:max-w-md lg:mx-0 lg:justify-self-end"
          style={{ animationDelay: '220ms' }}
        >
          <div className="rounded-2xl border border-line bg-surface p-2.5 text-foreground shadow-2xl shadow-shadow/60">
            <div className="flex items-center gap-2 px-2 pb-2 pt-1">
              <span className="size-2.5 rounded-full bg-muted-foreground/35" />
              <span className="size-2.5 rounded-full bg-muted-foreground/35" />
              <span className="size-2.5 rounded-full bg-muted-foreground/35" />
              <span className="ml-2 flex-1 truncate rounded-full border border-line bg-background px-3 py-1 text-center text-xs font-medium text-muted-foreground">
                sylvondigitalsolutions
              </span>
            </div>
            <div className="overflow-hidden rounded-xl border border-line">
              <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2.5">
                <span className="font-display text-sm font-bold text-foreground">Sylvon</span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-1.5 w-7 rounded-full bg-foreground/15" />
                  <span className="h-1.5 w-7 rounded-full bg-foreground/15" />
                  <span className="h-1.5 w-7 rounded-full bg-foreground/15" />
                </div>
                <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
                  Get a quote
                </span>
              </div>
              <div className="bg-background px-4 pb-4 pt-5">
                <p className="font-display text-2xl font-extrabold leading-[1.05] tracking-tight text-foreground">
                  Your business,
                  <br />
                  built for the web.
                </p>
                <p className="mt-2 max-w-[250px] text-sm leading-snug text-muted-foreground">
                  Websites, WordPress and custom software that work as hard as you do.
                </p>
                <div className="mt-3.5 flex gap-2">
                  <span className="rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
                    Start a project
                  </span>
                  <span className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-foreground">
                    Our services
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {mockTiles.map(({ icon: Icon, label }) => (
                    <div key={label} className="rounded-lg border border-line bg-surface p-2.5">
                      <Icon aria-hidden="true" className="size-4 text-sky" />
                      <p className="mt-1.5 text-xs font-semibold text-foreground">{label}</p>
                      <span className="mt-2 block h-1 w-full rounded-full bg-foreground/10" />
                      <span className="mt-1 block h-1 w-2/3 rounded-full bg-foreground/10" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-1 left-0 flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-foreground shadow-lg shadow-shadow/50">
            <LifeBuoy aria-hidden="true" className="size-4 text-accent" />
            Support that stays
          </div>
        </div>
      </div>
    </section>
  )
}
