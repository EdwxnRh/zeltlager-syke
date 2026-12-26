import type { Lager } from '@/payload-types'
import { telHref } from './links'
import { formatTag } from './zeit'

/**
 * Platzhalter wie {zeitraum} in den Texten aus dem Admin. Die Werte kommen aus den Zeltlager-Infos,
 * damit die Eckdaten jedes Jahr nur dort geändert werden. Großgeschrieben ({Tage}) beginnt auch der Wert groß.
 */
const ZAHLEN = ['null', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf']
const wochentag = new Intl.DateTimeFormat('de-DE', { weekday: 'long', timeZone: 'Europe/Berlin' })

const offen = (text = 'folgt') => `==${text}==`
const tag = (d?: string | null) => (d ? formatTag(d) : offen())

/** „6. bis 15. August“ oder „28. Juli bis 6. August“ */
const spanne = (von: string, wort: string, bis: string) => {
  const [t, monat] = von.split(' ')
  return `${bis.endsWith(` ${monat}`) ? t : von} ${wort} ${bis}`
}

export type Werte = Record<string, string>

export const werte = (l: Lager): Werte => {
  const beginn = tag(l.beginn)
  const ende = tag(l.ende)
  const tage = l.beginn && l.ende ? Math.round((Date.parse(l.ende) - Date.parse(l.beginn)) / 864e5) + 1 : 0
  const namen = (l.leitung || []).map((p) => p.name)
  return {
    jahr: String(l.jahr),
    vorjahr: String(l.jahr - 1),
    zeitraum: spanne(beginn, 'bis', ende),
    beginn_und_ende: spanne(beginn, 'und', ende),
    beginn,
    ende,
    beginn_wochentag: l.beginn ? wochentag.format(new Date(l.beginn)) : offen(),
    ende_wochentag: l.ende ? wochentag.format(new Date(l.ende)) : offen(),
    monat: beginn.split(' ')[1] || offen(),
    tage: ZAHLEN[tage] || String(tage),
    alter: (l.alter || '').replace(/\s*Jahren?$/, '') || offen(),
    team: l.team || offen(),
    leitung: namen.length ? new Intl.ListFormat('de').format(namen) : offen(),
    finanzhilfe: l.finanzhilfe || offen(),
    email: l.email,
    notfallnummer: l.notfallnummer || offen(),
    notfall_link: l.notfallnummer ? `[${l.notfallnummer}](${telHref(l.notfallnummer)})` : offen(),
    zeltplatz: l.zeltplatz || offen(),
    zeltplatz_vorjahr: l.zeltplatzVorjahr || offen(),
    postadresse: l.postadresse || offen(),
    abfahrtszeit: l.abfahrtszeit || offen('Uhrzeit folgt'),
    rueckkehrzeit: l.rueckkehrzeit || offen('Uhrzeit folgt'),
    anmeldestatus: l.anmeldeLink?.trim() ? 'Offen' : 'Noch nicht offen',
    anmeldestart: tag(l.anmeldestart),
    anmeldeschluss: tag(l.anmeldeschluss),
    absagefrist: l.beginn ? formatTag(new Date(Date.parse(l.beginn) - (l.absageTage ?? 14) * 864e5).toISOString()) : offen(),
    preis: `${l.preise?.erstes} €`,
    preis_zweites: `${l.preise?.zweites} €`,
    preis_weitere: `${l.preise?.weitere} €`,
    beitragshinweis: l.beitragshinweis || '',
    lagershop_preis: l.lagershopPreis || offen(),
  }
}

/** Setzt die Werte in alle Texte eines Dokuments ein. Unbekannte Platzhalter bleiben sichtbar stehen. */
export const fuelle = <T>(inhalt: T, w: Werte): T => {
  if (typeof inhalt === 'string') {
    if (!inhalt.includes('{')) return inhalt
    return inhalt
      .replace(/\{([A-Za-z_]+)\}/g, (ganz, name: string) => {
        const klein = name[0].toLowerCase() + name.slice(1)
        const wert = w[klein]
        if (wert === undefined) return ganz
        return klein === name ? wert : wert.charAt(0).toUpperCase() + wert.slice(1)
      })
      .replace(/\n+$/, '') as T
  }
  if (Array.isArray(inhalt)) return inhalt.map((x) => fuelle(x, w)) as T
  if (inhalt && typeof inhalt === 'object')
    return Object.fromEntries(Object.entries(inhalt).map(([k, v]) => [k, fuelle(v, w)])) as T
  return inhalt
}
