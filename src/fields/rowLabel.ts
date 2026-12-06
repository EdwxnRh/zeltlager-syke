/** Hilfsfunktion für lesbare Zeilentitel in Listen im Admin. */
export const rowLabel = (fields: string[], fallback: string) => ({
  path: '@/components/Lagerbuch/RowLabel#RowLabel',
  clientProps: { fields, fallback },
})
