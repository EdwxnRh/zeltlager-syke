import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'

import { anmeldeLink, linkProps } from '@/components/Lagerbuch/links'
import { Marked } from '@/components/Lagerbuch/Marked'
import { getLager, mitEckdaten } from '@/components/Lagerbuch/Teile'
import { Kopf, Lagerband } from './Kopf.client'

type Links = { label: string; url?: string | null }[] | null | undefined
const links = (l: Links) => (l || []).map(({ label, url }) => ({ label, ...linkProps(url) }))

export async function Header() {
  const [header, lager] = await Promise.all([getCachedGlobal('header', 0)().then(mitEckdaten), getLager()])
  const nav = links(header.navItems)
  const menue = (header.menue || []).map((g) => ({ titel: g.titel || '', links: links(g.links) }))

  return (
    <>
      <a className="skip" href="#inhalt">
        Zum Inhalt springen
      </a>
      {lager.hinweisleiste && (
        <div className="lagerband">
          <Marked text={lager.hinweisleiste} />
        </div>
      )}
      <Lagerband beginn={lager.beginn} ende={lager.ende} />
      <Kopf
        anmelden={anmeldeLink(lager)}
        leiste={{ label: header.leisteText || 'Fragen', ...linkProps(header.leisteLink || '/fragen') }}
        menue={menue.length ? menue : [{ titel: '', links: nav }]}
        nav={nav}
      />
    </>
  )
}
