import React from 'react'

import type { LbTeamBlock } from '@/payload-types'
import { Media } from '@/components/Media'
import { Icon } from '@/components/Lagerbuch/Icons'
import { Marked } from '@/components/Lagerbuch/Marked'

export const LbTeam: React.FC<LbTeamBlock> = ({ anker, titel, handschrift, gruppenfoto, karten }) => (
  <section className="band" id={anker || undefined}>
    <div className="wrap">
      <span className="pebble c d2" style={{ width: 58, height: 50, left: -22, top: -46 }} />
      <div className="faqhead">
        <h2 style={{ margin: 0 }}>{titel}</h2>
        {handschrift && (
          <p className="hand">
            {handschrift} <Icon className="" name="arrow" style={{ transform: 'rotate(80deg)' }} />
          </p>
        )}
      </div>
      {gruppenfoto && typeof gruppenfoto === 'object' && (
        <div className="teamphoto">
          <span className="tape" />
          <Media resource={gruppenfoto} size="(max-width: 1180px) 100vw, 1180px" />
        </div>
      )}
      {karten && karten.length > 0 && (
        <div className="team">
          {karten.map((k, i) => (
            <article className="tcard" key={k.id || i}>
              <span className="tbadge">
                <Icon name={k.icon} style={{ color: '#fff' }} />
              </span>
              <h3>{k.titel}</h3>
              <p>
                <Marked text={k.text} />
              </p>
              {k.handschrift && <p className="hand">{k.handschrift}</p>}
            </article>
          ))}
        </div>
      )}
    </div>
  </section>
)
