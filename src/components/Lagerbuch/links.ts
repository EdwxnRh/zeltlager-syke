/**
 * Links aus dem CMS: "#abschnitt" wird zu "/#abschnitt", damit Menülinks auch
 * von Unterseiten aus zur Startseite springen.
 */
export const resolveHref = (url?: string | null): string => {
  if (!url) return '#'
  const u = url.trim()
  if (u.startsWith('#')) return `/${u}`
  return u
}

export const isExternal = (href: string) => /^https?:\/\//.test(href)

export const linkProps = (url?: string | null) => {
  const href = resolveHref(url)
  return isExternal(href) ? { href, target: '_blank', rel: 'noopener noreferrer' } : { href }
}

export const anmeldeHref = (anmeldeLink?: string | null) => anmeldeLink?.trim() || '/#anmelden'
