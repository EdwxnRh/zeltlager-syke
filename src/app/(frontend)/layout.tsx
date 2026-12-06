import type { Metadata } from 'next'

import { Caveat, Outfit } from 'next/font/google'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { IconSprite } from '@/components/Lagerbuch/Icons'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Providers } from '@/providers'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'

import './globals.css'
import './lagerbuch.css'
import { getServerSideURL } from '@/utilities/getURL'

// Schriften werden beim Build heruntergeladen und von der eigenen Domain
// ausgeliefert (keine Verbindung zu Google beim Besuch der Seite).
const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
})
const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-caveat',
  display: 'swap',
})

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html className={`${outfit.variable} ${caveat.variable}`} data-theme="light" lang="de">
      <head>
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <IconSprite />
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          <Header />
          <main>{children}</main>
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
    'Zehn Tage Natur, Abenteuer und Freundschaft: das Sommer-Zeltlager der St. Paulus Kirchengemeinde Syke für Kinder von 8 bis 14 Jahren.',
  openGraph: mergeOpenGraph(),
}
