'use client'
import { type RowLabelProps, useRowLabel } from '@payloadcms/ui'
import React from 'react'

/**
 * Zeigt im Admin statt „Zeile 01“ den Inhalt eines Feldes der Zeile an,
 * z. B. die Frage im FAQ oder die Uhrzeit im Tagesablauf.
 */
export const RowLabel: React.FC<RowLabelProps & { fields?: string[]; fallback?: string }> = ({
  fields = [],
  fallback = 'Eintrag',
}) => {
  const { data, rowNumber } = useRowLabel<Record<string, unknown>>()
  const parts = fields
    .map((f) => data?.[f])
    .filter((v): v is string | number => typeof v === 'string' || typeof v === 'number')
    .map((v) => String(v).replace(/==/g, ''))
  const num = rowNumber !== undefined ? rowNumber + 1 : ''
  return <div>{parts.length ? parts.join(' · ') : `${fallback} ${num}`}</div>
}
