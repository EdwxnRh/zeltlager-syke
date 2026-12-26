import type { GlobalAfterChangeHook, GlobalConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

import { markHint, text } from '@/fields/lagerbuch'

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
    {
      type: 'row',
      fields: [
        text('email', 'E-Mail-Adresse der Leitung', { required: true, defaultValue: 'leitung@zeltlager-syke.de', admin: { width: '50%' } }),
        text('notfallnummer', 'Notfallnummer während des Lagers', { admin: { width: '50%' } }),
      ],
    },
    text('anmeldeLink', 'Link zum Anmeldeformular', {
      admin: {
        description:
          'Adresse des Online-Anmeldeformulars. Leer lassen, solange die Anmeldung noch nicht offen ist: Dann öffnen die großen Buttons eine E-Mail an die Leitung.',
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
