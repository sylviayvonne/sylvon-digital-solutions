import { ArrowUpRight, Briefcase, CircleCheck } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { asset } from '../lib/asset'
import { cms } from '../lib/cms'
import { cn } from '../lib/utils'

function coverClass(cover: string) {
  if (cover === 'accent') return 'bg-accent text-accent-foreground'
  if (cover === 'ink') return 'bg-foreground text-background'
  return 'bg-primary text-primary-foreground'
}

function projectHref(url: string | undefined, site: string | undefined) {
  const raw = (url || site || '').trim()
  if (!raw) return null
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`
}

function displayLink(href: string) {
  return href.replace(/^https?:\/\//i, '').replace(/\/+$/, '')
}

function MockBrowser({ client, site }: { client: string; site?: string }) {
  const domain = site || `${client.toLowerCase().replace(/[^a-z0-9]+/g, '')}.com`

  return (
    <div
      aria-hidden="true"
      className="w-full rounded-xl border border-line bg-surface p-2 text-foreground shadow-lg shadow-shadow/50"
    >
      <div className="flex items-center gap-1.5 px-1 pb-1.5 pt-0.5">
        <span className="size-2 rounded-full bg-muted-foreground/35" />
        <span className="size-2 rounded-full bg-muted-foreground/35" />
        <span className="size-2 rounded-full bg-muted-foreground/35" />
        <span className="ml-1.5 flex-1 truncate rounded-full border border-line bg-background px-2.5 py-0.5 text-center text-[11px] font-medium leading-snug text-muted-foreground">
          {domain}
        </span>
      </div>
      <div className="rounded-lg border border-line bg-background px-3.5 pb-3 pt-2.5">
        <p className="truncate font-display text-base font-bold leading-tight tracking-tight">
          {client}
        </p>
        <div className="mt-2 flex items-center gap-1.5">
          <span className="h-2 w-14 rounded-full bg-primary" />
          <span className="h-2 w-9 rounded-full bg-foreground/10" />
          <span className="h-2 w-7 rounded-full bg-foreground/10" />
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          <span className="h-7 rounded-md border border-line bg-surface" />
          <span className="h-7 rounded-md bg-accent" />
          <span className="h-7 rounded-md border border-line bg-surface" />
        </div>
      </div>
    </div>
  )
}

export async function WorkSection() {
  const entries = await cms.getEntries('work')
  const projects = entries.filter((entry) => entry.data.status === 'published')

  if (projects.length === 0) return null

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-24 border-y border-line bg-surface"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-sky">
              <Briefcase aria-hidden="true" className="size-4" />
              Work we&apos;ve done
            </p>
            <h2
              id="work-heading"
              className="mt-4 max-w-2xl font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              Projects we&apos;ve built and stayed on for.
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
            A few of the websites, WordPress builds and custom tools we&apos;ve designed, launched
            and kept running for clients. Open any project to see the live site.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const { data } = project
            const hasImage = Boolean(data.image)
            const href = projectHref(data.url, data.site)

            const card = (
              <article className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-background text-foreground shadow-lg shadow-shadow/40 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-foreground/20">
                <div
                  className={cn(
                    'relative flex h-44 items-center overflow-hidden border-b border-line px-5',
                    hasImage ? 'bg-background' : coverClass(data.cover),
                  )}
                >
                  {data.image ? (
                    <Image
                      src={asset(data.image)}
                      alt={`Preview of the ${data.client} project`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <MockBrowser client={data.client} site={data.site} />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em]">
                    <span className="text-sky">{data.client}</span>
                    <span className="text-muted-foreground"> · {data.sector}</span>
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug tracking-tight text-balance">
                    {data.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-muted-foreground">
                    {data.description}
                  </p>
                  <div className="mt-4 flex items-start gap-2 border-t border-line pt-4">
                    <CircleCheck
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-sky"
                    />
                    <p className="text-sm font-medium leading-snug">
                      <span className="sr-only">Outcome: </span>
                      {data.outcome}
                    </p>
                  </div>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {data.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                {href ? (
                  <div className="flex items-center justify-between gap-3 border-t border-line bg-surface px-6 py-3.5 text-sm font-semibold text-foreground">
                    <span className="truncate">
                      Visit {displayLink(href)}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid size-7 shrink-0 place-items-center rounded-full border border-line bg-background text-foreground transition-transform duration-200 group-hover:rotate-45"
                    >
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                ) : null}
              </article>
            )

            return (
              <li key={project.slug} className="flex">
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full w-full rounded-2xl outline-sky focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {card}
                  </a>
                ) : (
                  card
                )}
              </li>
            )
          })}
        </ul>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xl font-semibold tracking-tight text-pretty sm:text-2xl">
            Have something similar in mind? Let&apos;s talk it through.
          </p>
          <Link
            href="/contact"
            className="inline-flex h-12 w-fit shrink-0 items-center gap-2 rounded-full bg-accent px-6 text-base font-semibold text-accent-foreground transition-colors hover:bg-foreground hover:text-background outline-sky focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Start a project
            <ArrowUpRight aria-hidden="true" className="size-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
