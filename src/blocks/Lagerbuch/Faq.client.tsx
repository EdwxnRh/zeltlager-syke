'use client'
import Link from 'next/link'
import React, { useState } from 'react'

import { passt, woerter } from '@/components/Lagerbuch/suche'

type Frage = { frage: string; thema: string; text: string; antwort: React.ReactNode }

export const FaqSuche: React.FC<{ fragen: Frage[]; seiten: { titel: string; href: string; text: string }[] }> = ({ fragen, seiten }) => {
  const [suche, setSuche] = useState('')
  const w = woerter(suche)
  const treffer = fragen.filter((f) => passt(f.text, w))
  const seitentreffer = w.length ? seiten.filter((s) => passt(s.text, w)) : []
  const themen = [...new Set(fragen.map((f) => f.thema))]

  let meldung = ''
  if (w.length) {
    if (treffer.length) meldung = treffer.length === 1 ? '1 Antwort' : `${treffer.length} Antworten`
    else if (!seitentreffer.length) meldung = 'Dazu haben wir noch keine Antwort. Schreiben Sie uns gern.'
  }

  return (
    <>
      <input
        aria-label="Fragen und Seiten durchsuchen"
        autoComplete="off"
        id="suche"
        onChange={(e) => setSuche(e.target.value)}
        placeholder="Suchen, zum Beispiel Handy"
        type="search"
        value={suche}
      />
      <p id="treffer" role="status">
        {meldung}
      </p>
      <div className="seitentreffer">
        {seitentreffer.map((s) => (
          <Link href={s.href} key={s.href}>
            {s.titel}
          </Link>
        ))}
      </div>
      <div id="fragen">
        {themen.map((thema) => {
          const gruppe = treffer.filter((f) => f.thema === thema)
          if (!gruppe.length) return null
          return (
            <section className="gruppe" key={thema}>
              <h2>{thema}</h2>
              {gruppe.map((f) => (
                <details key={f.frage}>
                  <summary>{f.frage}</summary>
                  <div className="a">{f.antwort}</div>
                </details>
              ))}
            </section>
          )
        })}
      </div>
    </>
  )
}
