import React from 'react'

import type { LbTagesablaufBlock } from '@/payload-types'
import { Marked } from '@/components/Lagerbuch/Marked'
import { Head, Section, type Tone } from '@/components/Lagerbuch/Section'
import { DayGallery } from './Tagesablauf.client'

/**
 * Himmelsfarben vom Morgen bis in die Nacht, dazu der Sonnenstand (0 = Osten, 1 = Westen).
 * Jeder Eintrag bekommt die Farbe, die zu seiner Position im Tag passt – egal wie viele Einträge es gibt.
 */
const SKY: { top: string; bottom: string; t: number; sun: string; night?: boolean; moon?: boolean }[] = [
  { top: '#ffd9b5', bottom: '#fff3e8', t: 0.04, sun: '#ff9a5c' },
  { top: '#ffe6bf', bottom: '#fffaf0', t: 0.18, sun: '#ffb648' },
  { top: '#bfe1fb', bottom: '#f1f8fe', t: 0.36, sun: '#ffcf3f' },
  { top: '#a9d6fa', bottom: '#eef7ff', t: 0.5, sun: '#ffd43b' },
  { top: '#b8ddf7', bottom: '#f2f9ff', t: 0.62, sun: '#ffd23f' },
  { top: '#a6d0f3', bottom: '#fff2d6', t: 0.76, sun: '#ffc53a' },
  { top: '#fbbd85', bottom: '#ffe7c4', t: 0.92, sun: '#ff7d3a' },
  { top: '#2f3470', bottom: '#b9647a', t: 0.99, sun: '#ff8f5a', night: true },
  { top: '#060b22', bottom: '#1a2550', t: 0.72, sun: '#f3efdc', night: true, moon: true },
]

export const LbTagesablauf: React.FC<LbTagesablaufBlock & Tone> = ({ alt, anker, titel, text, eintraege, notizen }) => {
  const list = eintraege || []
  const n = list.length
  return (
    <Section alt={alt} id={anker}>
      <div className="wrap">
        <Head lead={text} title={titel} />
      </div>
      {n > 0 && (
        <DayGallery label={`${titel}, seitlich scrollbar`}>
          {list.map((e, i) => {
            const s = SKY[n === 1 ? 0 : Math.round((i / (n - 1)) * (SKY.length - 1))]!
            const x = 10 + s.t * 80
            const y = s.moon ? 34 : 78 - Math.sin(Math.PI * s.t) * 46
            return (
              <article className="card" key={e.id || i}>
                <div aria-hidden="true" className="cardsky" style={{ background: `linear-gradient(180deg,${s.top},${s.bottom})` }}>
                  <span
                    className="sun"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      background: s.sun,
                      ...(s.moon ? { boxShadow: 'inset -7px -3px 0 #b9b39a' } : {}),
                    }}
                  />
                  <span className="hill" style={{ background: s.night ? '#0f1c2e' : '#cfe3c8' }} />
                </div>
                <time>{e.zeit}</time>
                <h3>{e.titel}</h3>
                {e.text && (
                  <p>
                    <Marked text={e.text} />
                  </p>
                )}
              </article>
            )
          })}
        </DayGallery>
      )}
      {notizen && notizen.length > 0 && (
        <div className="wrap">
          <div className="notes">
            {notizen.map((nz, i) => (
              <div className={`tile rv${nz.stil === 'weiss' ? '' : ' navy'}`} key={nz.id || i}>
                <h3>{nz.titel}</h3>
                <p>
                  <Marked text={nz.text} />
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </Section>
  )
}
