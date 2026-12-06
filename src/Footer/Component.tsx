import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import { LogoMark } from '@/components/Lagerbuch/Logo'
import { Marked } from '@/components/Lagerbuch/Marked'
import { linkProps } from '@/components/Lagerbuch/links'

export async function Footer() {
  const footer = await getCachedGlobal('footer', 0)()

  return (
    <footer className="band">
      <div className="wrap">
        <div className="cols">
          <div>
            <Link className="logo" href="/">
              <LogoMark withFlag={false} />
              <span>Zeltlager Syke</span>
            </Link>
            {footer?.beschreibung && (
              <p style={{ marginTop: 12 }}>
                <Marked text={footer.beschreibung} />
              </p>
            )}
          </div>
          {footer?.spalten?.map((s, i) => (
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
        <div className="fbottom">
          <span>{footer?.copyright}</span>
          {footer?.handschrift && <span className="hand">{footer.handschrift}</span>}
        </div>
      </div>
    </footer>
  )
}
