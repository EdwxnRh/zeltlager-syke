import React from 'react'

import type { LbFaqBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { Icon } from '@/components/Lagerbuch/Icons'

export const LbFaq: React.FC<LbFaqBlock> = ({ anker, titel, handschrift, fragen }) => (
  <section className="band" id={anker || undefined}>
    <div className="wrap">
      <div className="faqhead">
        <h2 style={{ margin: 0 }}>{titel}</h2>
        {handschrift && (
          <p className="hand">
            {handschrift} <Icon className="" name="arrow" style={{ transform: 'rotate(70deg)' }} />
          </p>
        )}
      </div>
      {fragen && fragen.length > 0 && (
        <div className="faq">
          {fragen.map((f, i) => (
            <details key={f.id || i} open={i === 0}>
              <summary>
                {f.frage}
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <RichText className="answer" data={f.antwort} enableGutter={false} enableProse={false} />
            </details>
          ))}
        </div>
      )}
    </div>
  </section>
)
