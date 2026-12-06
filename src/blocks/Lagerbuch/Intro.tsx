import React from 'react'

import type { LbIntroBlock } from '@/payload-types'
import { Marked } from '@/components/Lagerbuch/Marked'
import { linkProps } from '@/components/Lagerbuch/links'

export const LbIntro: React.FC<LbIntroBlock> = ({ anker, handschrift, einleitung, text, zahlen, buttonText, buttonLink }) => (
  <section className="band" id={anker || undefined} style={{ paddingTop: 'clamp(20px,3vw,40px)' }}>
    <div className="wrap intro">
      <span className="pebble g" style={{ width: 46, height: 56, left: -10, top: -4 }} />
      <span className="pebble s d2" style={{ width: 72, height: 62, left: '22%', bottom: -30 }} />
      <span className="pebble c d3" style={{ width: 84, height: 76, right: -24, top: '46%' }} />
      <div>
        {handschrift && <p className="hand big">{handschrift}</p>}
        <svg aria-hidden="true" className="uline" preserveAspectRatio="none" viewBox="0 0 200 18">
          <path d="M2 12C50 4 120 2 198 9" fill="none" stroke="#e0644b" strokeLinecap="round" strokeWidth="4" />
          <path d="M30 15c40-5 90-6 140-3" fill="none" opacity=".6" stroke="#e0644b" strokeLinecap="round" strokeWidth="2.5" />
        </svg>
      </div>
      <div>
        <p className="lead">
          <Marked text={einleitung} />
        </p>
        {text && (
          <p>
            <Marked text={text} />
          </p>
        )}
        {zahlen && zahlen.length > 0 && (
          <ul className="stats">
            {zahlen.map((z, i) => (
              <li key={z.id || i}>
                <b>{z.zahl}</b>
                <span>{z.text}</span>
              </li>
            ))}
          </ul>
        )}
        {buttonText && (
          <a className="btn line" {...linkProps(buttonLink)}>
            {buttonText}
          </a>
        )}
      </div>
    </div>
  </section>
)
