import React from 'react'

import type { LbKontaktBlock } from '@/payload-types'
import { Marked } from '@/components/Lagerbuch/Marked'
import { Head, Section, type Tone } from '@/components/Lagerbuch/Section'
import { getCachedGlobal } from '@/utilities/getGlobals'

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
const EMAIL = /^[\w.+-]+@[\w-]+\.[\w.-]+$/
const PHONE = /^(?:\+49|0)[\d\s/-]{6,}\d$/

/** Erste Zeile mit E-Mail oder Telefonnummer wird groß gezeigt, der Rest klein darunter. */
const split = (details?: string | null) => {
  const lines = (details || '').split('\n').map((l) => l.trim()).filter(Boolean)
  const idx = lines.findIndex((l) => EMAIL.test(l) || PHONE.test(l))
  return { main: idx >= 0 ? lines[idx]! : null, rest: lines.filter((_, i) => i !== idx) }
}

export const LbKontakt: React.FC<LbKontaktBlock & Tone> = async ({ alt, anker, titel, text, karten, kalender }) => {
  const lager = await getCachedGlobal('lager', 0)()
  const beginn = lager?.beginn ? new Date(lager.beginn) : null
  return (
    <Section alt={alt} id={anker}>
      <div className="wrap">
        <Head lead={text} title={titel} />
        <div className="contact">
          {karten?.map((k, i) => {
            const sos = /notf[aä]ll/i.test(k.rolle || '')
            const { main, rest } = split(k.details)
            const href = main ? (EMAIL.test(main) ? `mailto:${main}` : `tel:${main.replace(/[^\d+]/g, '')}`) : null
            return (
              <div className={`tile rv${sos ? ' sos' : ''}`} key={k.id || i}>
                {k.rolle && <span className="lbl">{k.rolle}</span>}
                {main && href ? (
                  <a className="val" href={href}>
                    {main}
                  </a>
                ) : (
                  <span className="val">{k.name}</span>
                )}
                {main && k.name && <p className="who">{k.name}</p>}
                {rest.length > 0 && (
                  <p className="foot">
                    {rest.map((line, li) => (
                      <React.Fragment key={li}>
                        {li > 0 && <br />}
                        <Line text={line} />
                      </React.Fragment>
                    ))}
                  </p>
                )}
              </div>
            )
          })}
          {kalender?.anzeigen && beginn && (
            <div className="tile cal rv">
              <span className="lbl">{monthFmt.format(beginn)}</span>
              <span className="num">{dayFmt.format(beginn)}.</span>
              {kalender.titel && <h3>{kalender.titel}</h3>}
              {kalender.text && (
                <p>
                  <Marked text={kalender.text} />
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}
