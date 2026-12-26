import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'

import type { LbFaqBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { faqJsonLd, faqListe, lexicalText } from '@/components/Lagerbuch/facts'
import { JsonLd } from '@/components/Lagerbuch/SiteJsonLd'
import { norm } from '@/components/Lagerbuch/suche'
import { mitEckdaten, Teil } from '@/components/Lagerbuch/Teile'
import { FaqSuche } from './Faq.client'

export const LbFaq: React.FC<LbFaqBlock> = async ({ fragen }) => {
  const payload = await getPayload({ config: configPromise })
  const seiten = await payload.find({
    collection: 'pages',
    depth: 0,
    limit: 100,
    overrideAccess: false,
    select: { title: true, slug: true, vorschau: true },
    where: { 'vorschau.suchworte': { exists: true } },
  })
  const docs = await mitEckdaten(seiten.docs)
  return (
    <Teil className="knapp" farbe="blatt">
      <JsonLd data={faqJsonLd(faqListe(fragen))} />
      <FaqSuche
        fragen={(fragen || []).map((f) => ({
          frage: f.frage,
          thema: f.thema || 'Weitere Fragen',
          text: norm(`${f.frage} ${lexicalText(f.antwort)} ${f.suchworte || ''}`),
          antwort: <RichText data={f.antwort} enableGutter={false} enableProse={false} />,
        }))}
        seiten={docs
          .filter((s) => s.vorschau?.suchworte)
          .map((s) => ({ titel: s.title, href: `/${s.slug}`, text: norm(`${s.title} ${s.vorschau?.suchworte}`) }))}
      />
    </Teil>
  )
}
