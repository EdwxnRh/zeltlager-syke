import type { Field, GlobalConfig } from 'payload'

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
    simpleLinks('navItems', 'Menü (höchstens 5 Links, auf dem Handy im Menü-Button)', { maxRows: 5 }),
    // Früher eine zweite, klebende Leiste. Nicht mehr angezeigt, Felder bleiben für die Datenbank.
    text('untertitel', 'Titel der Abschnittsleiste (nicht mehr genutzt)', { admin: { hidden: true } }),
    { ...simpleLinks('kopfLinks', 'Links in der Abschnittsleiste (nicht mehr genutzt)'), admin: { hidden: true } } as Field,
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
