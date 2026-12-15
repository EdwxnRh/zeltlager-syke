import React from 'react'

import type { LbFotosBlock } from '@/payload-types'
import { Media } from '@/components/Media'
import { Head, PhotoPlaceholder, Section, type Tone } from '@/components/Lagerbuch/Section'

/** Kachelgrößen im Mosaik, wiederholt sich nach sechs Bildern. */
const SHAPE = ['m-big', 'm-tall', '', '', 'm-half', 'm-half']
const PLATZHALTER = ['Geländespiel', 'Lagerfeuer', 'Wasserschlacht', 'Workshop', 'Zeltplatz von oben', 'Küchenteam']

export const LbFotos: React.FC<LbFotosBlock & Tone> = ({ alt, anker, handschrift, titel, text, fotos }) => {
  const list = (fotos || []).filter((f) => f.bild && typeof f.bild === 'object')
  return (
    <Section alt={alt} id={anker}>
      <div className="wrap">
        <Head eyebrow={handschrift} lead={text} title={titel} />
        <div className="mosaic rv">
          {list.length > 0
            ? list.map((f, i) => (
                <figure className={`photo ${SHAPE[i % 6]}`} key={f.id || i}>
                  <Media resource={f.bild} size="(max-width: 960px) 50vw, 520px" />
                  {f.unterschrift && <figcaption>{f.unterschrift}</figcaption>}
                </figure>
              ))
            : PLATZHALTER.map((t, i) => <PhotoPlaceholder className={SHAPE[i]} key={t} title={t} />)}
        </div>
      </div>
    </Section>
  )
}

/** Großes Foto über die ganze Breite, Überschrift unten links. */
export const LbFotoband: React.FC<{ titel: string; text?: string | null; bild?: unknown; platzhalter?: string | null; anker?: string | null }> = ({
  titel,
  text,
  bild,
  platzhalter,
  anker,
}) => {
  const img = bild && typeof bild === 'object' ? bild : null
  return (
    <section aria-label={titel} className={`photoband${img ? ' has-img' : ''}`} id={anker || undefined}>
      {img ? (
        <Media fill imgClassName="pb-img" resource={img as never} size="100vw" />
      ) : (
        <span className="lbl">Foto: {platzhalter || 'Vollbild, Querformat'}</span>
      )}
      <div className="wrap rv">
        <h2 className="hd">
          {titel}
          {text && (
            <>
              {' '}
              <span>{text}</span>
            </>
          )}
        </h2>
      </div>
    </section>
  )
}
