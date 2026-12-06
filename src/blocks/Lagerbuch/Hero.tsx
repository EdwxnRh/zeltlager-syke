import React from 'react'

import type { LbHeroBlock } from '@/payload-types'
import { Media } from '@/components/Media'
import { Icon } from '@/components/Lagerbuch/Icons'
import { Marked } from '@/components/Lagerbuch/Marked'
import { heroSceneSvg } from '@/components/Lagerbuch/heroScene'
import { linkProps } from '@/components/Lagerbuch/links'
import { getCachedGlobal } from '@/utilities/getGlobals'

export const LbHero: React.FC<LbHeroBlock> = async ({
  titel,
  handschrift,
  buttonText,
  buttonLink,
  bild,
  bildunterschrift,
  stempel,
}) => {
  const lager = await getCachedGlobal('lager', 0)()
  const stampText =
    stempel?.trim() ||
    `Zeltlager Syke • ${lager?.alter || '8 bis 14 Jahre'} • Sommer ${lager?.jahr ?? ''} •`
  const hasPhoto = bild && typeof bild === 'object'

  return (
    <section className="band hero" id="top">
      <div className="wrap">
        <div className="htop">
          <div>
            <h1>{titel}</h1>
            {handschrift && (
              <p className="hand">
                <Marked text={handschrift} /> <Icon className="" name="arrow" />
              </p>
            )}
          </div>
          {buttonText && (
            <a className="btn" {...linkProps(buttonLink)}>
              <Icon name="cal" />
              {buttonText}
            </a>
          )}
        </div>
        <div style={{ position: 'relative' }}>
          <svg aria-hidden="true" className="stamp" viewBox="0 0 140 140">
            <defs>
              <path d="M70 70m-50 0a50 50 0 1 1 100 0a50 50 0 1 1-100 0" id="circ" />
            </defs>
            <circle cx="70" cy="70" fill="#e0644b" r="66" />
            <circle
              cx="70"
              cy="70"
              fill="none"
              opacity=".7"
              r="60"
              stroke="#fff"
              strokeDasharray="3 4"
              strokeWidth="1.5"
            />
            <g className="ring">
              <text fill="#fff" fontSize="12.5" fontWeight="600" letterSpacing="1.5" style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}>
                <textPath href="#circ" lengthAdjust="spacing" textLength="306">
                  {stampText}
                </textPath>
              </text>
            </g>
            <path d="M70 46 88 80H52Z" fill="#fff" />
            <path d="M70 60l6 20H64Z" fill="#1f4d3a" />
            <path d="M48 80h44" stroke="#fff" strokeLinecap="round" strokeWidth="2.5" />
          </svg>
          <div className="frame">
            {hasPhoto ? (
              <Media imgClassName="frame-photo" priority resource={bild} size="100vw" />
            ) : (
              <svg
                aria-label="Illustration: Morgen auf dem Zeltplatz am Waldsee, Kinder am Lagerfeuer vor den Zelten"
                preserveAspectRatio="xMidYMid slice"
                role="img"
                viewBox="0 0 1180 480"
                dangerouslySetInnerHTML={{ __html: heroSceneSvg }}
              />
            )}
            {bildunterschrift && (
              <span className="cap">
                <Icon name="cam" />
                <Marked text={bildunterschrift} />
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
