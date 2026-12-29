import type { Metadata } from 'next'
import { SiteFooter } from '../../components/site-footer'
import { SiteHeader } from '../../components/site-header'
import { WhyChooseUsSection } from '../../components/why-choose-us-section'
import { company } from '../../lib/content'

export const metadata: Metadata = {
  title: `Why choose us | ${company.name}`,
  description: `The support, communication and long-term care that sets ${company.name} apart.`,
}

export default function WhyChooseUsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <WhyChooseUsSection />
      </main>
      <SiteFooter />
    </>
  )
}
