import type { Metadata, Viewport } from 'next'

import { Gabarito, Luckiest_Guy } from 'next/font/google'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { SymbolSprite } from '@/components/Lagerbuch/Symbol'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Providers } from '@/providers'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'

import './globals.css'
import './gruen.css'
import { getServerSideURL } from '@/utilities/getURL'

// Schriften werden beim Build heruntergeladen und von der eigenen Domain
// ausgeliefert (keine Verbindung zu Google beim Besuch der Seite).
const gabarito = Gabarito({ subsets: ['latin'], variable: '--font-text', display: 'swap' })
const luckiest = Luckiest_Guy({ subsets: ['latin'], weight: '400', variable: '--font-titel', display: 'swap' })

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html className={`${gabarito.variable} ${luckiest.variable}`} data-theme="light" lang="de">
      <head>
        <link href="/favicon.ico" rel="icon" sizes="48x48" />
        <link href="/favicon-96.png" rel="icon" sizes="96x96" type="image/png" />
        <link href="/site.webmanifest" rel="manifest" />
        <link href="/apple-touch-icon.png" rel="apple-touch-icon" />
        <link href="/llms.txt" rel="alternate" title="Kurzinfos für KI-Assistenten" type="text/plain" />
      </head>
      <body>
        <SymbolSprite />
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          <Header />
          <main id="inhalt" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  title: {
    default: 'Zeltlager Syke',
    template: '%s | Zeltlager Syke',
  },
  description:
    'Zehn Tage Sommerfreizeit für Kinder von 8 bis 14 Jahren: Natur, Abenteuer und Freundschaft mit erfahrenen Teamer:innen der St.-Paulus-Kirchengemeinde Syke.',
  applicationName: 'Zeltlager Syke',
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  openGraph: mergeOpenGraph(),
  other: { 'geo.region': 'DE-NI', 'geo.placename': 'Syke, Landkreis Diepholz' },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: '#0d443a',
}
