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
