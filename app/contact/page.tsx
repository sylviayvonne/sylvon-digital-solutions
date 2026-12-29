import type { Metadata } from 'next'
import { ContactSection } from '../../components/contact-section'
import { SiteFooter } from '../../components/site-footer'
import { SiteHeader } from '../../components/site-header'
import { company } from '../../lib/content'

export const metadata: Metadata = {
  title: `Contact | ${company.name}`,
  description: `Start a project with ${company.name} — send your details, email or message on WhatsApp.`,
}

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
