import React from 'react'

import type { LbAufrufBlock } from '@/payload-types'
import { Marked } from '@/components/Lagerbuch/Marked'
import { linkProps } from '@/components/Lagerbuch/links'
import { getCachedGlobal } from '@/utilities/getGlobals'

export const LbAufruf: React.FC<LbAufrufBlock & { alt?: boolean }> = async ({
  alt,
  titel,
  text,
  buttonText,
  zweiterText,
  zweiterLink,
  hinweisOhneLink,
}) => {
  const lager = await getCachedGlobal('lager', 0)()
  const link = lager?.anmeldeLink?.trim()
  return (
    <section className={`band final${alt ? ' alt' : ''}`} id="anmelden">
      <div className="wrap rv">
        <h2 className="hd">{titel}</h2>
        {text && (
          <p className="lead">
            <Marked text={text} />
          </p>
        )}
        <div className="ctas">
          {link ? (
            <a className="btn" {...linkProps(link)}>
              {buttonText || 'Kind anmelden'}
            </a>
          ) : (
            <span className="btn is-off" role="note">
              {hinweisOhneLink || 'Anmeldung öffnet bald'}
            </span>
          )}
          {zweiterText && (
            <a className="btn ghost" {...linkProps(zweiterLink)}>
              {zweiterText}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
