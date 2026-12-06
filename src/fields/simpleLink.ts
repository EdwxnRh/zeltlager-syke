import type { Field } from 'payload'

import { rowLabel } from './rowLabel'
import { text, urlField } from './lagerbuch'

/** Liste aus einfachen Links (Beschriftung + Ziel), z. B. fürs Menü. */
export const simpleLinks = (name: string, label: string, extra: { maxRows?: number; description?: string } = {}): Field => ({
  name,
  label,
  type: 'array',
  maxRows: extra.maxRows,
  labels: { singular: 'Link', plural: 'Links' },
  admin: {
    description: extra.description,
    initCollapsed: true,
    components: { RowLabel: rowLabel(['label', 'url'], 'Link') },
  },
  fields: [
    {
      type: 'row',
      fields: [
        text('label', 'Beschriftung', { required: true, admin: { width: '40%' } }),
        urlField('url', 'Ziel', { admin: { width: '60%' } }),
      ],
    },
  ],
})
