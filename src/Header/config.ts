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
    text('untertitel', 'Handschriftliche Zeile unter dem Logo', { defaultValue: 'seit über zwanzig Sommern' }),
    simpleLinks('kopfLinks', 'Kleine Links ganz oben rechts', { maxRows: 5 }),
    simpleLinks('navItems', 'Hauptmenü', { maxRows: 7 }),
    {
      type: 'row',
      fields: [
        text('kontaktText', 'Zweiter Button: Text', { defaultValue: 'Kontakt', admin: { width: '33%' } }),
        urlField('kontaktLink', 'Zweiter Button: Ziel', { defaultValue: '/#kontakt', admin: { width: '33%' } }),
        text('anmeldeText', 'Anmelde-Button: Text', {
          defaultValue: 'Kind anmelden',
          admin: {
            width: '34%',
            description: 'Führt zum Anmeldeformular aus den Zeltlager-Infos, sonst zum Abschnitt „Das Zeltlager“.',
          },
        }),
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
