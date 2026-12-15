import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import { Marked } from '@/components/Lagerbuch/Marked'
import { anmeldeHref, linkProps } from '@/components/Lagerbuch/links'
import { MobileMenu } from './MobileMenu'

export async function Header() {
  const [header, lager] = await Promise.all([
    getCachedGlobal('header', 0)(),
    getCachedGlobal('lager', 0)(),
  ])
  const anmelden = { label: header?.anmeldeText || 'Kind anmelden', ...linkProps(anmeldeHref(lager?.anmeldeLink)) }
  const nav = (header?.navItems || []).map((l) => ({ label: l.label, ...linkProps(l.url) }))
  const sections = (header?.kopfLinks || []).map((l) => ({ label: l.label, ...linkProps(l.url) }))
  const extra = header?.kontaktText ? [{ label: header.kontaktText, ...linkProps(header.kontaktLink) }] : []
  const title = header?.untertitel?.trim() || `Zeltlager ${lager?.jahr || ''}`.trim()

  return (
    <>
      <a className="skip" href="#inhalt">
        Zum Inhalt springen
      </a>
      {lager?.hinweisleiste && (
        <div className="note">
          <Marked text={lager.hinweisleiste} />
        </div>
      )}
      <header className="gnav">
        <div className="wrap">
          <Link aria-label="Zeltlager Syke, zur Startseite" className="brand" href="/">
            Zeltlager Syke
          </Link>
          {nav.length > 0 && (
            <nav aria-label="Hauptnavigation">
              <ul>
                {nav.map((l, i) => (
                  <li key={i}>
                    <a href={l.href} rel={l.rel} target={l.target}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <MobileMenu extra={extra} links={nav} />
        </div>
      </header>
      <div className="snav">
        <div className="wrap">
          <b>
            <a href="/#top">{title}</a>
          </b>
          <nav aria-label={`Abschnitte ${title}`}>
            {sections.map((l, i) => (
              <a href={l.href} key={i} rel={l.rel} target={l.target}>
                {l.label}
              </a>
            ))}
            <a className="btn" href={anmelden.href} rel={anmelden.rel} target={anmelden.target}>
              {anmelden.label}
            </a>
          </nav>
        </div>
      </div>
    </>
  )
}
