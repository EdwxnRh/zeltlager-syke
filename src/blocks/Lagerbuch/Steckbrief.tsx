import React from 'react'

import type { LbSteckbriefBlock } from '@/payload-types'
import { Marked } from '@/components/Lagerbuch/Marked'
import { Head, Section, type Tone } from '@/components/Lagerbuch/Section'

/** Sachliche Fakten in Zeilen, gut lesbar für Eltern, Suchmaschinen und KI-Assistenten. */
export const LbSteckbrief: React.FC<LbSteckbriefBlock & Tone> = ({ alt, anker, titel, text, zeilen }) => (
  <Section alt={alt} id={anker}>
    <div className="wrap">
      <Head lead={text} title={titel} />
      {zeilen && zeilen.length > 0 && (
        <dl className="spec rv">
          {zeilen.map((z, i) => (
            <div key={z.id || i}>
              <dt>{z.frage}</dt>
              <dd>
                <Marked text={z.antwort} />
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  </Section>
)
