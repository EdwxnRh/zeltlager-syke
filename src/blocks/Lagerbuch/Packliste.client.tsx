'use client'
import React, { useEffect, useMemo, useState } from 'react'

type Props = {
  categories: { name: string; items: string[] }[]
  documents: { titel: string; href: string }[]
  storageKey: string
}

const Tick = () => (
  <svg viewBox="0 0 18 18">
    <path d="M3 9.5l4 4L15.5 3" />
  </svg>
)

/** Abhakbare Packliste. Der Stand wird nur im Browser (localStorage) gespeichert. */
export const PackChecklist: React.FC<Props> = ({ categories, documents, storageKey }) => {
  const keys = useMemo(
    () => categories.flatMap((c) => c.items.map((it) => `${c.name}::${it}`)),
    [categories],
  )
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  useEffect(() => {
    try {
      setChecked(JSON.parse(localStorage.getItem(storageKey) || '{}') || {})
    } catch {
      /* ignore */
    }
  }, [storageKey])

  const update = (next: Record<string, boolean>) => {
    setChecked(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      /* ignore */
    }
  }

  const total = keys.length
  const done = keys.filter((k) => checked[k]).length
  const ratio = total ? done / total : 0
  const message =
    total && done === total
      ? 'Alles eingepackt. Das Abenteuer kann kommen!'
      : done >= total / 2 && done > 0
        ? 'Mehr als die Hälfte geschafft!'
        : ''

  return (
    <>
      <div aria-hidden="true" className="trail">
        <svg className="path" preserveAspectRatio="none" viewBox="0 0 560 56">
          <path
            d="M10 38C120 10 220 50 330 26S480 30 540 22"
            fill="none"
            stroke="rgba(255,255,255,.25)"
            strokeDasharray="2 12"
            strokeLinecap="round"
            strokeWidth="4"
          />
        </svg>
        <svg className="walker" style={{ left: `calc(${(ratio * 92).toFixed(1)}% + 10px)` }} viewBox="0 0 40 40">
          <path d="M20 2c10 0 16 6 16 16s-6 20-16 20S4 28 4 18 10 2 20 2Z" fill="#e0644b" />
          <rect fill="#fff" height="15" rx="4" width="14" x="13" y="13" />
          <path d="M16 13v-3a4 4 0 0 1 8 0v3" fill="none" stroke="#fff" strokeWidth="2.4" />
          <rect fill="#e0644b" height="4" rx="1.5" width="8" x="16" y="18" />
        </svg>
        <svg className="goal" viewBox="0 0 46 46">
          <path d="M23 6 42 40H4Z" fill="#fff" />
          <path d="M23 20l6 20H17Z" fill="#1f4d3a" />
          <path d="M23 6V0l7 2.5L23 5" fill="#f0b33a" />
        </svg>
      </div>
      <p style={{ margin: '-14px 0 26px' }}>
        <span className="count">
          {done} von {total} eingepackt
        </span>
      </p>
      <div className="cats">
        {categories.map((c, ci) => (
          <div className="cat" key={ci}>
            <h3>{c.name}</h3>
            {c.items.map((it, ii) => {
              const key = `${c.name}::${it}`
              const id = `pack-${ci}-${ii}`
              return (
                <label htmlFor={id} key={ii}>
                  <input
                    checked={!!checked[key]}
                    id={id}
                    onChange={(e) => update({ ...checked, [key]: e.target.checked })}
                    type="checkbox"
                  />
                  <span className="box">
                    <Tick />
                  </span>
                  <span className="it">{it}</span>
                </label>
              )
            })}
          </div>
        ))}
      </div>
      <div className="packfoot">
        <button className="reset" onClick={() => update({})} type="button">
          Liste zurücksetzen
        </button>
        {documents.map((d, i) => (
          <a className="reset doc" href={d.href} key={i} rel="noopener noreferrer" target="_blank">
            ↓ {d.titel}
          </a>
        ))}
        <div aria-live="polite" className="done">
          {message}
        </div>
      </div>
    </>
  )
}
