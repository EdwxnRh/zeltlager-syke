'use client'
import React, { useEffect, useState } from 'react'


type Props = { beginn: string; ende: string; vorher: string; nachher: string; waehrend: string; danach: string }

/** Tage bis Lagerbeginn, gerechnet nach Kalendertagen in deutscher Zeit. */
const dayIndex = (d: Date) => {
  const [y, m, day] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin' }).format(d).split('-').map(Number)
  return Math.round(Date.UTC(y!, m! - 1, day!) / 86400000)
}

export const CountdownClient: React.FC<Props> = ({ beginn, ende, vorher, nachher, waehrend, danach }) => {
  const [today, setToday] = useState<number | null>(null)
  useEffect(() => setToday(dayIndex(new Date())), [])

  // Bis der Browser das heutige Datum kennt, Platz freihalten (kein Springen)
  if (today === null) return <p aria-hidden="true" className="countdown is-loading" />

  const start = dayIndex(new Date(beginn))
  const end = dayIndex(new Date(ende))
  const days = start - today

  if (today > end) {
    return danach ? (
      <p className="countdown">{danach}</p>
    ) : null
  }
  if (days <= 0) {
    return waehrend ? (
      <p className="countdown live">{waehrend}</p>
    ) : null
  }
  return (
    <p className="countdown">
      {vorher} <b className="cdnum">{days}</b> {days === 1 ? 'Tag' : 'Tage'} {nachher}
    </p>
  )
}
