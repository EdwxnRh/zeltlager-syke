'use client'
import React, { useEffect, useState } from 'react'

import { Marked } from '@/components/Lagerbuch/Marked'

type T = { datum: string | null; uhrzeit: string; ohneDatum: string; titel: string; text: string }

const tz = { timeZone: 'Europe/Berlin' } as const
const mon = new Intl.DateTimeFormat('de-DE', { month: 'long', ...tz })
const day = new Intl.DateTimeFormat('de-DE', { day: 'numeric', ...tz })
const wd = new Intl.DateTimeFormat('de-DE', { weekday: 'long', ...tz })
const ymd = (d: Date) => new Intl.DateTimeFormat('en-CA', tz).format(d)

/** Erzeugt eine Kalenderdatei (.ics) mit ganztägigen Terminen. */
const icsEscape = (t: string) => t.replace(/==/g, '').replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n')
const toIcs = (items: T[]) => {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z')
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Zeltlager Syke//Termine//DE', 'CALSCALE:GREGORIAN']
  items.forEach((t, i) => {
    if (!t.datum) return
    const d = ymd(new Date(t.datum)).replace(/-/g, '')
    const next = new Date(t.datum)
    next.setUTCDate(next.getUTCDate() + 1)
    lines.push(
      'BEGIN:VEVENT',
      `UID:zeltlager-${d}-${i}@zeltlager-syke.de`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${d}`,
      `DTEND;VALUE=DATE:${ymd(next).replace(/-/g, '')}`,
      `SUMMARY:${icsEscape(`Zeltlager Syke: ${t.titel}`)}`,
      `DESCRIPTION:${icsEscape([t.uhrzeit, t.text].filter(Boolean).join(' – '))}`,
      'END:VEVENT',
    )
  })
  lines.push('END:VCALENDAR')
  return lines.join('\r\n')
}

const download = (items: T[], name: string) => {
  const blob = new Blob([toIcs(items)], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9äöüß]+/g, '-').replace(/^-|-$/g, '')

export const TermineList: React.FC<{ termine: T[] }> = ({ termine }) => {
  const [today, setToday] = useState<string | null>(null)
  useEffect(() => setToday(ymd(new Date())), [])
  if (termine.length === 0) return null

  // nächster anstehender Termin wird hervorgehoben
  const nextIdx = today ? termine.findIndex((t) => t.datum && ymd(new Date(t.datum)) >= today) : -1

  const dated = termine.filter((t) => t.datum)

  return (
    <>
    <ol className="dates rv">
      {termine.map((t, i) => {
        const d = t.datum ? new Date(t.datum) : null
        const past = !!(d && today && ymd(d) < today)
        return (
          <li className={`${past ? 'past' : ''}${i === nextIdx ? ' next' : ''}`} key={i}>
            <div className={`leaf${d ? '' : ' open'}`}>
              {d ? (
                <>
                  <b>{day.format(d)}.</b>
                  <span>{mon.format(d)}</span>
                </>
              ) : (
                <>
                  <b className="q">{t.ohneDatum || 'folgt'}</b>
                </>
              )}
            </div>
            <div className="dtxt">
              {i === nextIdx && <span className="nexttag">als Nächstes</span>}
              {past && <span className="pasttag">vorbei</span>}
              <h3>{t.titel}</h3>
              <p className="when">
                {d ? wd.format(d) : ''}
                {d && t.uhrzeit ? ', ' : ''}
                <Marked text={t.uhrzeit} />
              </p>
              {t.text && (
                <p>
                  <Marked text={t.text} />
                </p>
              )}
              {d && !past && (
                <button className="icsbtn" onClick={() => download([t], `zeltlager-${slug(t.titel)}.ics`)} type="button">
                  Zum Kalender hinzufügen<span className="sr-only">: {t.titel}</span>
                </button>
              )}
            </div>
          </li>
        )
      })}
    </ol>
    {dated.length > 1 && (
      <div className="ctas allcal">
        <button className="btn line" onClick={() => download(dated, 'zeltlager-syke-termine.ics')} type="button">
          <svg aria-hidden="true" className="ico">
            <use href="#i-cal" />
          </svg>
          Alle Termine in den Kalender
        </button>
      </div>
    )}
    </>
  )
}
