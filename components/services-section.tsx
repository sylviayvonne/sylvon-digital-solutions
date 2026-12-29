import {
  Code,
  Database,
  Globe,
  LifeBuoy,
  Link2,
  Mail,
  PenTool,
  Search,
  Server,
  Share2,
  Sparkles,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { services, type ServiceTone } from '../lib/content'
import { cn } from '../lib/utils'

const serviceIcons: Record<string, LucideIcon> = {
  'Website development': Globe,
  'WordPress development': PenTool,
  'Software development': Code,
  'Social Media Management': Share2,
  'Search Engine Optimization (SEO)': Search,
  'Website maintenance': Wrench,
  'Website hosting management': Server,
  'Domain management': Link2,
  'Email configuration': Mail,
  'Database management': Database,
  'Technical support': LifeBuoy,
}

const toneStyles: Record<
  ServiceTone,
  { card: string; icon: string; description: string; tag: string }
> = {
  primary: {
    card: 'border-primary-foreground/15 bg-primary text-primary-foreground',
    icon: 'bg-accent text-accent-foreground',
    description: 'text-primary-foreground/80',
    tag: 'border-primary-foreground/25 text-primary-foreground/85',
  },
  accent: {
    card: 'border-accent-foreground/15 bg-accent text-accent-foreground',
    icon: 'bg-background text-accent',
    description: 'text-accent-foreground/80',
    tag: 'border-accent-foreground/30 text-accent-foreground/85',
  },
  ink: {
    card: 'border-background/10 bg-foreground text-background',
    icon: 'bg-primary text-primary-foreground',
    description: 'text-background/75',
    tag: 'border-background/20 text-background/75',
  },
  surface: {
    card: 'border-line bg-surface text-foreground',
    icon: 'bg-primary text-primary-foreground',
    description: 'text-muted-foreground',
    tag: 'border-line text-muted-foreground',
  },
}

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-sky">
            <Sparkles aria-hidden="true" className="size-4" />
            What we do
          </p>
          <h2
            id="services-heading"
            className="mt-4 max-w-2xl font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Everything you need to launch and run online.
          </h2>
        </div>
        <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
          From the first line of code to day-to-day upkeep and growth, one team handles the whole stack.
        </p>
      </div>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = serviceIcons[service.title]
          const styles = toneStyles[service.tone]

          return (
            <li
              key={service.title}
              className={cn(
                'flex flex-col rounded-2xl border p-6 shadow-lg shadow-shadow/40 sm:p-7',
                styles.card,
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    'grid size-11 place-items-center rounded-xl',
                    styles.icon,
                  )}
                >
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <span
                  className={cn(
                    'rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider',
                    styles.tag,
                  )}
                >
                  {service.group}
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold leading-tight tracking-tight">
                {service.title}
              </h3>
              <p className={cn('mt-2.5 text-base leading-relaxed', styles.description)}>
                {service.description}
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
