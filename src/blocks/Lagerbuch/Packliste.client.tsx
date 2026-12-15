'use client'
import React, { useEffect, useMemo, useState } from 'react'

type Props = {
  categories: { name: string; items: string[] }[]
  documents: { titel: string; href: string }[]
  storageKey: string
}

/** Passendes Symbol zum Gegenstand, nach Stichwort. */
const ICONS: [RegExp, string][] = [
  [/schlafsack|kissen|decke/i, 'sleep'],
  [/matte|isomatte|luftmatratze/i, 'mat'],
  [/regen|jacke|wetterfest|pulli|pullover/i, 'jacket'],
  [/wechsel|kleidung|shirt|socken|unterw/i, 'shirt'],
  [/bade|schwimm|handtuch/i, 'swim'],
  [/schuh|stiefel|sandal/i, 'boot2'],
  [/kopf|cap|mütze|hut/i, 'cap'],
  [/sonne/i, 'sunc'],
  [/insekt|mücke|zecke/i, 'bug'],
  [/flasche|trink|becher/i, 'bottle'],
  [/name|beschrift/i, 'tag'],
  [/taschenlampe|lampe/i, 'sunc'],
  [/rucksack|tasche|beutel/i, 'bag2'],
]
const iconFor = (item: string) => ICONS.find(([re]) => re.test(item))?.[1] || 'bag2'

/** Abhakbare Packliste. Der Stand wird nur im Browser (localStorage) gespeichert. */
export const PackChecklist: React.FC<Props> = ({ categories, documents, storageKey }) => {
  const keys = useMemo(() => categories.flatMap((c) => c.items.map((it) => `${c.name}::${it}`)), [categories])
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
  const message =
    total && done === total
      ? 'Alles eingepackt. Das Abenteuer kann kommen!'
      : done >= total / 2 && done > 0
        ? 'Mehr als die Hälfte geschafft.'
        : ''

  return (
    <>
      <div className="packbar">
        <div aria-hidden="true" className="meter">
          <i style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
        </div>
        <span aria-live="polite" className="count">
          {done} von {total} eingepackt
        </span>
        <button className="linkbtn" onClick={() => update({})} type="button">
          Zurücksetzen
        </button>
      </div>
      <div className="pack">
        {categories.flatMap((c, ci) =>
          c.items.map((it, ii) => {
            const key = `${c.name}::${it}`
            const id = `pk-${ci}-${ii}`
            return (
              <label htmlFor={id} key={id} title={c.name}>
                <input checked={!!checked[key]} id={id} onChange={(e) => update({ ...checked, [key]: e.target.checked })} type="checkbox" />
                <span className="ck" />
                <svg aria-hidden="true" className="ico">
                  <use href={`#i-${iconFor(it)}`} />
                </svg>
                {it}
              </label>
            )
          }),
        )}
      </div>
      <p aria-live="polite" className="done">
        {message}
      </p>
      <div className="packfoot">
        <button
          className="linkbtn"
          onClick={() => {
            document.documentElement.classList.add('print-pack')
            const after = () => {
              document.documentElement.classList.remove('print-pack')
              window.removeEventListener('afterprint', after)
            }
            window.addEventListener('afterprint', after)
            window.print()
          }}
          type="button"
        >
          Packliste drucken
        </button>
        {documents.map((d, i) => (
          <a className="more" href={d.href} key={i} rel="noopener noreferrer" target="_blank">
            {d.titel} herunterladen
          </a>
        ))}
      </div>
    </>
  )
}
