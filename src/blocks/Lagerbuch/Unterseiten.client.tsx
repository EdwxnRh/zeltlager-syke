'use client'
import React, { useEffect, useRef, useState } from 'react'

import { aktuellerPunkt, lagerLaeuft } from '@/components/Lagerbuch/zeit'
import { useGespeichert } from '@/components/Lagerbuch/useGespeichert'

export const Kopieren: React.FC<{ text: string; className?: string; children: React.ReactNode }> = ({ text, className = '', children }) => {
  const [stand, setStand] = useState('')
  useEffect(() => {
    if (!stand) return
    const t = setTimeout(() => setStand(''), 1800)
    return () => clearTimeout(t)
  }, [stand])
  return (
    <button
      className={`knopf ${className}`}
      onClick={() =>
        navigator.clipboard.writeText(text).then(
          () => setStand('Kopiert'),
          () => setStand('Bitte von Hand kopieren'),
        )
      }
      type="button"
    >
      <span aria-live="polite">{stand || children}</span>
    </button>
  )
}

/** Leiste über dem Tagesablauf: Die Sonne wandert beim Scrollen mit und wird abends zum Mond. */
export const Uhr: React.FC<{ halte: { zeit: string; was: string }[] }> = ({ halte }) => {
  const leiste = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)
  const [p, setP] = useState(0)

  useEffect(() => {
    let rahmen = 0
    const messen = () => {
      rahmen = 0
      const abschnitte = Array.from(leiste.current?.parentElement?.querySelectorAll('.halt') || [])
      if (!abschnitte.length) return
      const y = innerHeight * 0.45
      const oben = abschnitte[0].getBoundingClientRect().top
      const unten = abschnitte[abschnitte.length - 1].getBoundingClientRect().bottom
      setI(Math.max(0, abschnitte.findLastIndex((a) => a.getBoundingClientRect().top < y)))
      setP(Math.max(0, Math.min(1, (y - oben) / (unten - oben))))
    }
    const beimScrollen = () => {
      rahmen ||= requestAnimationFrame(messen)
    }
    messen()
    addEventListener('scroll', beimScrollen, { passive: true })
    return () => {
      removeEventListener('scroll', beimScrollen)
      cancelAnimationFrame(rahmen)
    }
  }, [])

  return (
    <div aria-hidden="true" className={i >= halte.length * 0.75 ? 'uhr rand nachts' : 'uhr rand'} ref={leiste}>
      <div>
        <b>{halte[i]?.zeit}</b>
        <span>{halte[i]?.was}</span>
      </div>
      <div className="bahn">
        <i style={{ left: `${p * 100}%` }} />
      </div>
    </div>
  )
}

export const Rechner: React.FC<{ preise: [number, number, number] }> = ({ preise }) => {
  const [kinder, setKinder] = useState(1)
  const teile = Array.from({ length: kinder }, (_, i) => preise[Math.min(i, 2)])
  return (
    <div className="rechner">
      <div className="zaehler">
        <button aria-label="Ein Kind weniger" disabled={kinder === 1} onClick={() => setKinder(kinder - 1)} type="button">
          −
        </button>
        <output>{kinder === 1 ? '1 Kind' : `${kinder} Kinder`}</output>
        <button aria-label="Ein Kind mehr" disabled={kinder === 6} onClick={() => setKinder(kinder + 1)} type="button">
          +
        </button>
      </div>
      <b aria-live="polite" className="summe">
        {teile.reduce((a, b) => a + b, 0)} €
      </b>
      <span>{kinder === 1 ? 'für das ganze Lager' : teile.map((t) => `${t} €`).join(' + ')}</span>
    </div>
  )
}

export const Live: React.FC<{
  beginn: string
  ende: string
  eintraege: { ab: string; zeit: string; text: string }[]
  hinweis: React.ReactNode
}> = ({ beginn, ende, eintraege, hinweis }) => {
  // Erst im Browser bekannt, denn die Seite wird im Voraus erzeugt
  const [jetzt, setJetzt] = useState<Date | null>(null)
  useEffect(() => {
    setJetzt(new Date())
    const t = setInterval(() => setJetzt(new Date()), 6e4)
    return () => clearInterval(t)
  }, [])
  const i = jetzt ? aktuellerPunkt(eintraege.map((e) => e.ab), jetzt) : -1
  return (
    <div className="zwei">
      <div>
        <div className="jetztband">
          <span>{jetzt && lagerLaeuft(beginn, ende, jetzt) ? 'Gerade im Lager' : 'An einem Lagertag wäre jetzt'}</span>
          <b>{eintraege[i]?.text || '…'}</b>
        </div>
        {hinweis}
      </div>
      <ol className="zeitstrahl">
        {eintraege.map((e, k) => (
          <li className={k === i ? 'jetzt' : undefined} key={k}>
            <b>{e.zeit}</b>
            <span>{e.text}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export const Postkarte: React.FC<{
  saetze: string[]
  marke: React.ReactNode
  hinweis: React.ReactNode
  children: React.ReactNode
}> = ({ saetze, marke, hinweis, children }) => {
  const [karte, setKarte] = useGespeichert('karte', { n: '', t: saetze[0] || '' })
  return (
    <div className="zwei">
      <div>
        {children}
        <div className="saetze">
          {saetze.map((s) => (
            <button
              key={s}
              onClick={() => !karte.t.includes(s) && setKarte({ ...karte, t: `${karte.t.trim()}\n${s}`.trim() })}
              type="button"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className="post">
          <div className="oben">
            <label>
              Für
              <input
                autoComplete="off"
                onChange={(e) => setKarte({ ...karte, n: e.target.value })}
                placeholder="Name Ihres Kindes"
                value={karte.n}
              />
            </label>
            <span className="marke2">{marke}</span>
          </div>
          <label htmlFor="karte-text">Ihr Text</label>
          <textarea id="karte-text" onChange={(e) => setKarte({ ...karte, t: e.target.value })} rows={6} value={karte.t} />
        </div>
        <Kopieren className="weiss" text={`Liebe/r ${karte.n.trim() || '…'},\n${karte.t.trim()}`}>
          Text kopieren
        </Kopieren>
        {hinweis}
      </div>
    </div>
  )
}
