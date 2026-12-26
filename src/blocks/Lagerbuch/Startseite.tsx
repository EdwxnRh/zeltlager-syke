import Link from 'next/link'
import React from 'react'

import type {
  LbEckdatenBlock,
  LbEinladungenBlock,
  LbHeroBlock,
  LbPlanBlock,
  LbProgrammBlock,
  LbRundbilderBlock,
  LbSchnellwahlBlock,
  LbTermineBlock,
  LbVertrauenBlock,
  LbZitatBlock,
} from '@/payload-types'
import { linkProps } from '@/components/Lagerbuch/links'
import { Marked } from '@/components/Lagerbuch/Marked'
import { Symbol } from '@/components/Lagerbuch/Symbol'
import { Absatz, AnmeldeKnopf, Bild, getLager, Knopf, Schild, Teil } from '@/components/Lagerbuch/Teile'
import { formatTag } from '@/components/Lagerbuch/zeit'
import { NochTage, Plan, Wischreihe } from './Startseite.client'

const Kranz: React.FC<{ id: string; text?: string | null; links?: boolean }> = ({ id, text, links }) =>
  text ? (
    <div aria-hidden="true" className={links ? 'kranz l' : 'kranz'}>
      <svg viewBox="0 0 210 210">
        <path d="M105 19a86 86 0 1 1-.1 0" fill="none" id={id} />
        <text textLength="528">
          <textPath href={`#${id}`}>{text} ✦</textPath>
        </text>
      </svg>
    </div>
  ) : null

export const LbHero: React.FC<LbHeroBlock> = ({ titel, text, bild, kranzLinks, kranzRechts }) => (
  <header className="auf">
    <Bild bild={bild} priority sizes="(max-width: 899px) 180vh, 100vw" />
    <div className="worte rand">
      <h1>{titel}</h1>
      <div className="unten">
        <Absatz text={text} />
        <AnmeldeKnopf />
      </div>
    </div>
    <Kranz id="kranz-links" links text={kranzLinks} />
    <Kranz id="kranz-rechts" text={kranzRechts} />
  </header>
)

export const LbEckdaten: React.FC<LbEckdatenBlock> = ({ eintraege }) => (
  <dl aria-label="Eckdaten" className="eck rand">
    {eintraege?.map((e) => (
      <div key={e.id}>
        <dt>{e.bezeichnung}</dt>
        <dd>
          <Marked text={e.wert} />
          {e.zusatz && (
            <small>
              <Marked text={e.zusatz} />
            </small>
          )}
        </dd>
      </div>
    ))}
  </dl>
)

export const LbSchnellwahl: React.FC<LbSchnellwahlBlock> = ({ titel, kacheln }) => (
  <Teil className="knapp" farbe="blatt">
    <h2>{titel}</h2>
    <div className="wahl">
      {kacheln?.map((k) => (
        <Link key={k.id} {...linkProps(k.link)}>
          <Symbol name={k.symbol} />
          {k.text}
        </Link>
      ))}
    </div>
  </Teil>
)

export const LbRundbilder: React.FC<LbRundbilderBlock> = ({ titel, text, bilder, knopf }) => (
  <Teil className="mitte stapel kreisraum">
    <div className="kreise">
      {bilder?.map((b, i) => (
        <Bild bild={b} deko key={i} sizes="140px" />
      ))}
    </div>
    <h2 className="titel">{titel}</h2>
    <Absatz text={text} />
    <Knopf knopf={knopf} />
  </Teil>
)

export const LbProgramm: React.FC<LbProgrammBlock> = ({ schild, titel, karten }) => (
  <section className="teil gruen">
    <div className="rand mitte">
      <Schild text={schild} />
      <br />
      <h2 className="titel">{titel}</h2>
    </div>
    <Wischreihe name={titel}>
      {karten?.map((k) => (
        <article key={k.id}>
          <div className="bogen">
            <Bild bild={k.bild} sizes="(max-width: 899px) 70vw, 320px" />
          </div>
          <h3>{k.titel}</h3>
          <Absatz text={k.text} />
        </article>
      ))}
    </Wischreihe>
  </section>
)

export const LbVertrauen: React.FC<LbVertrauenBlock> = ({ titel, bild, schilder, punkte, knopf }) => (
  <Teil farbe="dunkel">
    <div className="zwei vert">
      <div className="bogen">
        <Bild bild={bild} sizes="(max-width: 899px) 100vw, 580px" />
      </div>
      <div>
        <div className="schilder">
          {schilder?.map((s, i) => (
            <Schild key={s.id} text={s.text} ton={['g', '', 'o'][i % 3]} />
          ))}
        </div>
        <h2>{titel}</h2>
        <ul>
          {punkte?.map((p) => (
            <li key={p.id}>
              <b>{p.titel}</b>
              <Marked text={p.text} />
            </li>
          ))}
        </ul>
        <Knopf knopf={knopf} />
      </div>
    </div>
  </Teil>
)

export const LbZitat: React.FC<LbZitatBlock> = ({ schild, titel, bilder, text, zusatz, knopf }) => {
  const kasten = (
    <div className="zitat stapel">
      <Absatz text={text} />
      <Absatz className="zusatz" text={zusatz} />
      <Knopf className="rahmen" knopf={knopf} />
    </div>
  )
  if (!titel) return <Teil className="knapp">{kasten}</Teil>
  return (
    <Teil>
      <div className="zwei">
        <div>
          <Schild text={schild} ton="g" />
          <h2>{titel}</h2>
          {!!bilder?.length && (
            <div className="pola">
              {bilder.map((b, i) => (
                <Bild bild={b} deko key={i} sizes="(max-width: 899px) 34vw, 200px" />
              ))}
            </div>
          )}
        </div>
        {kasten}
      </div>
    </Teil>
  )
}

export const LbPlan: React.FC<LbPlanBlock> = ({ anker, schild, titel, text, bild, orte }) => (
  <Teil className="kart" farbe="blatt" id={anker}>
    <div className="stapel">
      <Schild text={schild} ton="g" />
      <h2>{titel}</h2>
      <Absatz text={text} />
    </div>
    <Plan
      orte={(orte || []).map((o) => ({
        name: o.name,
        x: o.x,
        y: o.y,
        text: o.text || '',
        bild: <Bild bild={o.bild} deko sizes="150px" />,
      }))}
      plan={<Bild bild={bild} sizes="(max-width: 899px) 100vw, 66vw" />}
    />
  </Teil>
)

export const LbTermine: React.FC<LbTermineBlock> = async ({ anker, schild, titel, text, darstellung, termine, anmeldeKnopf, knopf }) => {
  const wann = (t: NonNullable<LbTermineBlock['termine']>[number]) =>
    t.datum ? formatTag(t.datum) : <Marked text={t.ohneDatum || 'Folgt'} />

  if (darstellung === 'uebersicht') {
    const lager = await getLager()
    return (
      <Teil className="mitte" id={anker}>
        <Schild text={schild} ton="g" />
        <br />
        <h2>{titel}</h2>
        <Absatz text={text} />
        <ol className="termine">
          <NochTage beginn={lager.beginn} datum={formatTag(lager.beginn)} />
          {termine?.map((t) => (
            <li key={t.id}>
              <small>{t.titel}</small>
              <b>{wann(t)}</b>
              {t.text && (
                <small>
                  <Marked text={t.text} />
                </small>
              )}
            </li>
          ))}
        </ol>
        <div className="knoepfe">
          {anmeldeKnopf && <AnmeldeKnopf />}
          <Knopf className="rahmen" knopf={knopf} />
        </div>
      </Teil>
    )
  }

  return (
    <Teil farbe="gruen" id={anker}>
      <div className="zwei">
        <div className="stapel">
          <Schild text={schild} />
          <h2>{titel}</h2>
          <Absatz text={text} />
          <div className="knoepfe links">
            {anmeldeKnopf && <AnmeldeKnopf />}
            <Knopf className="rahmen" knopf={knopf} />
          </div>
        </div>
        <ol className="zeitstrahl">
          {termine?.map((t) => (
            <li className={t.hervorheben ? 'jetzt' : undefined} key={t.id}>
              <b>{wann(t)}</b>
              <span>
                {t.titel}
                {t.text && (
                  <small>
                    <Marked text={t.text} />
                  </small>
                )}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Teil>
  )
}

export const LbEinladungen: React.FC<LbEinladungenBlock> = ({ karten }) => (
  <Teil className="fam">
    {karten?.map((k) => (
      <article key={k.id}>
        <div className="bogen">
          <Bild bild={k.bild} deko sizes="(max-width: 899px) 100vw, 480px" />
        </div>
        <h2>{k.titel}</h2>
        <Absatz text={k.text} />
        <Knopf className={k.knopf?.art === 'link' ? 'rahmen' : ''} knopf={k.knopf} />
      </article>
    ))}
  </Teil>
)
