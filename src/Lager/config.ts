import type { GlobalAfterChangeHook, GlobalConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

import { bild, markHint, text } from '@/fields/lagerbuch'

const revalidateLager: GlobalAfterChangeHook = ({ doc, req: { payload, context } }) => {
  if (!context.disableRevalidate) {
    payload.logger.info('Revalidating Zeltlager-Infos')
    revalidateTag('global_lager', { expire: 0 })
    revalidatePath('/llms.txt')
  }
  return doc
}

/**
 * Zentrale Eckdaten des aktuellen Zeltlagers. Werden an mehreren Stellen der
 * Website verwendet (Countdown, Anmelde-Buttons, Beitragsrechner, Notfallnummer, Konto).
 * So muss jedes Jahr nur hier aktualisiert werden.
 */
export const Lager: GlobalConfig = {
  slug: 'lager',
  label: 'Zeltlager-Infos',
  admin: {
    group: 'Einstellungen',
    description:
      'Die Eckdaten des nächsten Zeltlagers. Diese Angaben müssen nur hier geändert werden. In allen Texten der Seiten, im Menü und in der Fußzeile lassen sie sich als Platzhalter in geschweiften Klammern einsetzen, z. B. {zeitraum}. Welche es gibt, steht unter den Feldern. Leere Angaben erscheinen gelb als „folgt“.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'jahr',
          label: 'Lagerjahr',
          type: 'number',
          required: true,
          defaultValue: 2027,
          admin: { width: '25%', description: '{jahr}, {vorjahr}' },
        },
        {
          name: 'beginn',
          label: 'Erster Lagertag',
          type: 'date',
          required: true,
          admin: { width: '25%', date: { pickerAppearance: 'dayOnly', displayFormat: 'dd.MM.yyyy' }, description: '{beginn}, {beginn_wochentag}, {monat}' },
        },
        {
          name: 'ende',
          label: 'Letzter Lagertag',
          type: 'date',
          required: true,
          admin: { width: '25%', date: { pickerAppearance: 'dayOnly', displayFormat: 'dd.MM.yyyy' }, description: '{ende}, {ende_wochentag}. Beides zusammen: {zeitraum}, {beginn_und_ende}, {tage}' },
        },
        text('alter', 'Alter', { defaultValue: '8 bis 14 Jahre', admin: { width: '25%', description: '{alter} ergibt „8 bis 14“' } }),
      ],
    },
    {
      type: 'row',
      fields: [
        text('email', 'E-Mail-Adresse der Leitung', { required: true, defaultValue: 'leitung@zeltlager-syke.de', admin: { width: '50%', description: '{email}' } }),
        text('notfallnummer', 'Notfallnummer während des Lagers', { admin: { width: '50%', description: '{notfallnummer}, zum Antippen {notfall_link}' } }),
      ],
    },
    {
      name: 'leitung',
      label: 'Lagerleitung',
      labels: { singular: 'Person', plural: 'Personen' },
      type: 'array',
      admin: { description: '{leitung} ergibt alle Namen hintereinander. Der Abschnitt „Ansprechpartner“ zeigt diese Personen mit Foto.' },
      fields: [
        {
          type: 'row',
          fields: [
            text('name', 'Name', { required: true, admin: { width: '50%' } }),
            bild('foto', 'Foto', { admin: { width: '50%', description: 'Ohne Foto erscheinen die Initialen.' } }),
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        text('team', 'Größe des Teams', { admin: { width: '50%', description: '{team}, z. B. „Rund 14“' } }),
        text('finanzhilfe', 'Ansprechperson für finanzielle Hilfe', { admin: { width: '50%', description: '{finanzhilfe}' } }),
      ],
    },
    {
      type: 'row',
      fields: [
        text('zeltplatz', 'Zeltplatz', { admin: { width: '50%', description: '{zeltplatz}, z. B. „Langwege bei Dinklage“' } }),
        text('zeltplatzVorjahr', 'Zeltplatz im Vorjahr', { admin: { width: '50%', description: '{zeltplatz_vorjahr}' } }),
        text('postadresse', 'Postadresse des Lagers', { admin: { width: '50%', description: '{postadresse}' } }),
        text('abfahrtszeit', 'Uhrzeit der Abfahrt', { admin: { width: '25%', description: '{abfahrtszeit}, z. B. „10 Uhr“' } }),
        text('rueckkehrzeit', 'Uhrzeit der Rückkehr', { admin: { width: '25%', description: '{rueckkehrzeit}' } }),
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'anmeldestart',
          label: 'Anmeldung öffnet',
          type: 'date',
          admin: { width: '33%', date: { pickerAppearance: 'dayOnly', displayFormat: 'dd.MM.yyyy' }, description: '{anmeldestart}' },
        },
        {
          name: 'anmeldeschluss',
          label: 'Anmeldeschluss',
          type: 'date',
          admin: { width: '33%', date: { pickerAppearance: 'dayOnly', displayFormat: 'dd.MM.yyyy' }, description: '{anmeldeschluss}' },
        },
        {
          name: 'absageTage',
          label: 'Kostenfrei absagen bis … Tage vor Beginn',
          type: 'number',
          min: 0,
          defaultValue: 14,
          admin: { width: '34%', description: '{absagefrist} ergibt das Datum' },
        },
      ],
    },
    text('anmeldeLink', 'Link zum Anmeldeformular', {
      admin: {
        description:
          'Adresse des Online-Anmeldeformulars. Leer lassen, solange die Anmeldung noch nicht offen ist: Dann öffnen die großen Buttons eine E-Mail an die Leitung. {anmeldestatus} ergibt „Offen“ oder „Noch nicht offen“.',
      },
    }),
    {
      type: 'row',
      fields: [
        text('knopfVorher', 'Button, solange die Anmeldung zu ist', { defaultValue: 'Bescheid bekommen', admin: { width: '50%' } }),
        text('knopfOffen', 'Button, sobald der Link eingetragen ist', { defaultValue: 'Kind anmelden', admin: { width: '50%' } }),
      ],
    },
    text('hinweisleiste', 'Hinweisleiste ganz oben', {
      admin: {
        description: `Optionaler kurzer Hinweis über der Seite. Leer lassen, um die Leiste auszublenden. Während des Lagers erscheint dort von selbst der Link zur Notfallnummer. ${markHint}`,
      },
    }),
    {
      name: 'preise',
      label: 'Teilnehmerbeitrag in Euro',
      type: 'group',
      admin: { description: '{preis}, {preis_zweites}, {preis_weitere}' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'erstes', label: 'Erstes Kind', type: 'number', min: 0, required: true, defaultValue: 130, admin: { width: '33%' } },
            { name: 'zweites', label: 'Zweites Kind', type: 'number', min: 0, required: true, defaultValue: 120, admin: { width: '33%' } },
            { name: 'weitere', label: 'Ab dem dritten Kind', type: 'number', min: 0, required: true, defaultValue: 105, admin: { width: '34%' } },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        text('beitragshinweis', 'Hinweis zum Beitrag', {
          admin: { width: '50%', description: '{beitragshinweis}. Leer lassen, sobald der Beitrag feststeht.' },
        }),
        text('lagershopPreis', 'Preis für Süßigkeiten im Lagershop', { admin: { width: '50%', description: '{lagershop_preis}' } }),
      ],
    },
    {
      name: 'konto',
      label: 'Kontoverbindung für den Teilnehmerbeitrag',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            text('iban', 'IBAN', { admin: { width: '50%' } }),
            text('verwendungszweck', 'Verwendungszweck', {
              defaultValue: 'Name des Kindes / der Kinder',
              admin: { width: '50%' },
            }),
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateLager],
  },
}
