import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { faqListe, llmsTxt } from '@/components/Lagerbuch/facts'
import { getLager, mitEckdaten } from '@/components/Lagerbuch/Teile'
import { getServerSideURL } from '@/utilities/getURL'

/** Kurzinfos für KI-Assistenten, erzeugt aus den Inhalten im Admin. */
export const revalidate = 3600

export async function GET() {
  const payload = await getPayload({ config: configPromise })
  const gefunden = await payload.find({
    collection: 'pages',
    limit: 100,
    depth: 0,
    overrideAccess: false,
    sort: 'id',
    select: { layout: true, slug: true, title: true, vorschau: true },
  })
  const docs = await mitEckdaten(gefunden.docs)
  const faq = docs.flatMap((d) => (d.layout || []).flatMap((b) => (b.blockType === 'lbFaq' ? faqListe(b.fragen) : [])))
  const seiten = docs.map((d) => ({ slug: d.slug, title: d.title, text: d.vorschau?.text }))
  return new Response(llmsTxt(getServerSideURL(), await getLager(), seiten, faq), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
