import type { Metadata } from 'next'
import { SiteFooter } from '../../components/site-footer'
import { SiteHeader } from '../../components/site-header'
import { WorkSection } from '../../components/work-section'
import { company } from '../../lib/content'

export const metadata: Metadata = {
  title: `Our work | ${company.name}`,
  description: `Websites, online stores and custom systems built by ${company.name}.`,
}

export default function WorkPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <WorkSection />
      </main>
      <SiteFooter />
    </>
  )
}
