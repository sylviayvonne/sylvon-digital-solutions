import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { asset } from '../lib/asset'
import { company, contactDetails } from '../lib/content'

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/why-choose-us', label: 'Why us' },
  { href: '/contact', label: 'Contact' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-background text-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Image
              src={asset('/images/sylvon-logo.png')}
              alt={`${company.name} logo`}
              width={376}
              height={234}
              className="h-32 w-auto sm:h-36"
            />
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Websites · WordPress · Software
            </p>
            <div className="mt-4 flex flex-col gap-1.5 text-sm font-semibold sm:flex-row sm:flex-wrap sm:gap-x-5">
              <a
                href={`mailto:${contactDetails.email}`}
                className="w-fit rounded-full transition-colors hover:text-accent outline-sky focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {contactDetails.email}
              </a>
              <a
                href={contactDetails.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${contactDetails.phone}`}
                className="w-fit rounded-full transition-colors hover:text-accent outline-sky focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 self-start rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent md:self-auto outline-sky focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Start a project
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-full font-medium transition-colors hover:text-foreground outline-sky focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
