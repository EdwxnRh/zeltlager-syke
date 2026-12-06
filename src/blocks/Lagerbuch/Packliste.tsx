import React from 'react'

import type { LbPacklisteBlock } from '@/payload-types'
import { Marked } from '@/components/Lagerbuch/Marked'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { Treeline } from './Waves'
import { PackChecklist } from './Packliste.client'

export const LbPackliste: React.FC<LbPacklisteBlock> = ({ anker, handschrift, titel, text, tipp, kategorien, dokumente }) => {
  const cats = (kategorien || []).map((k) => ({
    name: k.name,
    items: (k.gegenstaende || []).map((g) => g.name),
  }))
  const docs = (dokumente || [])
    .filter((d) => d.datei && typeof d.datei === 'object' && d.datei.url)
    .map((d) => ({ titel: d.titel, href: getMediaUrl((d.datei as { url: string }).url) }))

  return (
    <section className="band pack" id={anker || undefined}>
      <Treeline />
      {tipp && <p className="psst">{tipp}</p>}
      <div className="wrap" style={{ paddingTop: 20 }}>
        {handschrift && (
          <p className="hand" style={{ color: '#ffd7cc', fontSize: 34, margin: '0 0 6px' }}>
            {handschrift}
          </p>
        )}
        <h2>{titel}</h2>
        {text && (
          <p className="intro2">
            <Marked text={text} />
          </p>
        )}
        <PackChecklist categories={cats} documents={docs} storageKey={`zeltlager-packliste-${anker || 'liste'}`} />
      </div>
    </section>
  )
}
