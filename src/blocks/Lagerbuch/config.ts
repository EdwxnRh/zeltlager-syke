import type { Block, Field } from 'payload'
import { HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'

import { iconField, markHint, text, textarea, urlField } from '@/fields/lagerbuch'
import { rowLabel } from '@/fields/rowLabel'

/**
 * Die Abschnitte der Startseite.
 * Jeder Abschnitt ist ein Block, den das Team im Admin bearbeiten,
 * umsortieren, ausblenden oder mehrfach verwenden kann.
 */

const anker = (defaultValue: string): Field =>
  text('anker', 'Sprungmarke', {
    defaultValue,
    admin: {
      description: `Kurzer Name ohne Leerzeichen. Menüpunkte können mit „#${defaultValue}“ direkt zu diesem Abschnitt springen.`,
      position: 'sidebar',
    },
  })

const bild = (name: string, label: string, extra: Partial<Field> = {}): Field =>
  ({ name, label, type: 'upload', relationTo: 'media', ...extra }) as Field

const row = (...fields: Field[]): Field => ({ type: 'row', fields })
const half = <T extends Field>(f: T): T => ({ ...f, admin: { ...(f.admin || {}), width: '50%' } })

export const LbHero: Block = {
  slug: 'lbHero',
  interfaceName: 'LbHeroBlock',
  labels: { singular: 'Titelbereich', plural: 'Titelbereiche' },
  fields: [
    text('titel', 'Titel für Suchmaschinen und Screenreader', {
      required: true,
      defaultValue: 'Zeltlager Syke: da wo man Abenteuer erlebt',
      admin: { description: 'Sichtbar ist das Zeltlager-Banner. Dieser Text wird vorgelesen und von Suchmaschinen gelesen.' },
    }),
    text('handschrift', 'Unterzeile', { defaultValue: 'Zehn Tage Natur, Abenteuer und Freundschaft für Kinder von 8 bis 14 Jahren.' }),
    text('infozeile', 'Infozeile', {
      admin: { description: `z. B. „Sommer 2027 · 6. bis 15. August · Ort ==folgt==“. ${markHint}` },
    }),
    row(half(text('buttonText', 'Button-Text')), half(urlField('buttonLink', 'Button-Link'))),
    row(half(text('mehrText', 'Zweiter Link (Text)')), half(urlField('mehrLink', 'Zweiter Link'))),
    bild('bild', 'Großes Foto unter dem Banner', {
      admin: { description: 'Optional. Am besten ein breites Querformat-Foto (mind. 2000 px breit).' },
    }),
    text('bildunterschrift', 'Bildunterschrift (alt)', { admin: { hidden: true } }),
    text('stempel', 'Stempel (alt)', { admin: { hidden: true } }),
  ],
}

export const LbIntro: Block = {
  slug: 'lbIntro',
  interfaceName: 'LbIntroBlock',
  labels: { singular: 'Begrüßung', plural: 'Begrüßungen' },
  fields: [
    anker('willkommen'),
    text('handschrift', 'Kleine Zeile über der Überschrift (wird nicht angezeigt)', { admin: { hidden: true } }),
    textarea('einleitung', 'Einleitung (groß)', { required: true }),
    textarea('text', 'Weiterer Text'),
    {
      name: 'zahlen',
      label: 'Zahlen-Kärtchen',
      type: 'array',
      maxRows: 4,
      admin: { components: { RowLabel: rowLabel(['zahl', 'text'], 'Kärtchen') } },
      fields: [row(half(text('zahl', 'Zahl', { required: true })), half(text('text', 'Beschriftung', { required: true })))],
    },
    row(half(text('buttonText', 'Link-Text')), half(urlField('buttonLink', 'Link'))),
    bild('foto', 'Großes Gruppenfoto', {
      admin: { description: 'Optional. Breites Querformat (21:9). Ohne Foto erscheint ein Platzhalter.' },
    }),
  ],
}

export const LbInfo: Block = {
  slug: 'lbInfo',
  interfaceName: 'LbInfoBlock',
  labels: { singular: 'Infos zum Zeltlager (Kacheln)', plural: 'Infos zum Zeltlager (Kacheln)' },
  fields: [
    anker('lager'),
    text('titel', 'Überschrift', { required: true, defaultValue: 'Das Wichtigste.' }),
    text('untertitel', 'Grauer Nachsatz', {
      defaultValue: 'Auf einen Blick.',
      admin: { description: 'Die Kacheln kommen aus „Zeltlager-Infos → Kacheln „Auf einen Blick““.' },
    }),
    {
      name: 'reiter',
      label: 'Themen',
      type: 'array',
      minRows: 0,
      maxRows: 5,
      admin: {
        description: `Ein Thema mit Preisen als Stichpunkten („Erstes Kind: 130 €“) wird ein eigener Abschnitt „Teilnehmerbeitrag“ mit großen Preisen und der Kontoverbindung. Andere Themen erscheinen als Kacheln unter „Auf einen Blick“. ${markHint}`,
        components: { RowLabel: rowLabel(['name', 'kurzinfo'], 'Thema') },
      },
      fields: [
        row(
          { ...text('name', 'Überschrift (z. B. „Teilnehmerbeitrag.“)', { required: true }), admin: { width: '40%' } } as Field,
          { ...text('kurzinfo', 'Grauer Nachsatz', { admin: { width: '35%' } }) } as Field,
          { ...iconField(), admin: { width: '25%', hidden: true } } as Field,
        ),
        text('sticker', 'Kleines Etikett (wird nicht angezeigt)', { admin: { hidden: true } }),
        textarea('text', 'Text', {
          required: true,
          admin: { description: 'Beim Teilnehmerbeitrag: die Zeile unter den Preisen. **Inklusive** wird so hervorgehoben.' },
        }),
        {
          name: 'punkte',
          label: 'Stichpunkte',
          type: 'array',
          labels: { singular: 'Stichpunkt', plural: 'Stichpunkte' },
          admin: { components: { RowLabel: rowLabel(['text'], 'Stichpunkt') } },
          fields: [text('text', 'Stichpunkt', { required: true })],
        },
        {
          name: 'kontoAnzeigen',
          label: 'Kontoverbindung anzeigen (aus den Zeltlager-Infos)',
          type: 'checkbox',
        },
        {
          name: 'zusatz',
          label: 'Zusätzliche Kachel neben der Kontoverbindung',
          type: 'group',
          admin: { description: 'Optional, z. B. „Finanzielle Hilfe – Geld soll kein Grund sein.“' },
          fields: [
            row(
              { ...text('label', 'Kleine Zeile', { admin: { width: '30%' } }) } as Field,
              { ...text('titel', 'Überschrift', { admin: { width: '70%' } }) } as Field,
            ),
            textarea('text', 'Text'),
          ],
        },
        {
          name: 'button',
          label: 'Button',
          type: 'radio',
          defaultValue: 'keiner',
          options: [
            { label: 'Kein Button', value: 'keiner' },
            { label: 'Zur Anmeldung (Link aus den Zeltlager-Infos)', value: 'anmeldung' },
            { label: 'Eigener Link', value: 'link' },
          ],
        },
        row(
          half(text('buttonText', 'Button-Text', { admin: { condition: (_, s) => s?.button && s.button !== 'keiner' } })),
          half(urlField('buttonLink', 'Button-Link', { admin: { condition: (_, s) => s?.button === 'link' } })),
        ),
      ],
    },
    row(
      half(text('blickButtonText', 'Link unter „Auf einen Blick“ (leer = keiner)')),
      half(urlField('blickButtonLink', 'Ziel', { defaultValue: '#fragen' })),
    ),
  ],
}

export const LbTeam: Block = {
  slug: 'lbTeam',
  interfaceName: 'LbTeamBlock',
  labels: { singular: 'Team', plural: 'Team' },
  fields: [
    anker('team'),
    text('titel', 'Überschrift', { required: true, defaultValue: 'Unsere tollen Teamer:innen' }),
    text('handschrift', 'Kleine Zeile über der Überschrift (wird nicht angezeigt)', { admin: { hidden: true } }),
    textarea('text', 'Einleitung'),
    bild('gruppenfoto', 'Gruppenfoto', { admin: { description: 'Optional: ein Foto vom ganzen Team über den Karten.' } }),
    {
      name: 'karten',
      label: 'Karten',
      type: 'array',
      maxRows: 6,
      admin: { components: { RowLabel: rowLabel(['titel'], 'Karte') } },
      fields: [
        row({ ...iconField({ defaultValue: 'kid' }), admin: { width: '30%' } } as Field, {
          ...text('titel', 'Titel', { required: true }),
          admin: { width: '70%' },
        } as Field),
        textarea('text', 'Text', { required: true }),
        text('handschrift', 'Kurze Überschrift (groß)', { admin: { description: 'z. B. „Alle mit Juleica.“' } }),
      ],
    },
  ],
}

export const LbTagesablauf: Block = {
  slug: 'lbTagesablauf',
  interfaceName: 'LbTagesablaufBlock',
  labels: { singular: 'Tagesablauf', plural: 'Tagesabläufe' },
  fields: [
    anker('tag'),
    text('titel', 'Überschrift', { required: true, defaultValue: 'Ein Tag im Lager' }),
    text('text', 'Einleitung'),
    {
      name: 'eintraege',
      label: 'Zeitstrahl',
      type: 'array',
      labels: { singular: 'Programmpunkt', plural: 'Programmpunkte' },
      admin: { components: { RowLabel: rowLabel(['zeit', 'titel'], 'Programmpunkt') } },
      fields: [
        row(
          { ...text('zeit', 'Uhrzeit', { required: true, admin: { description: 'z. B. „7:45“ oder „Abends“' } }), admin: { width: '25%' } } as Field,
          { ...text('titel', 'Titel', { required: true }), admin: { width: '45%' } } as Field,
          { ...iconField({ defaultValue: 'sun' }), admin: { width: '30%' } } as Field,
        ),
        text('text', 'Beschreibung'),
      ],
    },
    {
      name: 'notizen',
      label: 'Notizzettel daneben',
      type: 'array',
      maxRows: 3,
      admin: { components: { RowLabel: rowLabel(['titel'], 'Notiz') } },
      fields: [
        row(
          half(text('titel', 'Titel', { required: true })),
          {
            name: 'stil',
            label: 'Aussehen',
            type: 'select',
            defaultValue: 'gruen',
            options: [
              { label: 'Grüner Zettel mit Fahne', value: 'gruen' },
              { label: 'Weißer Zettel mit Telefon', value: 'weiss' },
            ],
            admin: { width: '50%' },
          },
        ),
        textarea('text', 'Text', { required: true }),
      ],
    },
  ],
}

export const LbPackliste: Block = {
  slug: 'lbPackliste',
  interfaceName: 'LbPacklisteBlock',
  labels: { singular: 'Packliste', plural: 'Packlisten' },
  fields: [
    anker('packliste'),
    text('handschrift', 'Kleine Zeile über der Überschrift (wird nicht angezeigt)', { admin: { hidden: true } }),
    text('titel', 'Überschrift', { required: true, defaultValue: 'Deine Packliste' }),
    textarea('text', 'Einleitung'),
    text('tipp', 'Tipp am Rand', { defaultValue: 'Tipp: Gepäck mit Namen beschriften!' }),
    {
      name: 'kategorien',
      label: 'Kategorien',
      type: 'array',
      admin: {
        description: 'Die Kinder können die Gegenstände abhaken. Der Fortschritt wird nur im eigenen Browser gespeichert.',
        components: { RowLabel: rowLabel(['name'], 'Kategorie') },
      },
      fields: [
        text('name', 'Name der Kategorie', { required: true }),
        {
          name: 'gegenstaende',
          label: 'Gegenstände',
          type: 'array',
          labels: { singular: 'Gegenstand', plural: 'Gegenstände' },
          admin: { components: { RowLabel: rowLabel(['name'], 'Gegenstand') } },
          fields: [text('name', 'Gegenstand', { required: true })],
        },
      ],
    },
    {
      name: 'dokumente',
      label: 'Dokumente zum Herunterladen',
      type: 'array',
      admin: {
        description: 'z. B. vollständige Packliste oder Gesundheitserklärung als PDF.',
        components: { RowLabel: rowLabel(['titel'], 'Dokument') },
      },
      fields: [
        row(half(text('titel', 'Titel', { required: true })), half(bild('datei', 'Datei (PDF)', { required: true }))),
      ],
    },
  ],
}

export const LbFaq: Block = {
  slug: 'lbFaq',
  interfaceName: 'LbFaqBlock',
  labels: { singular: 'Häufige Fragen', plural: 'Häufige Fragen' },
  fields: [
    anker('fragen'),
    text('titel', 'Überschrift', { required: true, defaultValue: 'Fragen, die Eltern oft stellen' }),
    text('handschrift', 'Kleine Zeile über der Überschrift (wird nicht angezeigt)', { admin: { hidden: true } }),
    {
      name: 'fragen',
      label: 'Fragen und Antworten',
      type: 'array',
      labels: { singular: 'Frage', plural: 'Fragen' },
      admin: { components: { RowLabel: rowLabel(['frage'], 'Frage') } },
      fields: [
        row(
          { ...text('frage', 'Frage', { required: true }), admin: { width: '70%' } } as Field,
          {
            ...text('thema', 'Thema', {
              admin: {
                width: '30%',
                description: 'z. B. „Anmeldung“ oder „Im Lager“. Daraus werden Filter-Knöpfe über den Fragen.',
              },
            }),
          } as Field,
        ),
        { name: 'antwort', label: 'Antwort', type: 'richText', required: true },
      ],
    },
  ],
}

export const LbKontakt: Block = {
  slug: 'lbKontakt',
  interfaceName: 'LbKontaktBlock',
  labels: { singular: 'Kontakt', plural: 'Kontakt' },
  fields: [
    anker('kontakt'),
    text('titel', 'Überschrift', { required: true, defaultValue: 'Kontakt.' }),
    textarea('text', 'Grauer Nachsatz'),
    {
      name: 'karten',
      label: 'Kontakt-Karten',
      type: 'array',
      maxRows: 3,
      admin: { components: { RowLabel: rowLabel(['rolle', 'name'], 'Kontakt') } },
      fields: [
        row(half(text('rolle', 'Rolle', { admin: { description: 'z. B. „Lagerleitung“' } })), half(text('name', 'Namen', { admin: { description: 'Erscheint klein unter der E-Mail-Adresse bzw. Telefonnummer.' } }))),
        textarea('details', 'Details', {
          admin: {
            description:
              'Die erste E-Mail-Adresse oder Telefonnummer erscheint groß. Alle anderen Zeilen stehen klein unten in der Karte.',
          },
        }),
        bild('foto', 'Foto (wird nicht angezeigt)', { admin: { hidden: true } }),
      ],
    },
    {
      name: 'kalender',
      label: 'Kalenderblatt',
      type: 'group',
      admin: { description: 'Das Datum kommt automatisch aus den Zeltlager-Infos (erster Lagertag).' },
      fields: [
        { name: 'anzeigen', label: 'Kalenderblatt anzeigen', type: 'checkbox', defaultValue: false },
        text('titel', 'Überschrift', { defaultValue: 'Abfahrt ins Lager' }),
        textarea('text', 'Text'),
      ],
    },
  ],
}

export const LbFotos: Block = {
  slug: 'lbFotos',
  interfaceName: 'LbFotosBlock',
  labels: { singular: 'Fotos', plural: 'Fotos' },
  fields: [
    anker('fotos'),
    text('handschrift', 'Kleine Zeile über der Überschrift (wird nicht angezeigt)', { admin: { hidden: true } }),
    text('titel', 'Überschrift', { required: true, defaultValue: 'Eindrücke aus dem Lager' }),
    textarea('text', 'Text'),
    {
      name: 'fotos',
      label: 'Fotos',
      type: 'array',
      admin: {
        description: 'Bitte nur Fotos verwenden, für die eine Einverständniserklärung der Eltern vorliegt.',
        components: { RowLabel: rowLabel(['unterschrift'], 'Foto') },
      },
      fields: [row(half(bild('bild', 'Foto', { required: true })), half(text('unterschrift', 'Bildunterschrift')))],
    },
  ],
}


export const LbText: Block = {
  slug: 'lbText',
  interfaceName: 'LbTextBlock',
  labels: { singular: 'Textabschnitt', plural: 'Textabschnitte' },
  fields: [
    anker('text'),
    text('handschrift', 'Kleine Zeile über der Überschrift (wird nicht angezeigt)', { admin: { hidden: true } }),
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
    {
      name: 'hintergrund',
      label: 'Hintergrund',
      type: 'select',
      admin: { hidden: true },
      defaultValue: 'weiss',
      options: [
        { label: 'Weiß', value: 'weiss' },
        { label: 'Hellgrau-grün', value: 'mist' },
      ],
    },
  ],
}

export const LbCountdown: Block = {
  slug: 'lbCountdown',
  interfaceName: 'LbCountdownBlock',
  labels: { singular: 'Countdown', plural: 'Countdowns' },
  fields: [
    text('vorher', 'Text davor', { defaultValue: 'Noch' }),
    text('nachher', 'Text danach', { defaultValue: 'bis zur Abfahrt ins Zeltlager!' }),
    text('waehrend', 'Text während des Lagers', { defaultValue: 'Das Zeltlager läuft gerade! Viele Grüße vom Zeltplatz.' }),
    text('danach', 'Text nach dem Lager', {
      defaultValue: 'Das war ein toller Sommer! Der nächste Termin folgt bald.',
      admin: { description: 'Das Datum kommt aus den Zeltlager-Infos (erster und letzter Lagertag).' },
    }),
  ],
}

export const LbTermine: Block = {
  slug: 'lbTermine',
  interfaceName: 'LbTermineBlock',
  labels: { singular: 'Wichtige Termine', plural: 'Wichtige Termine' },
  fields: [
    anker('termine'),
    text('handschrift', 'Kleine Zeile über der Überschrift (wird nicht angezeigt)', { admin: { hidden: true } }),
    text('titel', 'Überschrift', { required: true, defaultValue: 'Wichtige Termine' }),
    textarea('text', 'Einleitung'),
    {
      name: 'termine',
      label: 'Termine',
      type: 'array',
      labels: { singular: 'Termin', plural: 'Termine' },
      admin: {
        description: `Termine in zeitlicher Reihenfolge. Vergangene Termine werden automatisch abgeschwächt. ${markHint}`,
        components: { RowLabel: rowLabel(['titel'], 'Termin') },
      },
      fields: [
        row(
          {
            name: 'datum',
            label: 'Datum',
            type: 'date',
            admin: {
              width: '34%',
              date: { pickerAppearance: 'dayOnly', displayFormat: 'dd.MM.yyyy' },
              description: 'Leer lassen, wenn noch offen.',
            },
          },
          { ...text('uhrzeit', 'Uhrzeit / Zusatz'), admin: { width: '33%', description: 'z. B. „9 Uhr am Pfarrheim“' } } as Field,
          { ...text('ohneDatum', 'Text statt Datum'), admin: { width: '33%', description: 'z. B. „folgt“ (nur ohne Datum)' } } as Field,
        ),
        text('titel', 'Titel', { required: true }),
        textarea('text', 'Beschreibung', { admin: { rows: 2 } }),
      ],
    },
  ],
}

export const LbKarten: Block = {
  slug: 'lbKarten',
  interfaceName: 'LbKartenBlock',
  labels: { singular: 'Kärtchen / Aufkleber', plural: 'Kärtchen / Aufkleber' },
  fields: [
    anker('infos'),
    text('handschrift', 'Kleine Zeile über der Überschrift (wird nicht angezeigt)', { admin: { hidden: true } }),
    text('titel', 'Überschrift', { required: true }),
    textarea('text', 'Einleitung'),
    {
      name: 'darstellung',
      label: 'Darstellung',
      type: 'select',
      defaultValue: 'karten',
      options: [
        { label: 'Kärtchen mit Symbol und Text', value: 'karten' },
        { label: 'Bunte Aufkleber (nur Titel, kurz)', value: 'aufkleber' },
        { label: 'Notizbuch-Seite mit Tipps', value: 'tipps' },
      ],
    },
    {
      name: 'hintergrund',
      label: 'Hintergrund',
      type: 'select',
      admin: { hidden: true },
      defaultValue: 'weiss',
      options: [
        { label: 'Weiß', value: 'weiss' },
        { label: 'Hellgrau-grün', value: 'mist' },
      ],
    },
    {
      name: 'karten',
      label: 'Einträge',
      type: 'array',
      labels: { singular: 'Eintrag', plural: 'Einträge' },
      admin: { description: markHint, components: { RowLabel: rowLabel(['titel'], 'Eintrag') } },
      fields: [
        row({ ...iconField({ defaultValue: 'compass' }), admin: { width: '30%' } } as Field, {
          ...text('titel', 'Titel', { required: true }),
          admin: { width: '70%' },
        } as Field),
        textarea('text', 'Text', { admin: { condition: (data, s, { blockData }) => blockData?.darstellung !== 'aufkleber' } }),
      ],
    },
    row(half(text('buttonText', 'Button-Text')), half(urlField('buttonLink', 'Button-Link'))),
  ],
}

export const LbDownloads: Block = {
  slug: 'lbDownloads',
  interfaceName: 'LbDownloadsBlock',
  labels: { singular: 'Dokumente', plural: 'Dokumente' },
  fields: [
    anker('dokumente'),
    text('handschrift', 'Kleine Zeile über der Überschrift (wird nicht angezeigt)', { admin: { hidden: true } }),
    text('titel', 'Überschrift', { required: true, defaultValue: 'Dokumente zum Herunterladen' }),
    textarea('text', 'Einleitung'),
    {
      name: 'dokumente',
      label: 'Dokumente',
      type: 'array',
      labels: { singular: 'Dokument', plural: 'Dokumente' },
      admin: { components: { RowLabel: rowLabel(['titel'], 'Dokument') } },
      fields: [
        row(half(text('titel', 'Titel', { required: true })), half(bild('datei', 'Datei (PDF)', { admin: { description: 'Ohne Datei steht dort „folgt in Kürze“.' } }))),
        text('text', 'Kurze Beschreibung'),
      ],
    },
  ],
}

export const LbAufruf: Block = {
  slug: 'lbAufruf',
  interfaceName: 'LbAufrufBlock',
  labels: { singular: 'Aufruf zur Anmeldung', plural: 'Aufrufe' },
  fields: [
    text('handschrift', 'Kleine Zeile über der Überschrift (wird nicht angezeigt)', { admin: { hidden: true } }),
    text('titel', 'Überschrift', { required: true, defaultValue: 'Bist du diesen Sommer dabei?' }),
    textarea('text', 'Text', { admin: { description: markHint } }),
    row(
      half(text('buttonText', 'Button-Text', { defaultValue: 'Kind anmelden' })),
      half(text('zweiterText', 'Zweiter Button: Text', { defaultValue: 'Fragen? Schreib uns' })),
    ),
    urlField('zweiterLink', 'Zweiter Button: Ziel', { defaultValue: '#kontakt' }),
    {
      name: 'hinweisOhneLink',
      label: 'Text am Button, solange kein Anmelde-Link hinterlegt ist',
      type: 'text',
      defaultValue: 'Anmeldung öffnet bald',
    },
  ],
}

export const LbNeuigkeiten: Block = {
  slug: 'lbNeuigkeiten',
  interfaceName: 'LbNeuigkeitenBlock',
  labels: { singular: 'Neuigkeiten', plural: 'Neuigkeiten' },
  fields: [
    anker('neuigkeiten'),
    text('handschrift', 'Kleine Zeile über der Überschrift (wird nicht angezeigt)', { admin: { hidden: true } }),
    text('titel', 'Überschrift', { required: true, defaultValue: 'Neuigkeiten aus dem Lager' }),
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

export const LbFotoband: Block = {
  slug: 'lbFotoband',
  interfaceName: 'LbFotobandBlock',
  labels: { singular: 'Großes Foto mit Text', plural: 'Große Fotos mit Text' },
  fields: [
    anker('foto'),
    text('titel', 'Überschrift', { required: true }),
    textarea('text', 'Grauer Nachsatz'),
    bild('bild', 'Foto', { admin: { description: 'Querformat, mind. 2000 px breit. Ohne Foto erscheint eine dunkle Fläche mit Hinweis.' } }),
    text('platzhalter', 'Hinweis, solange kein Foto da ist', { defaultValue: 'Platzhalter für ein großes Foto' }),
  ],
}

export const LbSteckbrief: Block = {
  slug: 'lbSteckbrief',
  interfaceName: 'LbSteckbriefBlock',
  labels: { singular: 'Steckbrief (Fakten in Zeilen)', plural: 'Steckbriefe' },
  fields: [
    anker('steckbrief'),
    text('titel', 'Überschrift', { required: true, defaultValue: 'Steckbrief.' }),
    text('text', 'Grauer Nachsatz', { defaultValue: 'Das Zeltlager Syke in zehn Zeilen.' }),
    {
      name: 'zeilen',
      label: 'Zeilen',
      type: 'array',
      labels: { singular: 'Zeile', plural: 'Zeilen' },
      admin: {
        description: `Kurze, sachliche Fakten. Suchmaschinen und KI-Assistenten lesen diese Zeilen besonders gern. ${markHint}`,
        components: { RowLabel: rowLabel(['frage', 'antwort'], 'Zeile') },
      },
      fields: [
        row(
          { ...text('frage', 'Stichwort (z. B. „Wann“)', { required: true }), admin: { width: '30%' } } as Field,
          { ...textarea('antwort', 'Angabe', { required: true, admin: { rows: 2 } }), admin: { width: '70%', rows: 2 } } as Field,
        ),
      ],
    },
  ],
}

export const lagerbuchBlocks: Block[] = [
  LbHero,
  LbCountdown,
  LbIntro,
  LbInfo,
  LbTermine,
  LbKarten,
  LbTeam,
  LbTagesablauf,
  LbPackliste,
  LbFotos,
  LbFotoband,
  LbSteckbrief,
  LbNeuigkeiten,
  LbFaq,
  LbAufruf,
  LbDownloads,
  LbKontakt,
  LbText,
]
