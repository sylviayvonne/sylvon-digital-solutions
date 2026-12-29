import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google'
import { LiveChat } from '../components/live-chat'
import { company } from '../lib/content'
import './globals.css'

const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage' })
const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument' })

export const metadata: Metadata = {
  title: `${company.name} | Website, WordPress and Software Services`,
  description: company.description,
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#070a11',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        <LiveChat />
        {process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_XAMPP_EXPORT !== '1' && (
          <Analytics />
        )}
      </body>
    </html>
  )
}
