import React from 'react'

import type { LbFaqBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { Head, Section, type Tone } from '@/components/Lagerbuch/Section'
import { FaqList } from './Faq.client'

export const LbFaq: React.FC<LbFaqBlock & Tone> = ({ alt, anker, titel, handschrift, fragen }) => (
  <Section alt={alt} id={anker}>
    <div className="wrap">
      <Head eyebrow={handschrift} title={titel} />
      {fragen && fragen.length > 0 && (
        <FaqList
          items={fragen.map((f, i) => ({
            id: f.id || String(i),
            frage: f.frage,
            thema: f.thema?.trim() || '',
            antwort: <RichText className="answer" data={f.antwort} enableGutter={false} enableProse={false} />,
          }))}
        />
      )}
    </div>
  </Section>
)
