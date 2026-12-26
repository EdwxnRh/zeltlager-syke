import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import { linkProps } from '@/components/Lagerbuch/links'
import { Absatz, AnmeldeKnopf, Bild, getLager, mitEckdaten } from '@/components/Lagerbuch/Teile'

export async function Footer() {
  const [footer, lager] = await Promise.all([getCachedGlobal('footer', 1)().then(mitEckdaten), getLager()])

  return (
    <>
      <div aria-hidden="true" className="baum" />
      <footer className="teil dunkel fuss">
        {!!footer.bilder?.length && (
          <div aria-hidden="true" className="streifen">
            {footer.bilder.map((b, i) => (
              <Bild bild={b} deko key={i} sizes="250px" />
            ))}
          </div>
        )}
        <div className="rand fussraum">
          <div className="stapel">
            {footer.titel && <h2>{footer.titel}</h2>}
            <Absatz text={footer.beschreibung} />
            <AnmeldeKnopf className="weiss" />
          </div>
          <div>
            <a href={`mailto:${lager.email}`}>{lager.email}</a>
            <Absatz text={footer.anschrift} />
          </div>
          <nav aria-label="Alle Seiten">
            {footer.links?.map((l) => (
              <Link key={l.id} {...linkProps(l.url)}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </>
  )
}
