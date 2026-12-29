import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { asset } from '../lib/asset'
import { company } from '../lib/content'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/why-choose-us', label: 'Why us' },
  { href: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-background focus:outline-2 focus:outline-offset-2 focus:outline-sky"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-3.5 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-xl outline-primary focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <Image
              src={asset('/images/sylvon-monogram.png')}
              alt=""
              aria-hidden="true"
              width={242}
              height={206}
              priority
              className="h-12 w-auto"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-extrabold tracking-tight">
                {company.shortName}
              </span>
              <span className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-sky">
                Digital Solutions
              </span>
            </span>
          </Link>
          <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
            <ul className="flex items-center gap-1 sm:gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-md px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-foreground/10 hover:text-foreground outline-sky focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="ml-1 hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-colors hover:bg-foreground hover:text-background sm:inline-flex outline-sky focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Start a project
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </nav>
        </div>
      </header>
    </>
  )
}
