import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import { Marked } from '@/components/Lagerbuch/Marked'
import { linkProps } from '@/components/Lagerbuch/links'

export async function Footer() {
  const footer = await getCachedGlobal('footer', 0)()

  return (
    <footer className="sitefoot">
      <div className="wrap">
        {footer?.beschreibung && (
          <div className="fine">
            {footer.beschreibung.split('\n').filter(Boolean).map((p, i) => (
              <p key={i}>
                <Marked text={p} />
              </p>
            ))}
          </div>
        )}
        {footer?.spalten && footer.spalten.length > 0 && (
          <div className="cols">
            {footer.spalten.map((s, i) => (
              <div key={s.id || i}>
                <h4>{s.titel}</h4>
                <ul>
                  {s.links?.map((l, j) => (
                    <li key={l.id || j}>{l.url ? <a {...linkProps(l.url)}>{l.label}</a> : l.label}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        <div className="fbottom">
          <p>
            {footer?.copyright}
            {footer?.handschrift && <> · {footer.handschrift}</>}
          </p>
          <Link aria-label="Zeltlager Syke, zur Startseite" href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Zeltlager Syke" className="fbanner" height={40} src="/zeltlager-banner.svg" width={132} />
          </Link>
        </div>
      </div>
    </footer>
  )
}
