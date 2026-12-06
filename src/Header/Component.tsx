import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import { LogoMark } from '@/components/Lagerbuch/Logo'
import { Marked } from '@/components/Lagerbuch/Marked'
import { anmeldeHref, linkProps } from '@/components/Lagerbuch/links'

export async function Header() {
  const [header, lager] = await Promise.all([
    getCachedGlobal('header', 0)(),
    getCachedGlobal('lager', 0)(),
  ])

  return (
    <>
      {lager?.hinweisleiste && (
        <div className="note">
          <Marked text={lager.hinweisleiste} />
        </div>
      )}
      {header?.kopfLinks && header.kopfLinks.length > 0 && (
        <div className="util">
          {header.kopfLinks.map((l, i) => (
            <a key={l.id || i} {...linkProps(l.url)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
      <header className="main">
        <Link className="logo" href="/">
          <LogoMark />
          <span>
            Zeltlager Syke{header?.untertitel && <small>{header.untertitel}</small>}
          </span>
        </Link>
        {header?.navItems && header.navItems.length > 0 && (
          <nav aria-label="Hauptnavigation">
            <ul>
              {header.navItems.map((l, i) => (
                <li key={l.id || i}>
                  <a {...linkProps(l.url)}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="hbtn">
          {header?.kontaktText && (
            <a className="btn line" {...linkProps(header.kontaktLink)}>
              {header.kontaktText}
            </a>
          )}
          <a className="btn" {...linkProps(anmeldeHref(lager?.anmeldeLink))}>
            {header?.anmeldeText || 'Kind anmelden'}
          </a>
        </div>
      </header>
    </>
  )
}
