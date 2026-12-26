import React from 'react'

import type { Page } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'
import { jsonLd } from './facts'
import { plain } from './Marked'
import { getLager } from './Teile'

export const JsonLd: React.FC<{ data: object | null }> = ({ data }) =>
  data && (
    <script dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} type="application/ld+json" />
  )

/** Strukturierte Daten (schema.org) für Suchmaschinen und KI-Assistenten, nur auf der Startseite. */
export const SiteJsonLd: React.FC<{ page: Pick<Page, 'meta' | 'title'> }> = async ({ page }) => (
  <JsonLd data={jsonLd(getServerSideURL(), await getLager(), plain(page.meta?.description), plain(page.meta?.title || page.title))} />
)
