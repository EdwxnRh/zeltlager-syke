import React from 'react'

import type { LbTextBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { Section, type Tone } from '@/components/Lagerbuch/Section'

export const LbText: React.FC<LbTextBlock & Tone> = ({ alt, anker, titel, inhalt }) => (
  <Section alt={alt} id={anker}>
    <div className="wrap textblock">
      {titel && <h2>{titel}</h2>}
      <RichText data={inhalt} enableGutter={false} enableProse={false} />
    </div>
  </Section>
)
