import React from 'react'

import type { LbInfoBlock } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { anmeldeHref } from '@/components/Lagerbuch/links'
import { WaveTop } from './Waves'
import { InfoTabs, type TabData } from './Info.client'

export const LbInfo: React.FC<LbInfoBlock> = async ({
  anker,
  titel,
  untertitel,
  reiter,
  blickButtonText,
  blickButtonLink,
}) => {
  const lager = await getCachedGlobal('lager', 0)()

  const tabs: TabData[] = (reiter || []).map((r, i) => ({
    id: r.id || `reiter-${i}`,
    name: r.name,
    kurzinfo: r.kurzinfo || '',
    icon: r.icon || 'tent',
    sticker: r.sticker || '',
    text: r.text,
    punkte: (r.punkte || []).map((p) => p.text),
    konto: r.kontoAnzeigen && lager?.konto?.iban ? { iban: lager.konto.iban, zweck: lager.konto.verwendungszweck || '' } : null,
    button:
      r.button === 'anmeldung'
        ? { text: r.buttonText || 'Kind anmelden', href: anmeldeHref(lager?.anmeldeLink) }
        : r.button === 'link' && r.buttonLink
          ? { text: r.buttonText || 'Mehr erfahren', href: r.buttonLink }
          : null,
  }))

  const blick = (lager?.aufEinenBlick || []).map((b) => ({
    icon: b.icon || 'cal',
    bezeichnung: b.bezeichnung,
    wert: b.wert,
  }))

  return (
    <section className="band mist" id={anker || undefined}>
      <WaveTop variant={1} />
      <div className="wrap">
        <h2>{titel}</h2>
        {untertitel && <p style={{ color: 'var(--muted)' }}>{untertitel}</p>}
        <InfoTabs
          blick={blick}
          blickButton={blickButtonText ? { text: blickButtonText, href: blickButtonLink || '#fragen' } : null}
          label={titel}
          tabs={tabs}
        />
      </div>
    </section>
  )
}
