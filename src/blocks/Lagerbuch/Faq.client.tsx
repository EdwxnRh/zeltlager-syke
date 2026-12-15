'use client'
import React, { useMemo, useState } from 'react'

type Item = { id: string; frage: string; thema: string; antwort: React.ReactNode }

export const FaqList: React.FC<{ items: Item[] }> = ({ items }) => {
  const themen = useMemo(() => [...new Set(items.map((i) => i.thema).filter(Boolean))], [items])
  const [thema, setThema] = useState<string>('')
  const shown = thema ? items.filter((i) => i.thema === thema) : items

  return (
    <>
      {themen.length > 1 && (
        <div aria-label="Fragen nach Thema filtern" className="chips" role="group">
          {['', ...themen].map((t) => (
            <button aria-pressed={thema === t} key={t || 'alle'} onClick={() => setThema(t)} type="button">
              {t || 'Alle Fragen'}
            </button>
          ))}
        </div>
      )}
      <div className="faq rv">
        {shown.map((f) => (
          <details key={f.id}>
            <summary>
              {f.frage}
              <span aria-hidden="true" className="pm" />
            </summary>
            {f.antwort}
          </details>
        ))}
      </div>
    </>
  )
}
