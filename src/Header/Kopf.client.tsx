'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'

import type { LinkData } from '@/components/Lagerbuch/links'
import { lagerLaeuft } from '@/components/Lagerbuch/zeit'

/** Hinweis auf die Notfallnummer, solange das Lager läuft. */
export const Lagerband: React.FC<{ beginn: string; ende: string }> = ({ beginn, ende }) => {
  const [laeuft, setLaeuft] = useState(false)
  useEffect(() => setLaeuft(lagerLaeuft(beginn, ende)), [beginn, ende])
  if (!laeuft) return null
  return (
    <div className="lagerband">
      Das Lager läuft gerade. <Link href="/waehrend-des-lagers">Notfallnummer und Tagesablauf</Link>
    </div>
  )
}

const Strich: React.FC = () => (
  <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" viewBox="0 0 24 24">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)

export const Kopf: React.FC<{
  nav: LinkData[]
  menue: { titel: string; links: LinkData[] }[]
  leiste: LinkData
  anmelden: LinkData
}> = ({ nav, menue, leiste, anmelden }) => {
  const pfad = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)
  const [versteckt, setVersteckt] = useState(pfad === '/')

  // Auf der Startseite kommt die Leiste erst, wenn der große Knopf aus dem Bild ist
  useEffect(() => {
    const pruefen = () => setVersteckt(pfad === '/' && scrollY < innerHeight * 0.55)
    pruefen()
    addEventListener('scroll', pruefen, { passive: true })
    return () => removeEventListener('scroll', pruefen)
  }, [pfad])

  const link = ({ label, ...l }: LinkData) => (
    <Link aria-current={l.href === pfad ? 'page' : undefined} key={l.href + label} {...l}>
      {label}
    </Link>
  )
  const knopf = ({ label, ...l }: LinkData, className: string) => (
    <a className={`knopf ${className}`} {...l}>
      {label}
    </a>
  )
  const oeffnen = () => dialog.current?.showModal()

  return (
    <div className="kopfraum">
      <div className="kopf rand">
        <Link aria-label="Zeltlager Syke, Startseite" href="/">
          <svg aria-hidden="true">
            <use href="#wordmark" />
          </svg>
        </Link>
        <nav aria-label="Hauptmenü">
          {nav.map(link)}
          {knopf(anmelden, 'weiss')}
        </nav>
        <button aria-haspopup="dialog" aria-label="Menü öffnen" className="menue" onClick={oeffnen} type="button">
          <Strich />
        </button>
      </div>

      <div className={versteckt ? 'leiste weg' : 'leiste'}>
        <button aria-haspopup="dialog" className="knopf rahmen" onClick={oeffnen} type="button">
          Menü
        </button>
        <Link className="knopf rahmen" href={leiste.href}>
          {leiste.label}
        </Link>
        {knopf(anmelden, '')}
      </div>

      {/* Klick auf einen Link oder neben das Menü schließt es */}
      <dialog
        aria-label="Menü"
        className="blatt"
        onClick={(e) => {
          const ziel = e.target as HTMLElement
          if (ziel === e.currentTarget || ziel.closest('a')) dialog.current?.close()
        }}
        ref={dialog}
      >
        <div>
          <b>Menü</b>
          <button onClick={() => dialog.current?.close()} type="button">
            Schließen
          </button>
        </div>
        {link({ label: 'Startseite', href: '/' })}
        {menue.map((g, i) => (
          <React.Fragment key={i}>
            {g.titel && <h2>{g.titel}</h2>}
            {g.links.map(link)}
          </React.Fragment>
        ))}
      </dialog>
    </div>
  )
}
