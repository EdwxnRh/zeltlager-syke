import type { Field, GroupField, SelectField, TextField, TextareaField } from 'payload'

const symbole: Record<string, string> = {
  uhr: 'Uhr',
  team: 'Zwei Teamer:innen',
  heimweh: 'Zelt mit Herz',
  muenzen: 'Münzen',
  rucksack: 'Rucksack',
  frage: 'Fragezeichen',
  erstehilfe: 'Sanitätszelt',
  rettungsring: 'Rettungsring',
  medizin: 'Medikamente',
  telefon: 'Telefon',
  gespraech: 'Sprechblasen',
  brief: 'Brief',
  zeltkind: 'Kind im Zelt',
  besuch: 'Gelbe Fahne',
  fahne: 'Rote Fahne',
  anhaenger: 'Namensschild',
  formular: 'Formular',
  bus: 'Bus',
  pfarrheim: 'Pfarrheim',
  absage: 'Absage',
  hilfe: 'Herz mit Händen',
  wegweiser: 'Wegweiser',
  kochtopf: 'Kochtopf',
  kalender: 'Kalender',
  geschenk: 'Geschenk',
  lagershop: 'Lagershop',
}

/** Auswahlfeld für die gezeichneten Symbole. */
export const symbolField = (): SelectField => ({
  name: 'symbol',
  type: 'select',
  label: 'Symbol',
  options: Object.entries(symbole).map(([value, label]) => ({ label, value })),
})

export const markHint =
  'Tipp: ==Text== wird gelb markiert (für offene Angaben), **Text** wird fett, [Text](/packliste) wird ein Link. {zeitraum}, {preis} und mehr füllen sich aus den Zeltlager-Infos.'

export const text = (name: string, label: string, extra: Partial<TextField> = {}): TextField =>
  ({ name, label, type: 'text', ...extra }) as TextField

export const textarea = (name: string, label: string, extra: Partial<TextareaField> = {}): TextareaField =>
  ({ name, label, type: 'textarea', ...extra }) as TextareaField

/** Einfaches Link-Feld: eine Unterseite wie "/packliste" oder eine volle Adresse. */
export const urlField = (name: string, label: string, extra: Partial<TextField> = {}): TextField =>
  text(name, label, {
    ...extra,
    admin: {
      description: 'Unterseite (z. B. /packliste), E-Mail (mailto:…) oder volle Adresse (https://…).',
      ...(extra.admin || {}),
    },
  })

export const bild = (name = 'bild', label = 'Bild', extra: Partial<Field> = {}): Field =>
  ({ name, label, type: 'upload', relationTo: 'media', ...extra }) as Field

/** Button: führt zur Anmeldung (Text und Ziel stehen in den Zeltlager-Infos) oder zu einem eigenen Link. */
export const knopf = (): GroupField => ({
  name: 'knopf',
  label: 'Button',
  type: 'group',
  fields: [
    {
      name: 'art',
      label: 'Art',
      type: 'select',
      defaultValue: 'keiner',
      options: [
        { label: 'Kein Button', value: 'keiner' },
        { label: 'Anmeldung (aus den Zeltlager-Infos)', value: 'anmeldung' },
        { label: 'Eigener Link', value: 'link' },
      ],
    },
    {
      type: 'row',
      admin: { condition: (_, s) => s?.art === 'link' },
      fields: [text('text', 'Text', { admin: { width: '40%' } }), urlField('link', 'Ziel', { admin: { width: '60%' } })],
    },
  ],
})
