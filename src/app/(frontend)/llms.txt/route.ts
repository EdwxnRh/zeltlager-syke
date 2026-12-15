import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { homeFacts, llmsTxt } from '@/components/Lagerbuch/facts'
import { homePage } from '@/endpoints/seed/lagerbuch-content'
import type { Page } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getServerSideURL } from '@/utilities/getURL'

/** Kurzinfos für KI-Assistenten, erzeugt aus den Inhalten im Admin. */
export const revalidate = 3600

export async function GET() {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'home' } },
    limit: 1,
    depth: 0,
    overrideAccess: false,
    select: { layout: true, meta: true },
  })
  const page = (docs[0] as Pick<Page, 'layout' | 'meta'> | undefined) || (homePage as unknown as Pick<Page, 'layout' | 'meta'>)
  const lager = await getCachedGlobal('lager', 0)()
  return new Response(llmsTxt(getServerSideURL(), lager || null, homeFacts(page.layout, page.meta)), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
