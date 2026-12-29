import { Asterisk, Check, Mail, MessageCircle } from 'lucide-react'
import { contactDetails } from '../lib/content'
import { ContactForm } from './contact-form'

const assurances = [
  'Replies from a real person',
  'No jargon, just clear next steps',
  'Support before, during and after launch',
]

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="relative overflow-hidden rounded-3xl border border-line bg-primary p-6 text-primary-foreground shadow-2xl shadow-shadow/50 sm:rounded-[2rem] sm:p-10 lg:p-14">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
        <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground/85">
              <Asterisk aria-hidden="true" className="size-4 text-accent" />
              Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-4 font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              Got a project?{' '}
              <span className="mt-2 inline-block text-accent">Let&apos;s talk.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-primary-foreground/80">
              Tell us a little about your business and what you need. Whether it&apos;s a new
              website, ongoing upkeep or custom software, we&apos;ll point you in the right
              direction.
            </p>
            <ul className="mt-8 flex flex-col gap-3">
              {assurances.map((item) => (
                <li key={item} className="flex items-center gap-3 text-base font-medium">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                    <Check aria-hidden="true" className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 border-t border-primary-foreground/15 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground/70">
                Or reach us directly
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="inline-flex items-center gap-2 break-all text-base font-semibold text-primary-foreground underline decoration-accent/60 underline-offset-4 transition-colors hover:decoration-accent outline-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <Mail aria-hidden="true" className="size-4 shrink-0 text-accent" />
                  {contactDetails.email}
                </a>
                <a
                  href={contactDetails.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${contactDetails.phone}`}
                  className="inline-flex items-center gap-2 text-base font-semibold text-primary-foreground underline decoration-accent/60 underline-offset-4 transition-colors hover:decoration-accent outline-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <MessageCircle aria-hidden="true" className="size-4 shrink-0 text-accent" />
                  WhatsApp
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
