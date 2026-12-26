'use client'
import React, { useState } from 'react'

import { Marked } from '@/components/Lagerbuch/Marked'
import { useGespeichert } from '@/components/Lagerbuch/useGespeichert'

type Ding = { name: string; hinweis?: string | null }

/** Packliste zum Abhaken. Haken und eigene Dinge bleiben im Browser der Familie. */
export const Packliste: React.FC<{ kategorien: { name: string; dinge: Ding[] }[]; symbol: React.ReactNode }> = ({ kategorien, symbol }) => {
  const [haken, setHaken] = useGespeichert<Record<string, boolean>>('haken', {})
  const [eigene, setEigene] = useGespeichert<string[]>('eigene', [])
  const [neu, setNeu] = useState('')

  const alle = [...kategorien.flatMap((k) => k.dinge.map((d) => d.name)), ...eigene]
  const drin = alle.filter((n) => haken[n]).length

  const zeile = ({ name, hinweis }: Ding) => (
    <label key={name}>
      <input checked={!!haken[name]} onChange={(e) => setHaken({ ...haken, [name]: e.target.checked })} type="checkbox" />
      <span>
        {name}
        {hinweis && (
          <small>
            <Marked text={hinweis} />
          </small>
        )}
      </span>
    </label>
  )

  return (
    <>
      <div className="sack">
        {symbol}
        <div>
          <b role="status">{drin === alle.length ? 'Alles drin!' : `${drin} von ${alle.length} drin`}</b>
          <div className="balken">
            <i style={{ width: `${(100 * drin) / (alle.length || 1)}%` }} />
          </div>
        </div>
      </div>
      <div className="listen">
        {kategorien.map((k) => (
          <div className="liste" key={k.name}>
            <h2>{k.name}</h2>
            {k.dinge.map(zeile)}
          </div>
        ))}
        <div className="liste">
          <h2>Eigenes ergänzen</h2>
          {eigene.map((name) => zeile({ name }))}
          <form
            className="eigen"
            onSubmit={(e) => {
              e.preventDefault()
              const name = neu.trim()
              if (name && !alle.includes(name)) setEigene([...eigene, name])
              setNeu('')
            }}
          >
            <input
              aria-label="Eigenes Packstück"
              autoComplete="off"
              maxLength={60}
              onChange={(e) => setNeu(e.target.value)}
              placeholder="Zum Beispiel Buch"
              value={neu}
            />
            <button type="submit">Dazu</button>
          </form>
        </div>
      </div>
      <button className="knopf rahmen" onClick={() => setHaken({})} type="button">
        Alle Haken entfernen
      </button>
      <p className="klein">Ihre Haken bleiben auf diesem Gerät gespeichert.</p>
    </>
  )
}
