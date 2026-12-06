import React from 'react'

import type { LbFotosBlock } from '@/payload-types'
import { Media } from '@/components/Media'
import { Marked } from '@/components/Lagerbuch/Marked'

export const LbFotos: React.FC<LbFotosBlock> = ({ anker, handschrift, titel, text, fotos }) => {
  const list = (fotos || []).filter((f) => f.bild && typeof f.bild === 'object')
  if (list.length === 0) return null
  return (
    <section className="band" id={anker || undefined}>
      <div className="wrap">
        {handschrift && (
          <p className="hand" style={{ color: 'var(--coral)', fontSize: 30, margin: '0 0 6px' }}>
            {handschrift}
          </p>
        )}
        <h2>{titel}</h2>
        {text && (
          <p style={{ color: 'var(--muted)' }}>
            <Marked text={text} />
          </p>
        )}
        <div className="photos">
          {list.map((f, i) => (
            <figure className="polaroid" key={f.id || i}>
              <span className="tape" />
              <Media imgClassName="polaroid-img" resource={f.bild} size="(max-width: 720px) 100vw, 400px" />
              {f.unterschrift && <figcaption className="hand">{f.unterschrift}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
