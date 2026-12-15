import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  locale: 'de_DE',
  description:
    'Zehn Tage Sommerfreizeit für Kinder von 8 bis 14 Jahren: Natur, Abenteuer und Freundschaft mit der St.-Paulus-Kirchengemeinde Syke.',
  images: [
    {
      url: `${getServerSideURL()}/og.jpg`,
      width: 1200,
      height: 630,
      alt: 'Zeltlager Syke: Banner mit Gitarre, Kreuz und Lagerfeuer',
    },
  ],
  siteName: 'Zeltlager Syke',
  title: 'Zeltlager Syke',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
