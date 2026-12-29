import { ContactSection } from '../components/contact-section'
import { Hero } from '../components/hero'
import { ServicesSection } from '../components/services-section'
import { SiteFooter } from '../components/site-footer'
import { SiteHeader } from '../components/site-header'
import { Ticker } from '../components/ticker'
import { WhyChooseUsSection } from '../components/why-choose-us-section'
import { WorkSection } from '../components/work-section'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Ticker />
        <ServicesSection />
        <WorkSection />
        <WhyChooseUsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
