import React from 'react'

import type { LbInfoBlock } from '@/payload-types'
import { Marked } from '@/components/Lagerbuch/Marked'
import { Head, Section, type Tone } from '@/components/Lagerbuch/Section'
import { anmeldeHref, linkProps } from '@/components/Lagerbuch/links'
import { getCachedGlobal } from '@/utilities/getGlobals'

type Reiter = NonNullable<LbInfoBlock['reiter']>[number]

/** „Bezeichnung: Wert“-Stichpunkte (z. B. Preise) werden als große Zahlen gezeigt. */
const asPrices = (punkte: string[]) => {
  const parsed = punkte.map((p) => p.match(/^(.+?):\s*(\d[\d.,]*\s*€.*)$/))
  return parsed.length > 1 && parsed.every(Boolean) ? parsed.map((m) => ({ label: m![1]!, wert: m![2]! })) : null
}
const isPriceTopic = (r: Reiter) => !!asPrices((r.punkte || []).map((p) => p.text))

/** Wie viele Abschnitte der Block zeigt (für den Wechsel von Weiß und Grau). */
export const infoBands = (b: LbInfoBlock) => 1 + ((b.reiter || []).some(isPriceTopic) ? 1 : 0)

/** Kurze Angaben wie „105 €“ oder „6.–15. August“ werden extra groß gesetzt. */
const isNumber = (t: string) => /^\d[\d.,–\-\s]*(€|[A-ZÄÖÜ][a-zäöü]+)?$/.test(t.replace(/==/g, '').trim()) && t.length <= 16

/** Verteilt die Kacheln so, dass jede Reihe voll ist (6 Spalten, die erste ist groß). */
const span = (i: number, n: number) => {
  if (i === 0) return 's4'
  if (i === 1) return 's2'
  const r = n - 2 // Kacheln in den Reihen darunter
  const k = i - 2
  if (r % 3 === 0) return 's2'
  if (r === 1) return 's6'
  if (r === 2 || r === 4) return 's3'
  return k < r - 2 ? 's2' : 's3'
}

const Button: React.FC<{ r: Reiter; anmeldeLink?: string | null }> = ({ r, anmeldeLink }) => {
  const b =
    r.button === 'anmeldung'
      ? { text: r.buttonText || 'Kind anmelden', href: anmeldeHref(anmeldeLink) }
      : r.button === 'link' && r.buttonLink
        ? { text: r.buttonText || 'Mehr erfahren', href: r.buttonLink }
        : null
  return b ? (
    <a className="btn" {...linkProps(b.href)}>
      {b.text}
    </a>
  ) : null
}

export const LbInfo: React.FC<LbInfoBlock & Tone> = async ({ alt, anker, titel, untertitel, reiter, blickButtonText, blickButtonLink }) => {
  const lager = await getCachedGlobal('lager', 0)()
  const blick = lager?.aufEinenBlick || []
  // Die Termin-Kachel (Kalender-Symbol) wird groß und dunkelblau, alle anderen klein.
  const bigIdx = Math.max(0, blick.findIndex((b) => b.icon === 'cal'))
  const ordered = blick.length ? [blick[bigIdx]!, ...blick.filter((_, i) => i !== bigIdx)] : []
  const topics = reiter || []
  const priceTopic = topics.find(isPriceTopic)
  const others = topics.filter((r) => r !== priceTopic)

  return (
    <>
      <Section alt={alt ?? true} id={anker}>
        <div className="wrap">
          <Head lead={untertitel} title={titel} />

          {ordered.length > 0 && (
            <div className="bento">
              {ordered.map((b, i) => {
                const [first = '', ...rest] = (b.wert || '').split('\n')
                const big = isNumber(first)
                return (
                  <div className={`tile ${span(i, ordered.length)}${i === 0 ? ' navy' : ''} rv`} key={b.id || i}>
                    <span className="lbl">{b.bezeichnung}</span>
                    <h3 className={big ? 'num' : undefined}>
                      <Marked text={first} />
                    </h3>
                    {rest.length > 0 && (
                      <p>
                        <Marked text={rest.join(' ')} />
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {others.length > 0 && (
            <div className="pay">
              {others.map((r, i) => {
                const punkte = (r.punkte || []).map((p) => p.text)
                return (
                  <article className="tile rv" key={r.id || i}>
                    <span className="lbl">{r.name}</span>
                    {r.kurzinfo && (
                      <h3>
                        <Marked text={r.kurzinfo} />
                      </h3>
                    )}
                    <p>
                      <Marked text={r.text} />
                    </p>
                    {punkte.length > 0 && (
                      <ul className="ticks">
                        {punkte.map((p, j) => (
                          <li key={j}>
                            <Marked text={p} />
                          </li>
                        ))}
                      </ul>
                    )}
                    <Button anmeldeLink={lager?.anmeldeLink} r={r} />
                  </article>
                )
              })}
            </div>
          )}

          {blickButtonText && (
            <div className="ctas rv">
              <a className="more" {...linkProps(blickButtonLink || '#fragen')}>
                {blickButtonText}
              </a>
            </div>
          )}
        </div>
      </Section>

      {priceTopic && (
        <Section alt={!(alt ?? true)} id="beitrag">
          <div className="wrap">
            <Head lead={priceTopic.kurzinfo} title={priceTopic.name} />
            <div className="prices rv">
              {asPrices(priceTopic.punkte!.map((p) => p.text))!.map((p) => (
                <div className="price" key={p.label}>
                  <strong>
                    <Marked text={p.wert} />
                  </strong>
                  <span>{p.label}</span>
                </div>
              ))}
            </div>
            {priceTopic.text && (
              <p className="incl rv">
                <Marked text={priceTopic.text} />
              </p>
            )}
            {((priceTopic.kontoAnzeigen && lager?.konto?.iban) || priceTopic.zusatz?.titel) && (
              <div className="pay">
                {priceTopic.kontoAnzeigen && lager?.konto?.iban && (
                  <div className="tile rv">
                    <span className="lbl">Kontoverbindung</span>
                    <p className="iban">{lager.konto.iban}</p>
                    {lager.konto.verwendungszweck && <p>Verwendungszweck: {lager.konto.verwendungszweck}</p>}
                  </div>
                )}
                {priceTopic.zusatz?.titel && (
                  <div className="tile rv">
                    {priceTopic.zusatz.label && <span className="lbl">{priceTopic.zusatz.label}</span>}
                    <h3>
                      <Marked text={priceTopic.zusatz.titel} />
                    </h3>
                    {priceTopic.zusatz.text && (
                      <p>
                        <Marked text={priceTopic.zusatz.text} />
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
            {priceTopic.button && priceTopic.button !== 'keiner' && (
              <div className="ctas">
                <Button anmeldeLink={lager?.anmeldeLink} r={priceTopic} />
              </div>
            )}
          </div>
        </Section>
      )}
    </>
  )
}
