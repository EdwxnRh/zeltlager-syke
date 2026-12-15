import React from 'react'

import type { LbTermineBlock } from '@/payload-types'
import { Head, Section, type Tone } from '@/components/Lagerbuch/Section'
import { TermineList } from './Termine.client'

export const LbTermine: React.FC<LbTermineBlock & Tone> = ({ alt, anker, handschrift, titel, text, termine }) => (
  <Section alt={alt} id={anker}>
    <div className="wrap">
      <Head eyebrow={handschrift} lead={text} title={titel} />
      <TermineList
        termine={(termine || []).map((t) => ({
          datum: t.datum || null,
          uhrzeit: t.uhrzeit || '',
          ohneDatum: t.ohneDatum || '',
          titel: t.titel,
          text: t.text || '',
        }))}
      />
    </div>
  </Section>
)
