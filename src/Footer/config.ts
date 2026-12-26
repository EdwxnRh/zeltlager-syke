import type { Field, GlobalConfig } from 'payload'

import { bild, text, textarea } from '@/fields/lagerbuch'
import { simpleLinks } from '@/fields/simpleLink'
import { revalidateFooter } from './hooks/revalidateFooter'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Fußbereich',
  admin: { group: 'Einstellungen' },
  access: {
    read: () => true,
  },
  fields: [
    text('titel', 'Überschrift', { defaultValue: 'Bis zum Sommer!' }),
    textarea('beschreibung', 'Text darunter'),
    textarea('anschrift', 'Anschrift'),
    simpleLinks('links', 'Links'),
    bild('bilder', 'Bilderstreifen', { hasMany: true, maxRows: 6 } as Partial<Field>),
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
