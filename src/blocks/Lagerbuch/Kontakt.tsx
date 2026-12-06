import React from 'react'

import type { LbKontaktBlock } from '@/payload-types'
import { Media } from '@/components/Media'
import { Marked } from '@/components/Lagerbuch/Marked'
import { getCachedGlobal } from '@/utilities/getGlobals'

const Silhouette: React.FC<{ fill: string }> = ({ fill }) => (
  <svg aria-hidden="true" viewBox="0 0 76 80">
    <circle cx="38" cy="32" fill={fill} r="14" />
    <path d="M12 80c2-18 14-26 26-26s24 8 26 26Z" fill={fill} />
  </svg>
)

/** Macht E-Mail-Adressen und Telefonnummern in einer Zeile anklickbar. */
const Line: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/([\w.+-]+@[\w-]+\.[\w.-]+|(?:\+49|0)[\d\s/-]{6,}\d)/g)
  return (
    <>
      {parts.map((p, i) => {
        if (/^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(p)) return <a href={`mailto:${p}`} key={i}>{p}</a>
        if (/^(?:\+49|0)[\d\s/-]{6,}\d$/.test(p))
          return (
            <a href={`tel:${p.replace(/[^\d+]/g, '')}`} key={i} style={{ whiteSpace: 'nowrap' }}>
              {p}
            </a>
          )
        return <Marked key={i} text={p} />
      })}
    </>
  )
}

const monthFmt = new Intl.DateTimeFormat('de-DE', { month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' })
const dayFmt = new Intl.DateTimeFormat('de-DE', { day: 'numeric', timeZone: 'Europe/Berlin' })

export const LbKontakt: React.FC<LbKontaktBlock> = async ({ anker, titel, text, karten, kalender }) => {
  const lager = await getCachedGlobal('lager', 0)()
  const beginn = lager?.beginn ? new Date(lager.beginn) : null

  return (
    <section className="band mist" id={anker || undefined}>
      <svg aria-hidden="true" className="wavetop" preserveAspectRatio="none" viewBox="0 0 1440 28">
        <path d="M0 0h1440v12c-140 10-260 0-400 6S760 26 620 14 300 2 0 14Z" fill="#fff" />
      </svg>
      <div className="wrap">
        <h2>{titel}</h2>
        {text && (
          <p style={{ color: 'var(--muted)' }}>
            <Marked text={text} />
          </p>
        )}
        <div className="contact">
          {karten?.map((k, i) => (
            <div className="ccard" key={k.id || i}>
              <div className="avatar" style={i % 2 ? { background: '#cfe1d7' } : undefined}>
                {k.foto && typeof k.foto === 'object' ? (
                  <Media fill imgClassName="avatar-img" resource={k.foto} size="80px" />
                ) : (
                  <Silhouette fill={i % 2 ? '#fff' : '#f3f5f2'} />
                )}
              </div>
              <div>
                {k.rolle && <small>{k.rolle}</small>}
                <h3>{k.name}</h3>
                {k.details && (
                  <p>
                    {k.details.split('\n').map((line, li) => (
                      <React.Fragment key={li}>
                        {li > 0 && <br />}
                        <Line text={line} />
                      </React.Fragment>
                    ))}
                  </p>
                )}
              </div>
            </div>
          ))}
          {kalender?.anzeigen && beginn && (
            <div className="cal">
              <div className="leaf">
                <span>{monthFmt.format(beginn)}</span>
                <b>{dayFmt.format(beginn)}.</b>
              </div>
              {kalender.titel && <p className="hand">{kalender.titel}</p>}
              {kalender.text && (
                <p>
                  <Marked text={kalender.text} />
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
