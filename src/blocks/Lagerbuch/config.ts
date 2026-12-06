import type { Block, Field } from 'payload'
import { HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'

import { iconField, markHint, text, textarea, urlField } from '@/fields/lagerbuch'
import { rowLabel } from '@/fields/rowLabel'

/**
 * Die Abschnitte der Startseite im Lagerbuch-Design.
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
    text('titel', 'Überschrift', { required: true, defaultValue: 'Unser Zeltlager im Überblick' }),
    text('handschrift', 'Handschriftliche Zeile', {
      defaultValue: 'zehn Tage Natur, Abenteuer und Freundschaft',
    }),
    row(half(text('buttonText', 'Button-Text')), half(urlField('buttonLink', 'Button-Link'))),
    bild('bild', 'Titelfoto', {
      admin: {
        description:
          'Optional. Ohne Foto wird die gezeichnete Lagerszene angezeigt. Am besten ein breites Querformat-Foto (mind. 2000 px breit).',
      },
    }),
    text('bildunterschrift', 'Kleiner Zettel auf dem Bild', {
      admin: { description: 'Optional, z. B. „Sommer 2026 in Langwege“.' },
    }),
    text('stempel', 'Text im drehenden Stempel', {
      admin: {
        description:
          'Leer lassen für den automatischen Text „Zeltlager Syke • 8 bis 14 Jahre • Sommer 2027 •“ (aus den Zeltlager-Infos).',
      },
    }),
  ],
}

export const LbIntro: Block = {
  slug: 'lbIntro',
  interfaceName: 'LbIntroBlock',
  labels: { singular: 'Begrüßung', plural: 'Begrüßungen' },
  fields: [
    anker('willkommen'),
    text('handschrift', 'Große handschriftliche Zeile', { defaultValue: 'Dein Sommer beginnt im Zelt.' }),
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
    row(half(text('buttonText', 'Button-Text')), half(urlField('buttonLink', 'Button-Link'))),
  ],
}

export const LbInfo: Block = {
  slug: 'lbInfo',
  interfaceName: 'LbInfoBlock',
  labels: { singular: 'Infos zum Zeltlager (Reiter)', plural: 'Infos zum Zeltlager (Reiter)' },
  fields: [
    anker('lager'),
    text('titel', 'Überschrift', { required: true, defaultValue: 'Das Zeltlager 2027' }),
    text('untertitel', 'Untertitel', { defaultValue: 'Alles Wichtige für Eltern auf einen Blick. Wählen Sie ein Thema:' }),
    {
      name: 'reiter',
      label: 'Reiter',
      type: 'array',
      minRows: 1,
      maxRows: 5,
      admin: {
        description: `Jeder Reiter ist ein Thema (z. B. Termin, Beitrag, Anmeldung). ${markHint}`,
        components: { RowLabel: rowLabel(['name', 'kurzinfo'], 'Reiter') },
      },
      fields: [
        row(
          { ...text('name', 'Name des Reiters', { required: true }), admin: { width: '40%' } } as Field,
          { ...text('kurzinfo', 'Kurzinfo darunter', { admin: { width: '35%' } }) } as Field,
          { ...iconField(), admin: { width: '25%' } } as Field,
        ),
        text('sticker', 'Aufkleber neben der Überschrift', { admin: { description: 'z. B. „Schon vormerken!“' } }),
        textarea('text', 'Text', { required: true }),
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
      half(text('blickButtonText', 'Button unter „Auf einen Blick“', { defaultValue: 'Alle Fragen und Antworten' })),
      half(urlField('blickButtonLink', 'Link dazu', { defaultValue: '#fragen' })),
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
    text('handschrift', 'Handschriftliche Notiz', { defaultValue: 'das Herzstück vom Lager' }),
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
        text('handschrift', 'Handschriftliche Zeile'),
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
    text('handschrift', 'Handschriftliche Zeile', { defaultValue: 'Für dich zum Abhaken' }),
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
    text('handschrift', 'Handschriftliche Notiz', { defaultValue: 'noch Fragen? Schreib uns!' }),
    {
      name: 'fragen',
      label: 'Fragen und Antworten',
      type: 'array',
      labels: { singular: 'Frage', plural: 'Fragen' },
      admin: { components: { RowLabel: rowLabel(['frage'], 'Frage') } },
      fields: [
        text('frage', 'Frage', { required: true }),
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
    text('titel', 'Überschrift', { required: true, defaultValue: 'Sprechen Sie uns an' }),
    textarea('text', 'Einleitung'),
    {
      name: 'karten',
      label: 'Kontakt-Karten',
      type: 'array',
      maxRows: 3,
      admin: { components: { RowLabel: rowLabel(['rolle', 'name'], 'Kontakt') } },
      fields: [
        row(half(text('rolle', 'Rolle (handschriftlich)', { admin: { description: 'z. B. „Lagerleitung“' } })), half(text('name', 'Name / Titel', { required: true }))),
        textarea('details', 'Details', {
          admin: {
            description: 'Jede Zeile wird eine eigene Zeile. E-Mail-Adressen und Telefonnummern werden automatisch anklickbar.',
          },
        }),
        bild('foto', 'Foto', { admin: { description: 'Optional, sonst wird ein gezeichneter Platzhalter gezeigt.' } }),
      ],
    },
    {
      name: 'kalender',
      label: 'Kalenderblatt (Koralle)',
      type: 'group',
      admin: { description: 'Das Datum kommt automatisch aus den Zeltlager-Infos (erster Lagertag).' },
      fields: [
        { name: 'anzeigen', label: 'Kalenderblatt anzeigen', type: 'checkbox', defaultValue: true },
        text('titel', 'Handschriftliche Zeile', { defaultValue: 'Abfahrt ins Lager' }),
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
    text('handschrift', 'Handschriftliche Zeile', { defaultValue: 'so war es letzten Sommer' }),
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
      fields: [row(half(bild('bild', 'Foto', { required: true })), half(text('unterschrift', 'Handschriftliche Bildunterschrift')))],
    },
  ],
}


export const LbText: Block = {
  slug: 'lbText',
  interfaceName: 'LbTextBlock',
  labels: { singular: 'Textabschnitt', plural: 'Textabschnitte' },
  fields: [
    anker('text'),
    text('handschrift', 'Handschriftliche Zeile'),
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
      defaultValue: 'weiss',
      options: [
        { label: 'Weiß', value: 'weiss' },
        { label: 'Hellgrau-grün', value: 'mist' },
      ],
    },
  ],
}

export const lagerbuchBlocks: Block[] = [
  LbHero,
  LbIntro,
  LbInfo,
  LbTeam,
  LbTagesablauf,
  LbPackliste,
  LbFotos,
  LbFaq,
  LbKontakt,
  LbText,
]
