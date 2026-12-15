import type { GlobalConfig } from 'payload'

import { text, urlField } from '@/fields/lagerbuch'
import { simpleLinks } from '@/fields/simpleLink'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Kopfbereich & Menü',
  admin: { group: 'Einstellungen' },
  access: {
    read: () => true,
  },
  fields: [
    simpleLinks('navItems', 'Hauptmenü (oberste, kleine Leiste)', { maxRows: 8 }),
    text('untertitel', 'Titel der Abschnittsleiste', {
      admin: {
        description:
          'Die Leiste unter dem Hauptmenü bleibt beim Scrollen stehen. Links steht dieser Titel (leer = „Zeltlager“ plus Lagerjahr), rechts die Abschnitts-Links und der Anmelde-Button.',
      },
    }),
    simpleLinks('kopfLinks', 'Links in der Abschnittsleiste', { maxRows: 6 }),
    {
      type: 'row',
      fields: [
        text('kontaktText', 'Zusätzlicher Link im Handy-Menü: Text (leer = keiner)', { admin: { width: '33%' } }),
        urlField('kontaktLink', 'Zusätzlicher Link: Ziel', { defaultValue: '/#kontakt', admin: { width: '33%' } }),
        text('anmeldeText', 'Anmelde-Button: Text', {
          defaultValue: 'Kind anmelden',
          admin: {
            width: '34%',
            description: 'Führt zum Anmeldeformular aus den Zeltlager-Infos, sonst zum Abschnitt „Anmelden“ am Ende der Startseite.',
          },
        }),
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
