import React from 'react'

import type { LbHeroBlock } from '@/payload-types'
import { Media } from '@/components/Media'
import { Marked } from '@/components/Lagerbuch/Marked'
import { linkProps } from '@/components/Lagerbuch/links'

export const LbHero: React.FC<LbHeroBlock> = ({ titel, handschrift, infozeile, buttonText, buttonLink, mehrText, mehrLink, bild }) => {
  const hasPhoto = bild && typeof bild === 'object'
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <h1>
          <span className="sr-only">{titel}</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="banner" fetchPriority="high" height={461} src="/zeltlager-banner.svg" width={1540} />
        </h1>
        {handschrift && (
          <p className="tag">
            <Marked text={handschrift} />
          </p>
        )}
        {infozeile && (
          <p className="sub">
            <Marked text={infozeile} />
          </p>
        )}
        {(buttonText || mehrText) && (
          <div className="ctas">
            {buttonText && (
              <a className="btn" {...linkProps(buttonLink)}>
                {buttonText}
              </a>
            )}
            {mehrText && (
              <a className="btn ghost" {...linkProps(mehrLink)}>
                {mehrText}
              </a>
            )}
          </div>
        )}
        {hasPhoto && (
          <figure className="photo wide heroimg">
            <Media priority resource={bild} size="(max-width: 1024px) 100vw, 980px" />
          </figure>
        )}
      </div>
    </section>
  )
}
