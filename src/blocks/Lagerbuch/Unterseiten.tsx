import Link from 'next/link'
import React from 'react'

import type {
  LbAufklappenBlock,
  LbBeitragBlock,
  LbDownloadsBlock,
  LbKartenBlock,
  LbKontoBlock,
  LbLeuteBlock,
  LbLiveBlock,
  LbPacklisteBlock,
  LbPostkarteBlock,
  LbSeitenkopfBlock,
  LbTagesablaufBlock,
  LbTextBlock,
  LbWeiterBlock,
  LbZweispaltigBlock,
} from '@/payload-types'
import RichText from '@/components/RichText'
import { telHref } from '@/components/Lagerbuch/links'
import { Marked } from '@/components/Lagerbuch/Marked'
import { Symbol } from '@/components/Lagerbuch/Symbol'
import { Absatz, Bild, getLager, Schild, schildTon, Teil } from '@/components/Lagerbuch/Teile'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { Kopieren, Live, Postkarte, Rechner, Uhr } from './Unterseiten.client'
import { Packliste } from './Packliste.client'

export const LbSeitenkopf: React.FC<LbSeitenkopfBlock> = async ({ schild, titel, text, bild, notruf }) => {
  if (notruf) {
    const { notfallnummer } = await getLager()
    return (
      <header className="notruf rand">
        <Schild text={schild} />
        <h1>{titel}</h1>
        {notfallnummer && (
          <a className="nummer" href={telHref(notfallnummer)}>
            {notfallnummer}
          </a>
        )}
        <Absatz text={text} />
      </header>
    )
  }
  return (
    <header className="seitenkopf rand">
      <div className="innen">
        <div>
          <Schild text={schild} />
          <h1>{titel}</h1>
          <Absatz text={text} />
        </div>
        {bild && (
          <div className="bogen">
            <Bild bild={bild} priority sizes="(max-width: 899px) 100vw, 580px" />
          </div>
        )}
      </div>
    </header>
  )
}

export const LbTagesablauf: React.FC<LbTagesablaufBlock> = ({ eintraege }) => {
  const halte = eintraege || []
  return (
    <div className="tageslauf">
      <Uhr halte={halte.map((h) => ({ zeit: h.zeit, was: h.kurz || h.titel }))} />
      {halte.map((h, i) => (
        // Acht Himmelsfarben vom Morgen (h1) bis in die Nacht (h8), auf alle Stationen verteilt
        <section
          className={`halt h${halte.length > 1 ? 1 + Math.round((i * 7) / (halte.length - 1)) : 1} rand`}
          key={h.id}
        >
          <div className="innen">
            <div className="bogen">
              <Bild bild={h.bild} sizes="(max-width: 899px) 100vw, 570px" />
            </div>
            <div>
              <em>{h.zeit}</em>
              <h2>{h.titel}</h2>
              <Absatz text={h.text} />
              {(h.merkTitel || h.merkText) && (
                <div className="merk">
                  <b>{h.merkTitel}</b>
                  <Marked text={h.merkText} />
                </div>
              )}
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}

export const LbKarten: React.FC<LbKartenBlock> = ({ anker, titel, farbe, spalten, karten, fussnote }) => (
  <Teil farbe={farbe} id={anker}>
    {titel && <h2>{titel}</h2>}
    <div className={spalten === 'zwei' ? 'karten zweier' : 'karten'}>
      {karten?.map((k) => (
        <div className={{ weiss: '', gelb: 'y', gruen: 'g' }[k.ton || 'weiss']} key={k.id}>
          <Symbol name={k.symbol} />
          <h3>{k.titel}</h3>
          <Absatz text={k.text} />
        </div>
      ))}
    </div>
    <Absatz className="klein" text={fussnote} />
  </Teil>
)

const initialen = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

export const LbLeute: React.FC<LbLeuteBlock> = async ({ schild, titel, leute, text }) => {
  const { email, leitung } = await getLager()
  return (
    <Teil className="mitte">
      <Schild text={schild} ton="g" />
      <br />
      <h2>{titel}</h2>
      <ul className="leute">
        {(leute?.length ? leute : leitung)?.map((l) => (
          <li key={l.id}>
            <span aria-hidden="true">{l.foto ? <Bild bild={l.foto} deko sizes="170px" /> : initialen(l.name)}</span>
            {l.name}
          </li>
        ))}
      </ul>
      <Absatz text={text} />
      <a className="mail" href={`mailto:${email}`}>
        {email}
      </a>
    </Teil>
  )
}

export const LbZweispaltig: React.FC<LbZweispaltigBlock> = async (props) => {
  const { anker, schild, titel, text, farbe, textRechts, fragen, bild, kontakt } = props
  const { email } = await getLager()
  return (
    <Teil farbe={farbe} id={anker}>
      <div className="zwei">
        <div className="stapel">
          <Schild text={schild} ton={schildTon(farbe)} />
          <h2>{titel}</h2>
          <Absatz text={text} />
        </div>
        <div className="stapel">
          <Absatz className="gross" text={textRechts} />
          {!!fragen?.length && (
            <ul className="paare frage">
              {fragen.map((f) => (
                <li key={f.id}>
                  <Marked text={f.text} />
                </li>
              ))}
            </ul>
          )}
          {bild && (
            <div className="bogen flach">
              <Bild bild={bild} sizes="(max-width: 899px) 100vw, 570px" />
            </div>
          )}
          {kontakt && (
            <>
              <p className="adresse">{email}</p>
              <div className="knoepfe links">
                <a className="knopf" href={`mailto:${email}`}>
                  E-Mail schreiben
                </a>
                <Kopieren className="rahmen" text={email}>
                  Adresse kopieren
                </Kopieren>
              </div>
            </>
          )}
        </div>
      </div>
    </Teil>
  )
}

export const LbAufklappen: React.FC<LbAufklappenBlock> = ({ schild, titel, text, fragen }) => (
  <Teil>
    <div className="zwei">
      <div className="stapel">
        <Schild text={schild} ton="g" />
        <h2>{titel}</h2>
        <Absatz text={text} />
      </div>
      <div>
        {fragen?.map((f) => (
          <details key={f.id}>
            <summary>{f.frage}</summary>
            <div className="a">
              <Marked text={f.antwort} />
            </div>
          </details>
        ))}
      </div>
    </div>
  </Teil>
)

export const LbPostkarte: React.FC<LbPostkarteBlock> = ({ anker, schild, titel, text, saetze, hinweis }) => (
  <Teil farbe="dunkel" id={anker}>
    <Postkarte
      hinweis={<Absatz className="klein" text={hinweis} />}
      marke={<Symbol name="zeltkind" />}
      saetze={(saetze || []).map((s) => s.text)}
    >
      <Schild text={schild} />
      <h2>{titel}</h2>
      <Absatz text={text} />
    </Postkarte>
  </Teil>
)

export const LbPackliste: React.FC<LbPacklisteBlock> = ({ kategorien }) => (
  <Teil farbe="blatt">
    <Packliste
      kategorien={(kategorien || []).map((k) => ({
        name: k.name,
        dinge: (k.gegenstaende || []).map((g) => ({ name: g.name, hinweis: g.hinweis })),
      }))}
      symbol={<Symbol name="rucksack" />}
    />
  </Teil>
)

export const LbBeitrag: React.FC<LbBeitragBlock> = async ({ anker, schild, titel, text }) => {
  const { preise } = await getLager()
  return (
    <Teil farbe="blatt" id={anker}>
      <div className="zwei">
        <div className="stapel">
          <Schild text={schild} />
          <h2>{titel}</h2>
          <Absatz text={text} />
        </div>
        <Rechner preise={[preise.erstes, preise.zweites, preise.weitere]} />
      </div>
    </Teil>
  )
}

export const LbKonto: React.FC<LbKontoBlock> = async ({ titel, text }) => {
  const { konto } = await getLager()
  if (!konto?.iban) return null
  return (
    <Teil farbe="dunkel">
      <div className="zwei">
        <div className="stapel">
          <h2>{titel}</h2>
          <Absatz text={text} />
          {konto.verwendungszweck && <p>Verwendungszweck: {konto.verwendungszweck}</p>}
        </div>
        <div className="iban">
          <b>{konto.iban}</b>
          <Kopieren className="weiss" text={konto.iban.replace(/\s/g, '')}>
            IBAN kopieren
          </Kopieren>
        </div>
      </div>
    </Teil>
  )
}

export const LbLive: React.FC<LbLiveBlock> = async ({ hinweis, eintraege }) => {
  const { beginn, ende } = await getLager()
  if (!eintraege?.length) return null
  return (
    <Teil>
      <Live
        beginn={beginn}
        eintraege={eintraege.map(({ ab, zeit, text }) => ({ ab, zeit, text }))}
        ende={ende}
        hinweis={<Absatz className="klein" text={hinweis} />}
      />
    </Teil>
  )
}

export const LbDownloads: React.FC<LbDownloadsBlock> = ({ anker, titel, text, farbe, dokumente }) => (
  <Teil farbe={farbe} id={anker}>
    <h2>{titel}</h2>
    <Absatz text={text} />
    <div className="karten">
      {dokumente?.map((d) => {
        const url = d.datei && typeof d.datei === 'object' ? d.datei.url : null
        return (
          <div key={d.id}>
            <Symbol name="formular" />
            <h3>{d.titel}</h3>
            <Absatz text={d.text} />
            <p>
              {url ? (
                <a href={getMediaUrl(url)} rel="noopener noreferrer" target="_blank">
                  Herunterladen
                </a>
              ) : (
                <mark className="offen">Folgt</mark>
              )}
            </p>
          </div>
        )
      })}
    </div>
  </Teil>
)

export const LbWeiter: React.FC<LbWeiterBlock> = ({ titel, seiten }) => {
  const ziele = (seiten || []).filter((s) => typeof s === 'object')
  if (!ziele.length) return null
  return (
    <Teil farbe="blatt">
      <h2>{titel}</h2>
      <div className="weiter">
        {ziele.map((s) => (
          <Link href={s.slug === 'home' ? '/' : `/${s.slug}`} key={s.id}>
            <Bild bild={s.vorschau?.bild} deko sizes="200px" />
            <span>
              <b>{s.title}</b>
              {s.vorschau?.text}
            </span>
          </Link>
        ))}
      </div>
    </Teil>
  )
}

export const LbText: React.FC<LbTextBlock> = ({ anker, titel, inhalt }) => (
  <Teil id={anker}>
    <div className="lesetext">
      {titel && <h2>{titel}</h2>}
      <RichText data={inhalt} enableGutter={false} enableProse={false} />
    </div>
  </Teil>
)
