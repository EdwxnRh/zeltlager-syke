'use client'
import React, { useRef, useState } from 'react'

import { Icon } from '@/components/Lagerbuch/Icons'
import { Marked } from '@/components/Lagerbuch/Marked'
import { linkProps } from '@/components/Lagerbuch/links'

export type TabData = {
  id: string
  name: string
  kurzinfo: string
  icon: string
  sticker: string
  text: string
  punkte: string[]
  konto: { iban: string; zweck: string } | null
  button: { text: string; href: string } | null
}

type Props = {
  tabs: TabData[]
  label: string
  blick: { icon: string; bezeichnung: string; wert: string }[]
  blickButton: { text: string; href: string } | null
}

export const InfoTabs: React.FC<Props> = ({ tabs, label, blick, blickButton }) => {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const tab = tabs[active]
  if (!tab) return null

  const onKey = (e: React.KeyboardEvent) => {
    let n: number
    if (e.key === 'ArrowRight') n = (active + 1) % tabs.length
    else if (e.key === 'ArrowLeft') n = (active + tabs.length - 1) % tabs.length
    else return
    e.preventDefault()
    setActive(n)
    refs.current[n]?.focus()
  }

  return (
    <>
      <div aria-label={label} className="tabs" onKeyDown={onKey} role="tablist">
        {tabs.map((t, i) => (
          <button
            aria-controls="lb-panel"
            aria-selected={i === active}
            id={`t-${t.id}`}
            key={t.id}
            onClick={() => setActive(i)}
            ref={(el) => {
              refs.current[i] = el
            }}
            role="tab"
            tabIndex={i === active ? 0 : -1}
            type="button"
          >
            <span className="ti">
              <Icon name={t.icon} />
            </span>
            <span>
              {t.name}
              {t.kurzinfo && (
                <small>
                  <Marked text={t.kurzinfo} />
                </small>
              )}
            </span>
          </button>
        ))}
      </div>
      <div aria-labelledby={`t-${tab.id}`} id="lb-panel" role="tabpanel">
        <div className="panel" key={tab.id}>
          <div>
            <h3>
              {tab.name} {tab.sticker && <span className="sticker">{tab.sticker}</span>}
            </h3>
            <p>
              <Marked text={tab.text} />
            </p>
            {tab.punkte.length > 0 && (
              <ul className="ticks">
                {tab.punkte.map((p, i) => (
                  <li key={i}>
                    <i />
                    <span>
                      <Marked text={p} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {tab.konto && (
              <p className="iban">
                <b style={{ color: 'var(--pine)' }}>Kontoverbindung</b>
                <br />
                <span style={{ whiteSpace: 'nowrap' }}>IBAN {tab.konto.iban}</span>
                {tab.konto.zweck && (
                  <>
                    <br />
                    Verwendungszweck: {tab.konto.zweck}
                  </>
                )}
              </p>
            )}
            {tab.button && (
              <a className="btn" {...linkProps(tab.button.href)}>
                <Icon name="tent" />
                {tab.button.text}
              </a>
            )}
          </div>
          {blick.length > 0 && (
            <aside className="glance">
              <span className="tape" />
              <h4>Auf einen Blick</h4>
              <dl>
                {blick.map((b, i) => (
                  <React.Fragment key={i}>
                    <dt>
                      <Icon name={b.icon} />
                      {b.bezeichnung}
                    </dt>
                    <dd>
                      <Marked text={b.wert} />
                    </dd>
                  </React.Fragment>
                ))}
              </dl>
              {blickButton && (
                <a className="btn line" style={{ width: '100%' }} {...linkProps(blickButton.href)}>
                  {blickButton.text}
                </a>
              )}
            </aside>
          )}
        </div>
      </div>
    </>
  )
}
