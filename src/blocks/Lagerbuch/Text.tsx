import React from 'react'

import type { LbTextBlock } from '@/payload-types'
import RichText from '@/components/RichText'

export const LbText: React.FC<LbTextBlock> = ({ anker, handschrift, titel, inhalt, hintergrund }) => (
  <section className={`band${hintergrund === 'mist' ? ' mist' : ''}`} id={anker || undefined}>
    <div className="wrap textblock">
      {handschrift && (
        <p className="hand" style={{ color: 'var(--coral)', fontSize: 30, margin: '0 0 6px' }}>
          {handschrift}
        </p>
      )}
      {titel && <h2>{titel}</h2>}
      <RichText data={inhalt} enableGutter={false} enableProse={false} />
    </div>
  </section>
)
