import React from 'react'

import type { LbPacklisteBlock } from '@/payload-types'
import { Marked } from '@/components/Lagerbuch/Marked'
import { Head, Section, type Tone } from '@/components/Lagerbuch/Section'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { PackChecklist } from './Packliste.client'

export const LbPackliste: React.FC<LbPacklisteBlock & Tone> = ({ alt, anker, handschrift, titel, text, tipp, kategorien, dokumente }) => {
  const cats = (kategorien || []).map((k) => ({
    name: k.name,
    items: (k.gegenstaende || []).map((g) => g.name),
  }))
  const docs = (dokumente || [])
    .filter((d) => d.datei && typeof d.datei === 'object' && d.datei.url)
    .map((d) => ({ titel: d.titel, href: getMediaUrl((d.datei as { url: string }).url) }))

  return (
    <Section alt={alt} className="packsec" id={anker}>
      <div className="wrap">
        <Head eyebrow={handschrift} lead={text} title={titel}>
          {tipp && (
            <p className="psst">
              <Marked text={tipp} />
            </p>
          )}
        </Head>
        <PackChecklist categories={cats} documents={docs} storageKey={`zeltlager-packliste-${anker || 'liste'}`} />
      </div>
    </Section>
  )
}
