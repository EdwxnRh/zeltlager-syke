import type { GlobalConfig } from 'payload'

import { text, textarea } from '@/fields/lagerbuch'
import { rowLabel } from '@/fields/rowLabel'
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
    textarea('beschreibung', 'Text unter dem Logo'),
    {
      name: 'spalten',
      label: 'Link-Spalten',
      type: 'array',
      maxRows: 3,
      admin: { components: { RowLabel: rowLabel(['titel'], 'Spalte') } },
      fields: [text('titel', 'Überschrift', { required: true }), simpleLinks('links', 'Links', { maxRows: 6 })],
    },
    {
      type: 'row',
      fields: [
        text('copyright', 'Copyright-Zeile', { defaultValue: '© Zeltlager Syke', admin: { width: '50%' } }),
        text('handschrift', 'Handschriftlicher Gruß', { defaultValue: 'Bis bald am Lagerfeuer!', admin: { width: '50%' } }),
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
