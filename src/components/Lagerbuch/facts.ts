import type { Lager, Page } from '@/payload-types'
import { plain } from './Marked'

/**
 * Fakten für Suchmaschinen und KI-Assistenten (JSON-LD und /llms.txt).
 * Alles wird aus den Inhalten im Admin gelesen: Zeltlager-Infos, Steckbrief,
 * Teilnehmerbeitrag, Fragen und Kontakt auf der Startseite.
 */

type Block = NonNullable<Page['layout']>[number]
type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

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

export type HomeFacts = {
  email: string | null
  phone: string | null
  prices: { label: string; wert: string }[]
  priceNote: string
  faq: { q: string; a: string }[]
  spec: { k: string; v: string }[]
  description: string
}

const EMAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/
const PHONE = /(?:\+49|0)[\d\s/-]{6,}\d/

export const homeFacts = (layout: Page['layout'] | null | undefined, meta?: Page['meta'] | null): HomeFacts => {
  const blocks = layout || []
  const find = <T extends Block['blockType']>(t: T) => blocks.filter((b): b is Of<T> => b.blockType === t)

  const kontakt = find('lbKontakt').flatMap((b) => b.karten || [])
  const details = kontakt.map((k) => k.details || '').join('\n')
  const sos = kontakt.find((k) => /notf[aä]ll/i.test(k.rolle || ''))

  const info = find('lbInfo')[0]
  const priceTopic = (info?.reiter || []).find((r) => (r.punkte || []).length > 1 && (r.punkte || []).every((p) => /:\s*\d[\d.,]*\s*€/.test(p.text)))
  const prices = (priceTopic?.punkte || []).map((p) => {
    const m = p.text.match(/^(.+?):\s*(\d[\d.,]*)\s*€/)
    return { label: clean(m?.[1] || p.text), wert: m?.[2]?.replace(',', '.') || '' }
  })

  const faq = find('lbFaq')
    .flatMap((b) => b.fragen || [])
    .map((f) => ({ q: clean(f.frage), a: clean(lexicalText(f.antwort)) }))
    .filter((f) => f.q && f.a)

  const spec = find('lbSteckbrief')
    .flatMap((b) => b.zeilen || [])
    .map((z) => ({ k: clean(z.frage), v: clean(z.antwort) }))

  return {
    email: details.match(EMAIL)?.[0] || null,
    phone: (sos?.details || '').match(PHONE)?.[0] || null,
    prices,
    priceNote: clean(priceTopic?.text || ''),
    faq,
    spec,
    description: clean(meta?.description || ''),
  }
}

const day = (d?: string | null) => (d ? d.slice(0, 10) : undefined)

/** Strukturierte Daten nach schema.org für die Startseite. */
export const jsonLd = (url: string, lager: Lager | null, facts: HomeFacts, title: string) => {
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
    logo: `${base}/zeltlager-banner.svg`,
    image: `${base}/og.jpg`,
    description: `Ehrenamtlich organisiertes Kinder- und Jugendzeltlager der ${ORG.parent}.`,
    address,
    parentOrganization: { '@type': 'Organization', name: ORG.parent, address },
    sponsor: { '@type': 'Organization', name: ORG.sponsor },
    areaServed: [
      { '@type': 'City', name: 'Syke' },
      { '@type': 'AdministrativeArea', name: 'Landkreis Diepholz' },
    ],
    ...(facts.email
      ? {
          email: facts.email,
          contactPoint: [{ '@type': 'ContactPoint', contactType: 'Lagerleitung', email: facts.email, availableLanguage: 'de' }],
        }
      : {}),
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
      ...(facts.description ? { description: facts.description } : {}),
      isPartOf: { '@id': `${base}/#web` },
      about: { '@id': `${base}/#org` },
      inLanguage: 'de',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#steckbrief .spec', '#fragen .faq'] },
    },
  ]
  if (lager?.beginn) {
    const ages = (lager.alter || '').match(/\d+/g)?.map(Number) || [8, 14]
    graph.push({
      '@type': 'Event',
      name: `Zeltlager Syke ${lager.jahr}`,
      ...(facts.description ? { description: facts.description } : {}),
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
      ...(facts.prices.length
        ? {
            offers: facts.prices
              .filter((p) => p.wert)
              .map((p) => ({
                '@type': 'Offer',
                name: p.label,
                price: p.wert,
                priceCurrency: 'EUR',
                url: `${base}/#anmelden`,
                ...(lager.anmeldeLink ? { availability: 'https://schema.org/InStock' } : {}),
              })),
          }
        : {}),
    })
  }
  if (facts.faq.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: facts.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

const dateFmt = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' })
const dayOnly = new Intl.DateTimeFormat('de-DE', { day: 'numeric', timeZone: 'Europe/Berlin' })

/** Kurzinfos als Markdown für KI-Assistenten (https://llmstxt.org). */
export const llmsTxt = (url: string, lager: Lager | null, facts: HomeFacts) => {
  const base = url.replace(/\/$/, '')
  const lines: string[] = [
    '# Zeltlager Syke',
    '',
    `> Ehrenamtlich organisiertes Kinder- und Jugendzeltlager der ${ORG.parentFull}. Seit mehr als zwanzig Jahren jeden Sommer, offen für alle Kinder unabhängig von der Konfession.`,
    '',
  ]
  const facts2: string[] = []
  if (lager?.beginn) {
    const a = new Date(lager.beginn)
    const b = new Date(lager.ende || lager.beginn)
    const tage = Math.round((b.getTime() - a.getTime()) / 86400000) + 1
    facts2.push(`- Termin: ${dayOnly.format(a)}. bis ${dateFmt.format(b)} (${tage} Tage)`)
  }
  if (lager?.alter) facts2.push(`- Alter: ${clean(lager.alter)}`)
  facts.spec.forEach((s) => {
    if (!/^(wann|für wen)$/i.test(s.k)) facts2.push(`- ${s.k}: ${s.v}`)
  })
  if (!facts.spec.length && facts.prices.length) {
    facts2.push(`- Teilnehmerbeitrag: ${facts.prices.map((p) => `${p.wert} € ${p.label}`).join(', ')}`)
  }
  const has = (k: RegExp) => facts.spec.some((x) => k.test(x.k))
  if (lager?.anmeldeLink) facts2.push(`- Anmeldeformular: ${lager.anmeldeLink}`)
  else if (!has(/anmeldung/i)) facts2.push('- Anmeldung: Online-Formular, Link folgt auf der Website')
  if (facts.email && !has(/kontakt/i)) facts2.push(`- E-Mail: ${facts.email}`)
  facts2.push(`- Postanschrift: ${ORG.parent}, ${ORG.street}, ${ORG.zip} ${ORG.city}`)
  if (facts2.length) lines.push(`## Zeltlager ${lager?.jahr || ''} – Fakten`.trim(), '', ...facts2, '')

  if (facts.faq.length) {
    lines.push('## Häufige Fragen', '')
    facts.faq.forEach((f) => lines.push(`### ${f.q}`, '', f.a, ''))
  }
  lines.push(
    '## Seiten',
    '',
    `- [Startseite](${base}/): Überblick, Tagesablauf, Teilnehmerbeitrag, Packliste, Fragen, Kontakt`,
    `- [Steckbrief](${base}/#steckbrief): die wichtigsten Fakten in Zeilen`,
    `- [Fragen und Antworten](${base}/#fragen)`,
    `- [Neuigkeiten](${base}/posts): Lagerberichte und Infos`,
    `- [Impressum und Datenschutz](${base}/impressum-datenschutz)`,
    '',
  )
  return lines.join('\n')
}
