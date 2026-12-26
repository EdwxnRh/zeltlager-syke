import type { Metadata } from 'next'

import type { Media, Page, Post, Config } from '../payload-types'

import { plain } from '@/components/Lagerbuch/Marked'
import { mergeOpenGraph } from './mergeOpenGraph'
import { getServerSideURL } from './getURL'

const getImageURL = (image?: Media | Config['db']['defaultIDType'] | null) => {
  const serverUrl = getServerSideURL()

  let url = serverUrl + '/og.jpg'

  if (image && typeof image === 'object' && 'url' in image) {
    const ogUrl = image.sizes?.og?.url

    url = ogUrl ? serverUrl + ogUrl : serverUrl + image.url
  }

  return url
}

export const generateMeta = async (args: {
  doc: Partial<Page> | Partial<Post> | null
  /** Pfad der Seite, z. B. „/“ oder „/posts/mein-beitrag“ (für die kanonische Adresse). */
  path?: string
}): Promise<Metadata> => {
  const { doc } = args
  const path = args.path || (doc?.slug && doc.slug !== 'home' ? `/${doc.slug}` : '/')

  const ogImage = getImageURL(doc?.meta?.image)

  // „Zeltlager Syke“ nur anhängen, wenn es nicht schon im Titel steht.
  const raw = plain(doc?.meta?.title || doc?.title)
  const description = plain(doc?.meta?.description)
  const title = !raw ? 'Zeltlager Syke' : /zeltlager syke/i.test(raw) ? raw : `${raw} | Zeltlager Syke`

  return {
    alternates: { canonical: path },
    description,
    openGraph: mergeOpenGraph({
      description,
      images: ogImage
        ? [
            ogImage.endsWith('/og.jpg')
              ? { url: ogImage, width: 1200, height: 630, alt: 'Zeltlager Syke: Banner mit Gitarre, Kreuz und Lagerfeuer' }
              : { url: ogImage },
          ]
        : undefined,
      title,
      url: path,
    }),
    title: { absolute: title },
  }
}
