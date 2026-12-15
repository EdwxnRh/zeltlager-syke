import React from 'react'

import type { LbTeamBlock } from '@/payload-types'
import { Media } from '@/components/Media'
import { Marked } from '@/components/Lagerbuch/Marked'
import { Head, PhotoPlaceholder, Section, type Tone } from '@/components/Lagerbuch/Section'

export const LbTeam: React.FC<LbTeamBlock & Tone> = ({ alt, anker, titel, handschrift, text, gruppenfoto, karten }) => (
  <Section alt={alt} id={anker}>
    <div className="wrap">
      <Head eyebrow={handschrift} lead={text} title={titel} />
      {gruppenfoto && typeof gruppenfoto === 'object' ? (
        <figure className="photo team-photo rv">
          <Media resource={gruppenfoto} size="(max-width: 1024px) 100vw, 980px" />
        </figure>
      ) : (
        <PhotoPlaceholder className="team-photo rv" hint="Querformat" title="alle Teamer:innen" />
      )}
      {karten && karten.length > 0 && (
        <div className="team">
          {karten.map((k, i) => (
            <article className="rv" key={k.id || i}>
              <p className="lbl">{k.titel}</p>
              {k.handschrift && <h3>{k.handschrift}</h3>}
              <p>
                <Marked text={k.text} />
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  </Section>
)
