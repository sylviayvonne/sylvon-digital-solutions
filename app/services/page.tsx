import type { Metadata } from 'next'
import { ServicesSection } from '../../components/services-section'
import { SiteFooter } from '../../components/site-footer'
import { SiteHeader } from '../../components/site-header'
import { company } from '../../lib/content'

export const metadata: Metadata = {
  title: `Services | ${company.name}`,
  description: `Websites, WordPress development, custom software and ongoing support from ${company.name}.`,
}

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <ServicesSection />
      </main>
      <SiteFooter />
    </>
  )
}
