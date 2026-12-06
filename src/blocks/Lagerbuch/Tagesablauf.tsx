import React from 'react'

import type { LbTagesablaufBlock } from '@/payload-types'
import { Icon } from '@/components/Lagerbuch/Icons'
import { Marked } from '@/components/Lagerbuch/Marked'

const FlagIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 40 40">
    <path d="M10 6v30" stroke="#fff" strokeLinecap="round" strokeWidth="3" />
    <path d="M12 8h20l-5 7 5 7H12Z" fill="#e0644b" />
  </svg>
)

export const LbTagesablauf: React.FC<LbTagesablaufBlock> = ({ anker, titel, text, eintraege, notizen }) => (
  <section className="band" id={anker || undefined}>
    <div className="wrap two">
      <div>
        <h2>{titel}</h2>
        {text && <p style={{ color: 'var(--muted)' }}>{text}</p>}
        {eintraege && eintraege.length > 0 && (
          <ol className="sched">
            {eintraege.map((e, i) => (
              <li key={e.id || i}>
                <span className="dot">
                  <Icon name={e.icon} />
                </span>
                <time>{e.zeit}</time>
                <div>
                  <b>{e.titel}</b>
                  {e.text && (
                    <span>
                      <Marked text={e.text} />
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
      {notizen && notizen.length > 0 && (
        <div className="sticky">
          {notizen.map((n, i) =>
            n.stil === 'weiss' ? (
              <div className="aside alt" key={n.id || i}>
                <span className="tape" style={{ background: 'rgba(224,100,75,.45)', transform: 'translateX(-50%) rotate(4deg)' }} />
                <p className="hand">
                  <svg aria-hidden="true" style={{ background: 'var(--pine)', borderRadius: '50%' }}>
                    <use href="#i-phone" />
                  </svg>
                  {n.titel}
                </p>
                <p>
                  <Marked text={n.text} />
                </p>
              </div>
            ) : (
              <div className="aside" key={n.id || i}>
                <span className="tape" />
                <p className="hand">
                  <FlagIcon />
                  {n.titel}
                </p>
                <p>
                  <Marked text={n.text} />
                </p>
              </div>
            ),
          )}
        </div>
      )}
    </div>
  </section>
)
