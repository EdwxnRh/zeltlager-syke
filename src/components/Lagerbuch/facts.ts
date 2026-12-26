import type { Lager, LbFaqBlock } from '@/payload-types'
import { plain } from './Marked'

/**
 * Fakten für Suchmaschinen und KI-Assistenten (JSON-LD und /llms.txt).
 * Alles wird aus den Inhalten im Admin gelesen: Zeltlager-Infos, Seiten und Fragen.
 */

/** Text aus einem Richtext-Feld (Lexical), ohne Formatierung. */
export const lexicalText = (node: unknown): string => {
  if (!node || typeof node !== 'object') return ''
  const n = node as { text?: string; children?: unknown[]; root?: unknown; type?: string }
  if (n.root) return lexicalText(n.root)
  if (typeof n.text === 'string') return n.text
  const inner = (n.children || []).map(lexicalText).join('')
  return n.type === 'paragraph' || n.type === 'heading' || n.type === 'listitem' ? `${inner}\n` : inner
}

const clean = (t: string) => plain(t).replace(/\s+/g, ' ').trim()

/** Organisation hinter dem Zeltlager. Ändert sich praktisch nie. */
export const ORG = {
  name: 'Zeltlager Syke',
  alternateName: ['Kinderzeltlager Syke', 'Ferienlager St. Paulus Syke'],
  parent: 'St.-Paulus-Kirchengemeinde Syke',
  parentFull: 'katholischen St.-Paulus-Kirchengemeinde Syke (Pfarreiengemeinschaft Emmaus, Landkreis Diepholz, Niedersachsen)',
  street: 'Auf den Wührden 15',
  zip: '28857',
  city: 'Syke',
  region: 'Niedersachsen',
  sponsor: 'Bonifatiuswerk',
}

export type Faq = { q: string; a: string }

export const faqListe = (fragen: LbFaqBlock['fragen']): Faq[] =>
  (fragen || []).map((f) => ({ q: clean(f.frage), a: clean(lexicalText(f.antwort)) })).filter((f) => f.q && f.a)

export const faqJsonLd = (faq: Faq[]) =>
  faq.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }
    : null

const preisliste = ({ preise }: Lager) => [
  { label: 'erstes Kind', wert: preise.erstes },
  { label: 'zweites Kind', wert: preise.zweites },
  { label: 'ab dem dritten Kind', wert: preise.weitere },
]

const day = (d?: string | null) => (d ? d.slice(0, 10) : undefined)

/** Strukturierte Daten nach schema.org für die Startseite. */
export const jsonLd = (url: string, lager: Lager, description: string, title: string) => {
  const base = url.replace(/\/$/, '')
  const address = {
    '@type': 'PostalAddress',
    streetAddress: ORG.street,
    postalCode: ORG.zip,
    addressLocality: ORG.city,
    addressRegion: ORG.region,
    addressCountry: 'DE',
  }
  const org = {
    '@type': 'Organization',
    '@id': `${base}/#org`,
    name: ORG.name,
    alternateName: ORG.alternateName,
    url: `${base}/`,
    logo: `${base}/logo.png`,
    image: `${base}/og.jpg`,
    description: `Ehrenamtlich organisiertes Kinder- und Jugendzeltlager der ${ORG.parent}.`,
    address,
    parentOrganization: { '@type': 'Organization', name: ORG.parent, address },
    sponsor: { '@type': 'Organization', name: ORG.sponsor },
    areaServed: [
      { '@type': 'City', name: 'Syke' },
      { '@type': 'AdministrativeArea', name: 'Landkreis Diepholz' },
    ],
    email: lager.email,
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'Lagerleitung', email: lager.email, availableLanguage: 'de' }],
  }
  const graph: Record<string, unknown>[] = [
    org,
    {
      '@type': 'WebSite',
      '@id': `${base}/#web`,
      url: `${base}/`,
      name: ORG.name,
      inLanguage: 'de',
      publisher: { '@id': `${base}/#org` },
    },
    {
      '@type': 'WebPage',
      '@id': `${base}/#page`,
      url: `${base}/`,
      name: title,
      ...(description ? { description } : {}),
      isPartOf: { '@id': `${base}/#web` },
      about: { '@id': `${base}/#org` },
      inLanguage: 'de',
    },
  ]
  if (lager.beginn) {
    const ages = (lager.alter || '').match(/\d+/g)?.map(Number) || [8, 14]
    graph.push({
      '@type': 'Event',
      name: `Zeltlager Syke ${lager.jahr}`,
      ...(description ? { description } : {}),
      startDate: day(lager.beginn),
      endDate: day(lager.ende || lager.beginn),
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
        '@type': 'Place',
        name: 'Abfahrt am Pfarrheim St. Paulus Syke, Zeltplatz wird noch bekannt gegeben',
        address,
      },
      image: [`${base}/og.jpg`],
      url: `${base}/`,
      organizer: { '@id': `${base}/#org` },
      audience: { '@type': 'PeopleAudience', suggestedMinAge: ages[0], suggestedMaxAge: ages[1] ?? ages[0] },
      typicalAgeRange: `${ages[0]}-${ages[1] ?? ages[0]}`,
      inLanguage: 'de',
      isAccessibleForFree: false,
      // Vor dem Anmeldestart sind die Preise nur vorläufig und gehören nicht in die Suchergebnisse
      offers: (lager.anmeldeLink ? preisliste(lager) : []).map((p) => ({
        '@type': 'Offer',
        name: p.label,
        price: p.wert,
        priceCurrency: 'EUR',
        url: `${base}/anmeldung`,
        availability: 'https://schema.org/InStock',
      })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

const dateFmt = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' })
const dayOnly = new Intl.DateTimeFormat('de-DE', { day: 'numeric', timeZone: 'Europe/Berlin' })

/** Kurzinfos als Markdown für KI-Assistenten (https://llmstxt.org). */
export const llmsTxt = (
  url: string,
  lager: Lager,
  seiten: { slug?: string | null; title: string; text?: string | null }[],
  faq: Faq[],
) => {
  const base = url.replace(/\/$/, '')
  const lines: string[] = [
    '# Zeltlager Syke',
    '',
    `> Ehrenamtlich organisiertes Kinder- und Jugendzeltlager der ${ORG.parentFull}. Seit mehr als zwanzig Jahren jeden Sommer, offen für alle Kinder unabhängig von der Konfession.`,
    '',
  ]
  const facts2: string[] = []
  if (lager.beginn) {
    const a = new Date(lager.beginn)
    const b = new Date(lager.ende || lager.beginn)
    const tage = Math.round((b.getTime() - a.getTime()) / 86400000) + 1
    facts2.push(`- Termin: ${dayOnly.format(a)}. bis ${dateFmt.format(b)} (${tage} Tage)`)
  }
  if (lager.alter) facts2.push(`- Alter: ${clean(lager.alter)}`)
  facts2.push(`- Teilnehmerbeitrag${lager.anmeldeLink ? '' : ' (noch nicht bestätigt)'}: ${preisliste(lager).map((p) => `${p.wert} € ${p.label}`).join(', ')}`)
  facts2.push(lager.anmeldeLink ? `- Anmeldeformular: ${lager.anmeldeLink}` : '- Anmeldung: noch nicht offen, Interessierte schreiben eine E-Mail')
  facts2.push(`- E-Mail: ${lager.email}`)
  facts2.push(`- Postanschrift: ${ORG.parent}, ${ORG.street}, ${ORG.zip} ${ORG.city}`)
  if (facts2.length) lines.push(`## Zeltlager ${lager.jahr || ''} – Fakten`.trim(), '', ...facts2, '')

  if (faq.length) {
    lines.push('## Häufige Fragen', '')
    faq.forEach((f) => lines.push(`### ${f.q}`, '', f.a, ''))
  }
  lines.push(
    '## Seiten',
    '',
    ...seiten.map((s) => `- [${s.title}](${base}/${s.slug === 'home' ? '' : s.slug})${s.text ? `: ${clean(s.text)}` : ''}`),
    `- [Neuigkeiten](${base}/posts): Lagerberichte und Infos`,
    '',
  )
  return lines.join('\n')
}
