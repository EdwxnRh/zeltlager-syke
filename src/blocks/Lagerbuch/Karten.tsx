import React from 'react'

import type { LbKartenBlock } from '@/payload-types'
import { Icon } from '@/components/Lagerbuch/Icons'
import { Marked } from '@/components/Lagerbuch/Marked'
import { Head, Section, type Tone } from '@/components/Lagerbuch/Section'
import { linkProps } from '@/components/Lagerbuch/links'

export const LbKarten: React.FC<LbKartenBlock & Tone> = ({
  alt,
  anker,
  handschrift,
  titel,
  text,
  darstellung,
  karten,
  buttonText,
  buttonLink,
}) => {
  const list = karten || []
  return (
    <Section alt={alt} id={anker}>
      <div className="wrap">
        <Head eyebrow={handschrift} lead={text} title={titel} />

        {darstellung === 'aufkleber' && (
          <ul className="chipsgrid rv">
            {list.map((k, i) => (
              <li key={k.id || i}>
                <Icon name={k.icon} />
                {k.titel}
              </li>
            ))}
          </ul>
        )}

        {darstellung === 'tipps' && (
          <ol className="tips rv">
            {list.map((k, i) => (
              <li key={k.id || i}>
                <Icon name={k.icon} />
                <div>
                  <h3>{k.titel}</h3>
                  {k.text && (
                    <p>
                      <Marked text={k.text} />
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}

        {(!darstellung || darstellung === 'karten') && (
          <div className="kgrid">
            {list.map((k, i) => (
              <article className="tile rv" key={k.id || i}>
                <Icon name={k.icon} />
                <h3>{k.titel}</h3>
                {k.text && (
                  <p>
                    <Marked text={k.text} />
                  </p>
                )}
              </article>
            ))}
          </div>
        )}

        {buttonText && (
          <div className="ctas">
            <a className="more" {...linkProps(buttonLink)}>
              {buttonText}
            </a>
          </div>
        )}
      </div>
    </Section>
  )
}
