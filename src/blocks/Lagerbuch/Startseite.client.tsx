'use client'
import React, { useEffect, useRef, useState } from 'react'

import { tageBis } from '@/components/Lagerbuch/zeit'

/** Waagerechte Reihe zum Wischen, dazu Pfeile und Pfeiltasten. */
export const Wischreihe: React.FC<{ name: string; children: React.ReactNode }> = ({ name, children }) => {
  const reihe = useRef<HTMLDivElement>(null)
  const geh = (r: number) => {
    const w = reihe.current
    if (!w || w.children.length < 2) return
    const [a, b] = Array.from(w.children) as HTMLElement[]
    const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches
    w.scrollBy({ left: r * (b.offsetLeft - a.offsetLeft), behavior: ruhig ? 'auto' : 'smooth' })
  }
  return (
    <>
      <div
        aria-label={name}
        className="wisch"
        onKeyDown={(e) => {
          const r = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
          if (!r) return
          e.preventDefault()
          geh(r)
        }}
        ref={reihe}
        role="region"
        tabIndex={0}
      >
        {children}
      </div>
      <div className="pf">
        <button aria-label="Zurück" onClick={() => geh(-1)} type="button">
          ←
        </button>
        <button aria-label="Weiter" onClick={() => geh(1)} type="button">
          →
        </button>
      </div>
    </>
  )
}

/** Tage bis zur Abfahrt. Ohne JavaScript und nach der Abfahrt steht dort das Datum. */
export const NochTage: React.FC<{ beginn: string; datum: string }> = ({ beginn, datum }) => {
  const [tage, setTage] = useState(0)
  useEffect(() => setTage(tageBis(beginn)), [beginn])
  return (
    <li>
      <small>{tage > 0 ? 'Bis zur Abfahrt' : 'Abfahrt'}</small>
      <b>{tage > 0 ? `noch ${tage} ${tage === 1 ? 'Tag' : 'Tage'}` : datum}</b>
    </li>
  )
}

type Ort = { name: string; x: number; y: number; text: string; bild: React.ReactNode }

export const Plan: React.FC<{ plan: React.ReactNode; orte: Ort[] }> = ({ plan, orte }) => {
  const [offen, setOffen] = useState(0)
  const ort = orte[offen]
  return (
    <>
      <div className="plan">
        {plan}
        {orte.map((o, i) => (
          <button
            aria-label={o.name}
            aria-pressed={i === offen}
            key={i}
            onClick={() => setOffen(i)}
            style={{ left: `${o.x}%`, top: `${o.y}%` }}
            type="button"
          >
            <svg aria-hidden="true">
              <use href="#nadel" />
            </svg>
          </button>
        ))}
      </div>
      {ort && (
        <div aria-live="polite" className="ort">
          {ort.bild}
          <div>
            <h3>{ort.name}</h3>
            <p>{ort.text}</p>
          </div>
        </div>
      )}
      <div className="orte">
        {orte.map((o, i) => (
          <button aria-pressed={i === offen} key={i} onClick={() => setOffen(i)} type="button">
            {o.name}
          </button>
        ))}
      </div>
    </>
  )
}
