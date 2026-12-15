import React from 'react'

import type { Page } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getServerSideURL } from '@/utilities/getURL'
import { homeFacts, jsonLd } from './facts'

/** Strukturierte Daten (schema.org) für Suchmaschinen und KI-Assistenten, nur auf der Startseite. */
export const SiteJsonLd: React.FC<{ page: Pick<Page, 'layout' | 'meta' | 'title'> }> = async ({ page }) => {
  const lager = await getCachedGlobal('lager', 0)()
  const data = jsonLd(getServerSideURL(), lager || null, homeFacts(page.layout, page.meta), page.meta?.title || page.title || 'Zeltlager Syke')
  return (
    <script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
      type="application/ld+json"
    />
  )
}
