import type { Lager } from '@/payload-types'

/** Links aus dem CMS: "#abschnitt" wird zu "/#abschnitt" und springt so auch von Unterseiten zur Startseite. */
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

export type LinkData = { label: string; href: string; target?: string; rel?: string }

/** Der große Button: erst „Bescheid bekommen“ per E-Mail, mit Anmelde-Link dann „Kind anmelden“. */
export const anmeldeLink = (lager: Lager): LinkData =>
  lager.anmeldeLink?.trim()
    ? { label: lager.knopfOffen || 'Kind anmelden', ...linkProps(lager.anmeldeLink) }
    : {
        label: lager.knopfVorher || 'Bescheid bekommen',
        href: `mailto:${lager.email}?subject=${encodeURIComponent(`E-Mail-Verteiler Zeltlager ${lager.jahr}`)}`,
      }

/** „0176 123“ wird zu „tel:+49176123“. */
export const telHref = (nummer: string) => `tel:${nummer.replace(/[^\d+]/g, '').replace(/^0(?!0)/, '+49')}`
