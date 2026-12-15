import React from 'react'

import type { LbIntroBlock } from '@/payload-types'
import { Media } from '@/components/Media'
import { Marked } from '@/components/Lagerbuch/Marked'
import { PhotoPlaceholder, Section, type Tone } from '@/components/Lagerbuch/Section'
import { linkProps } from '@/components/Lagerbuch/links'

export const LbIntro: React.FC<LbIntroBlock & Tone> = ({
  alt,
  anker,
  einleitung,
  text,
  zahlen,
  buttonText,
  buttonLink,
  foto,
}) => (
  <Section alt={alt} id={anker}>
    <div className="wrap">
      <p className="state rv">
        <b>
          <Marked text={einleitung} />
        </b>{' '}
        {text && <Marked text={text} />}
      </p>
      {zahlen && zahlen.length > 0 && (
        <ul className="stats rv">
          {zahlen.map((z, i) => (
            <li key={z.id || i}>
              <b>{z.zahl}</b>
              <span>{z.text}</span>
            </li>
          ))}
        </ul>
      )}
      {buttonText && (
        <p className="intro-cta rv">
          <a className="more" {...linkProps(buttonLink)}>
            {buttonText}
          </a>
        </p>
      )}
      {foto && typeof foto === 'object' ? (
        <figure className="photo wide rv">
          <Media resource={foto} size="(max-width: 1024px) 100vw, 980px" />
        </figure>
      ) : (
        <PhotoPlaceholder className="wide rv" hint="Querformat" title="Gruppenbild am Zeltplatz" />
      )}
    </div>
  </Section>
)
