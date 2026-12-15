import type { GlobalAfterChangeHook, GlobalConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

import { rowLabel } from '@/fields/rowLabel'
import { iconField, markHint, text, textarea } from '@/fields/lagerbuch'

const revalidateLager: GlobalAfterChangeHook = ({ doc, req: { payload, context } }) => {
  if (!context.disableRevalidate) {
    payload.logger.info('Revalidating Zeltlager-Infos')
    revalidateTag('global_lager', 'max')
    revalidatePath('/llms.txt')
  }
  return doc
}

/**
 * Zentrale Eckdaten des aktuellen Zeltlagers. Werden an mehreren Stellen der
 * Website verwendet (Stempel im Hero, "Auf einen Blick", Kalenderblatt, Konto).
 * So muss jedes Jahr nur hier aktualisiert werden.
 */
export const Lager: GlobalConfig = {
  slug: 'lager',
  label: 'Zeltlager-Infos',
  admin: {
    group: 'Einstellungen',
    description:
      'Die Eckdaten des nächsten Zeltlagers. Diese Angaben erscheinen an mehreren Stellen der Website und müssen nur hier geändert werden.',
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
          admin: { width: '25%' },
        },
        {
          name: 'beginn',
          label: 'Erster Lagertag',
          type: 'date',
          required: true,
          admin: { width: '25%', date: { pickerAppearance: 'dayOnly', displayFormat: 'dd.MM.yyyy' } },
        },
        {
          name: 'ende',
          label: 'Letzter Lagertag',
          type: 'date',
          required: true,
          admin: { width: '25%', date: { pickerAppearance: 'dayOnly', displayFormat: 'dd.MM.yyyy' } },
        },
        text('alter', 'Alter', { defaultValue: '8 bis 14 Jahre', admin: { width: '25%' } }),
      ],
    },
    text('anmeldeLink', 'Link zum Anmeldeformular', {
      admin: {
        description:
          'Adresse des Online-Anmeldeformulars (z. B. Google Formular). Leer lassen, solange die Anmeldung noch nicht offen ist: Dann führen die Anmelde-Buttons zum Abschnitt „Anmelden“ am Ende der Startseite.',
      },
    }),
    text('hinweisleiste', 'Hinweisleiste ganz oben', {
      admin: {
        description: `Optionaler kurzer Hinweis in der grünen Leiste über der Seite, z. B. „Anmeldung für 2027 ist offen!“. Leer lassen, um die Leiste auszublenden. ${markHint}`,
      },
    }),
    {
      name: 'aufEinenBlick',
      label: 'Kacheln „Auf einen Blick“',
      labels: { singular: 'Zeile', plural: 'Zeilen' },
      type: 'array',
      admin: {
        description: `Die Kacheln im Abschnitt „Das Wichtigste“. Die Kachel mit dem Kalender-Symbol wird groß und dunkelblau. Erste Zeile der Angabe = große Überschrift (kurze Zahlen wie „105 €“ erscheinen extra groß), weitere Zeilen = kleiner Text darunter. ${markHint}`,
        initCollapsed: true,
        components: { RowLabel: rowLabel(['bezeichnung', 'wert'], 'Zeile') },
      },
      fields: [
        {
          type: 'row',
          fields: [
            { ...iconField({ defaultValue: 'cal' }), label: 'Art (Kalender = große Kachel)', admin: { width: '30%' } } as never,
            text('bezeichnung', 'Bezeichnung', { required: true, admin: { width: '30%' } }),
            textarea('wert', 'Angabe', { required: true, admin: { width: '40%', rows: 2 } }),
          ],
        },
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
