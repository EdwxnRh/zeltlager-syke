import type { ArrayField, Block, Field, SelectField } from 'payload'
import { HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'

import { bild, knopf, markHint, symbolField, text, textarea, urlField } from '@/fields/lagerbuch'
import { rowLabel } from '@/fields/rowLabel'

/**
 * Die Abschnitte der Website im Entwurf „Im Grünen“.
 * Jeder Abschnitt ist ein Block, den das Team im Admin bearbeiten,
 * umsortieren oder mehrfach verwenden kann.
 */

const anker = (): Field =>
  text('anker', 'Sprungmarke', {
    admin: { description: 'Optional, ohne Leerzeichen. Links können mit /seite#sprungmarke direkt hierher führen.' },
  })

const row = (...fields: Field[]): Field => ({ type: 'row', fields })
const breit = <T extends Field>(width: string, f: T): T => ({ ...f, admin: { ...(f.admin || {}), width } }) as T
const half = <T extends Field>(f: T): T => breit('50%', f)

const schild = () => text('schild', 'Schräges Schildchen', { admin: { description: 'Ein bis zwei Wörter, optional.' } })
const titel = (required = true) => text('titel', 'Überschrift', { required })
const absatz = (name = 'text', label = 'Text') => textarea(name, label, { admin: { description: markHint } })

const farbe = (defaultValue = 'hell'): SelectField => ({
  name: 'farbe',
  label: 'Hintergrund',
  type: 'select',
  defaultValue,
  options: [
    { label: 'Sehr helles Grün', value: 'hell' },
    { label: 'Helles Grün', value: 'blatt' },
    { label: 'Kräftiges Grün', value: 'gruen' },
    { label: 'Dunkles Waldgrün', value: 'dunkel' },
  ],
})

const liste = (name: string, label: string, zeile: string[], fields: Field[], extra: Partial<ArrayField> = {}): Field => ({
  name,
  label,
  type: 'array',
  fields,
  ...extra,
  admin: { initCollapsed: true, components: { RowLabel: rowLabel(zeile, 'Eintrag') }, ...extra.admin },
})

// ---------- Startseite ----------

export const LbHero: Block = {
  slug: 'lbHero',
  interfaceName: 'LbHeroBlock',
  labels: { singular: 'Titelbereich der Startseite', plural: 'Titelbereiche' },
  fields: [
    titel(),
    textarea('text', 'Text neben dem Button'),
    bild('bild', 'Großes Bild', { admin: { description: 'Füllt den ganzen Bildschirm. Der Bildausschnitt folgt dem Fokuspunkt des Bildes.' } }),
    row(half(text('kranzRechts', 'Text im Kreis rechts')), half(text('kranzLinks', 'Text im Kreis links (nur am Computer)'))),
  ],
}

export const LbEckdaten: Block = {
  slug: 'lbEckdaten',
  interfaceName: 'LbEckdatenBlock',
  labels: { singular: 'Eckdaten', plural: 'Eckdaten' },
  fields: [
    liste(
      'eintraege',
      'Eckdaten',
      ['bezeichnung', 'wert'],
      [
        row(
          breit('30%', text('bezeichnung', 'Bezeichnung', { required: true })),
          breit('35%', text('wert', 'Angabe', { required: true })),
          breit('35%', text('zusatz', 'Zusatz')),
        ),
      ],
      { maxRows: 4 },
    ),
  ],
}

export const LbSchnellwahl: Block = {
  slug: 'lbSchnellwahl',
  interfaceName: 'LbSchnellwahlBlock',
  labels: { singular: 'Schnellwahl (Kacheln mit Fragen)', plural: 'Schnellwahl' },
  fields: [
    titel(),
    liste('kacheln', 'Kacheln', ['text', 'link'], [
      row(
        breit('25%', symbolField()),
        breit('40%', text('text', 'Text', { required: true })),
        breit('35%', urlField('link', 'Ziel', { required: true })),
      ),
    ]),
  ],
}

export const LbRundbilder: Block = {
  slug: 'lbRundbilder',
  interfaceName: 'LbRundbilderBlock',
  labels: { singular: 'Text mit runden Bildern', plural: 'Texte mit runden Bildern' },
  fields: [titel(), absatz(), bild('bilder', 'Bilder (höchstens fünf)', { hasMany: true, maxRows: 5 } as Partial<Field>), knopf()],
}

export const LbProgramm: Block = {
  slug: 'lbProgramm',
  interfaceName: 'LbProgrammBlock',
  labels: { singular: 'Programm zum Wischen', plural: 'Programme zum Wischen' },
  fields: [
    schild(),
    titel(),
    liste('karten', 'Karten', ['titel'], [row(half(titel()), half(bild())), text('text', 'Text')]),
  ],
}

export const LbVertrauen: Block = {
  slug: 'lbVertrauen',
  interfaceName: 'LbVertrauenBlock',
  labels: { singular: 'Bild mit Schildern und Punkten', plural: 'Bilder mit Schildern und Punkten' },
  fields: [
    titel(),
    bild(),
    liste('schilder', 'Schilder am Bild', ['text'], [text('text', 'Text', { required: true })], { maxRows: 3 }),
    liste('punkte', 'Punkte', ['titel'], [titel(), absatz()]),
    knopf(),
  ],
}

export const LbZitat: Block = {
  slug: 'lbZitat',
  interfaceName: 'LbZitatBlock',
  labels: { singular: 'Grüner Kasten, auf Wunsch mit Fotos', plural: 'Grüne Kästen' },
  fields: [
    schild(),
    text('titel', 'Überschrift', { admin: { description: 'Ohne Überschrift erscheint nur der grüne Kasten.' } }),
    bild('bilder', 'Drei Fotos nebeneinander', { hasMany: true, maxRows: 3 } as Partial<Field>),
    textarea('text', 'Text im Kasten', { required: true }),
    textarea('zusatz', 'Kleinerer Text darunter'),
    knopf(),
  ],
}

export const LbPlan: Block = {
  slug: 'lbPlan',
  interfaceName: 'LbPlanBlock',
  labels: { singular: 'Lagerplan', plural: 'Lagerpläne' },
  fields: [
    anker(),
    schild(),
    titel(),
    absatz(),
    bild('bild', 'Plan von oben'),
    liste('orte', 'Orte auf dem Plan', ['name'], [
      row(
        breit('50%', text('name', 'Name', { required: true })),
        breit('25%', { name: 'x', label: 'Von links (%)', type: 'number', min: 0, max: 100, required: true }),
        breit('25%', { name: 'y', label: 'Von oben (%)', type: 'number', min: 0, max: 100, required: true }),
      ),
      row(half(text('text', 'Beschreibung')), half(bild())),
    ]),
  ],
}

export const LbTermine: Block = {
  slug: 'lbTermine',
  interfaceName: 'LbTermineBlock',
  labels: { singular: 'Termine', plural: 'Termine' },
  fields: [
    anker(),
    schild(),
    titel(),
    absatz(),
    {
      name: 'darstellung',
      label: 'Darstellung',
      type: 'select',
      defaultValue: 'liste',
      options: [
        { label: 'Liste von oben nach unten', value: 'liste' },
        { label: 'Kurze Übersicht mit Countdown', value: 'uebersicht' },
      ],
    },
    liste(
      'termine',
      'Termine',
      ['titel', 'ohneDatum'],
      [
        row(
          breit('50%', {
            name: 'datum',
            label: 'Datum',
            type: 'date',
            admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'dd.MM.yyyy' }, description: 'Leer lassen, wenn noch offen.' },
          }),
          breit('50%', text('ohneDatum', 'Text statt Datum', { admin: { description: 'z. B. „Folgt“ oder ein Platzhalter aus den Zeltlager-Infos wie {anmeldeschluss}' } })),
        ),
        row(half(titel()), half(text('text', 'Zusatz'))),
        { name: 'hervorheben', label: 'Weiß hinterlegen', type: 'checkbox' },
      ],
      { admin: { description: `In zeitlicher Reihenfolge. ${markHint}` } },
    ),
    { name: 'anmeldeKnopf', label: 'Anmelde-Button zeigen', type: 'checkbox', defaultValue: true },
    knopf(),
  ],
}

export const LbEinladungen: Block = {
  slug: 'lbEinladungen',
  interfaceName: 'LbEinladungenBlock',
  labels: { singular: 'Zwei Kästen mit Bild und Button', plural: 'Kästen mit Bild und Button' },
  fields: [liste('karten', 'Kästen', ['titel'], [row(half(titel()), half(bild())), text('text', 'Text'), knopf()], { maxRows: 2 })],
}

export const LbNeuigkeiten: Block = {
  slug: 'lbNeuigkeiten',
  interfaceName: 'LbNeuigkeitenBlock',
  labels: { singular: 'Neuigkeiten', plural: 'Neuigkeiten' },
  fields: [
    anker(),
    titel(),
    {
      name: 'anzahl',
      label: 'Wie viele Beiträge?',
      type: 'number',
      defaultValue: 3,
      min: 1,
      max: 6,
      admin: { description: 'Zeigt die neuesten Beiträge aus „Neuigkeiten“. Ohne Beiträge bleibt der Abschnitt unsichtbar.' },
    },
  ],
}

// ---------- Unterseiten ----------

export const LbSeitenkopf: Block = {
  slug: 'lbSeitenkopf',
  interfaceName: 'LbSeitenkopfBlock',
  labels: { singular: 'Seitenkopf', plural: 'Seitenköpfe' },
  fields: [
    schild(),
    titel(),
    textarea('text', 'Text'),
    {
      name: 'notruf',
      label: 'Orange mit großer Notfallnummer (aus den Zeltlager-Infos)',
      type: 'checkbox',
    },
    bild('bild', 'Bild', { admin: { condition: (_, s) => !s?.notruf } }),
  ],
}

export const LbTagesablauf: Block = {
  slug: 'lbTagesablauf',
  interfaceName: 'LbTagesablaufBlock',
  labels: { singular: 'Tagesablauf mit Bildern', plural: 'Tagesabläufe' },
  fields: [
    liste(
      'eintraege',
      'Stationen',
      ['zeit', 'titel'],
      [
        row(
          breit('25%', text('zeit', 'Uhrzeit', { required: true, admin: { description: 'z. B. „7:45“ oder „Abends“' } })),
          breit('35%', text('kurz', 'Kurz (neben der Sonne)')),
          breit('40%', titel()),
        ),
        absatz(),
        bild(),
        row(half(text('merkTitel', 'Merkzettel: Titel')), half(text('merkText', 'Merkzettel: Text'))),
      ],
      { admin: { description: 'Der Hintergrund wandert von selbst vom Morgen in die Nacht.' } },
    ),
  ],
}

export const LbKarten: Block = {
  slug: 'lbKarten',
  interfaceName: 'LbKartenBlock',
  labels: { singular: 'Karten mit Symbol', plural: 'Karten mit Symbol' },
  fields: [
    anker(),
    text('titel', 'Überschrift'),
    row(
      half(farbe('blatt')),
      half({
        name: 'spalten',
        label: 'Karten nebeneinander (am Computer)',
        type: 'select',
        defaultValue: 'drei',
        options: [
          { label: 'Drei', value: 'drei' },
          { label: 'Zwei', value: 'zwei' },
        ],
      }),
    ),
    liste('karten', 'Karten', ['titel'], [
      row(
        breit('30%', symbolField()),
        breit('45%', titel()),
        breit('25%', {
          name: 'ton',
          label: 'Farbe',
          type: 'select',
          defaultValue: 'weiss',
          options: [
            { label: 'Weiß', value: 'weiss' },
            { label: 'Gelb', value: 'gelb' },
            { label: 'Grün', value: 'gruen' },
          ],
        }),
      ),
      absatz(),
    ]),
    absatz('fussnote', 'Kleiner Text darunter'),
  ],
}

export const LbLeute: Block = {
  slug: 'lbLeute',
  interfaceName: 'LbLeuteBlock',
  labels: { singular: 'Ansprechpartner', plural: 'Ansprechpartner' },
  fields: [
    schild(),
    titel(),
    liste('leute', 'Personen', ['name'], [
      row(
        half(text('name', 'Name', { required: true })),
        half(bild('foto', 'Foto', { admin: { description: 'Ohne Foto erscheinen die Initialen.' } })),
      ),
    ], { admin: { description: 'Leer lassen, um die Lagerleitung aus den Zeltlager-Infos zu zeigen.' } }),
    textarea('text', 'Text über der E-Mail-Adresse'),
  ],
}

export const LbZweispaltig: Block = {
  slug: 'lbZweispaltig',
  interfaceName: 'LbZweispaltigBlock',
  labels: { singular: 'Text in zwei Spalten', plural: 'Texte in zwei Spalten' },
  fields: [
    anker(),
    schild(),
    titel(),
    absatz('text', 'Text links'),
    farbe(),
    absatz('textRechts', 'Text rechts'),
    liste('fragen', 'Liste mit Fragezeichen rechts', ['text'], [text('text', 'Frage', { required: true, admin: { description: markHint } })]),
    bild('bild', 'Bild rechts'),
    { name: 'kontakt', label: 'E-Mail-Adresse mit Buttons rechts zeigen', type: 'checkbox' },
  ],
}

export const LbAufklappen: Block = {
  slug: 'lbAufklappen',
  interfaceName: 'LbAufklappenBlock',
  labels: { singular: 'Fragen zum Aufklappen', plural: 'Fragen zum Aufklappen' },
  fields: [
    schild(),
    titel(),
    absatz(),
    liste('fragen', 'Fragen', ['frage'], [
      text('frage', 'Frage', { required: true }),
      textarea('antwort', 'Antwort', { required: true, admin: { description: markHint } }),
    ]),
  ],
}

export const LbPostkarte: Block = {
  slug: 'lbPostkarte',
  interfaceName: 'LbPostkarteBlock',
  labels: { singular: 'Postkarten-Helfer', plural: 'Postkarten-Helfer' },
  fields: [
    anker(),
    schild(),
    titel(),
    absatz(),
    liste('saetze', 'Vorgeschlagene Sätze', ['text'], [text('text', 'Satz', { required: true })], {
      admin: { description: 'Der erste Satz steht schon auf der Karte.' },
    }),
    absatz('hinweis', 'Hinweis darunter'),
  ],
}

export const LbPackliste: Block = {
  slug: 'lbPackliste',
  interfaceName: 'LbPacklisteBlock',
  labels: { singular: 'Packliste', plural: 'Packlisten' },
  fields: [
    liste(
      'kategorien',
      'Kategorien',
      ['name'],
      [
        text('name', 'Name der Kategorie', { required: true }),
        liste('gegenstaende', 'Gegenstände', ['name', 'hinweis'], [
          row(half(text('name', 'Gegenstand', { required: true })), half(text('hinweis', 'Hinweis'))),
        ]),
      ],
      { admin: { description: `Zum Abhaken. Die Haken bleiben nur auf dem Gerät der Familie gespeichert. ${markHint}` } },
    ),
  ],
}

export const LbDownloads: Block = {
  slug: 'lbDownloads',
  interfaceName: 'LbDownloadsBlock',
  labels: { singular: 'Dokumente', plural: 'Dokumente' },
  fields: [
    anker(),
    titel(),
    absatz(),
    farbe(),
    liste('dokumente', 'Dokumente', ['titel'], [
      row(half(titel()), half(bild('datei', 'Datei (PDF)', { admin: { description: 'Ohne Datei steht dort „Folgt“.' } }))),
      text('text', 'Kurze Beschreibung'),
    ]),
  ],
}

export const LbBeitrag: Block = {
  slug: 'lbBeitrag',
  interfaceName: 'LbBeitragBlock',
  labels: { singular: 'Beitragsrechner', plural: 'Beitragsrechner' },
  fields: [anker(), schild(), titel(), { ...absatz(), admin: { description: `Die Preise stehen in den Zeltlager-Infos. ${markHint}` } } as Field],
}

export const LbKonto: Block = {
  slug: 'lbKonto',
  interfaceName: 'LbKontoBlock',
  labels: { singular: 'Kontoverbindung', plural: 'Kontoverbindungen' },
  fields: [titel(), { ...absatz(), admin: { description: `Die IBAN steht in den Zeltlager-Infos. ${markHint}` } } as Field],
}

export const LbLive: Block = {
  slug: 'lbLive',
  interfaceName: 'LbLiveBlock',
  labels: { singular: 'Was gerade dran ist', plural: 'Was gerade dran ist' },
  fields: [
    absatz('hinweis', 'Kleiner Text'),
    liste('eintraege', 'Tagesablauf', ['zeit', 'text'], [
      row(
        breit(
          '20%',
          text('ab', 'Beginnt um', {
            required: true,
            admin: { description: 'z. B. 08:15' },
            validate: (v: unknown) => /^([01]?\d|2[0-3]):[0-5]\d$/.test(String(v ?? '')) || 'Bitte als Uhrzeit eingeben, z. B. 08:15',
          } as never),
        ),
        breit('30%', text('zeit', 'Anzeige', { required: true, admin: { description: 'z. B. „8:15“ oder „Abends“' } })),
        breit('50%', text('text', 'Was passiert', { required: true })),
      ),
    ]),
  ],
}

export const LbFaq: Block = {
  slug: 'lbFaq',
  interfaceName: 'LbFaqBlock',
  labels: { singular: 'Alle Fragen mit Suche', plural: 'Alle Fragen mit Suche' },
  fields: [
    liste(
      'fragen',
      'Fragen und Antworten',
      ['frage'],
      [
        row(breit('65%', text('frage', 'Frage', { required: true })), breit('35%', text('thema', 'Thema (Zwischenüberschrift)'))),
        { name: 'antwort', label: 'Antwort', type: 'richText', required: true },
        text('suchworte', 'Weitere Suchwörter', { admin: { description: 'Wörter, nach denen Eltern suchen, die aber nicht im Text stehen.' } }),
      ],
    ),
  ],
}

export const LbWeiter: Block = {
  slug: 'lbWeiter',
  interfaceName: 'LbWeiterBlock',
  labels: { singular: 'Weiterlesen (andere Seiten)', plural: 'Weiterlesen' },
  fields: [
    titel(),
    {
      name: 'seiten',
      label: 'Seiten',
      type: 'relationship',
      relationTo: 'pages',
      hasMany: true,
      admin: { description: 'Bild und Kurztext stehen bei der jeweiligen Seite unter „Vorschau“.' },
    },
  ],
}

export const LbText: Block = {
  slug: 'lbText',
  interfaceName: 'LbTextBlock',
  labels: { singular: 'Textabschnitt', plural: 'Textabschnitte' },
  fields: [
    anker(),
    text('titel', 'Überschrift'),
    {
      name: 'inhalt',
      label: 'Inhalt',
      type: 'richText',
      required: true,
      editor: lexicalEditor({
        features: ({ defaultFeatures }) => [
          ...defaultFeatures.filter((f) => !['upload', 'relationship', 'heading'].includes(f.key)),
          HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }),
        ],
      }),
    },
  ],
}

export const lagerbuchBlocks: Block[] = [
  LbSeitenkopf,
  LbKarten,
  LbZweispaltig,
  LbText,
  LbZitat,
  LbAufklappen,
  LbWeiter,
  LbTermine,
  LbBeitrag,
  LbKonto,
  LbTagesablauf,
  LbLive,
  LbPackliste,
  LbPostkarte,
  LbLeute,
  LbFaq,
  LbDownloads,
  LbHero,
  LbEckdaten,
  LbSchnellwahl,
  LbRundbilder,
  LbProgramm,
  LbVertrauen,
  LbPlan,
  LbEinladungen,
  LbNeuigkeiten,
]
