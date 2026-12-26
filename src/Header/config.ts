import type { GlobalConfig } from 'payload'

import { text, urlField } from '@/fields/lagerbuch'
import { rowLabel } from '@/fields/rowLabel'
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
    simpleLinks('navItems', 'Menü oben (am Computer)', { maxRows: 6 }),
    {
      name: 'menue',
      label: 'Menü auf dem Handy',
      type: 'array',
      labels: { singular: 'Gruppe', plural: 'Gruppen' },
      admin: { initCollapsed: true, components: { RowLabel: rowLabel(['titel'], 'Gruppe') } },
      fields: [text('titel', 'Überschrift'), simpleLinks('links', 'Links')],
    },
    {
      type: 'row',
      fields: [
        text('leisteText', 'Zweiter Knopf in der Leiste unten (Handy)', { defaultValue: 'Fragen', admin: { width: '50%' } }),
        urlField('leisteLink', 'Ziel', { defaultValue: '/fragen', admin: { width: '50%' } }),
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
