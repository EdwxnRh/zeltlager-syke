import { describe, expect, it } from 'vitest'

import { anmeldeLink, resolveHref, telHref } from '@/components/Lagerbuch/links'
import { plain } from '@/components/Lagerbuch/Marked'
import { norm, passt, woerter } from '@/components/Lagerbuch/suche'
import { aktuellerPunkt, lagerLaeuft, tageBis } from '@/components/Lagerbuch/zeit'
import { fuelle, werte } from '@/components/Lagerbuch/werte'
import { lagerData, startseite, unterseiten } from '@/endpoints/seed/lagerbuch-content'
import type { Lager } from '@/payload-types'

describe('Zeit', () => {
  const beginn = '2027-08-06T10:00:00.000Z'
  const ende = '2027-08-15T10:00:00.000Z'

  it('zählt Tage nach deutschem Kalender', () => {
    // 23:30 UTC ist in Deutschland schon der nächste Tag
    expect(tageBis(beginn, new Date('2027-08-04T23:30:00Z'))).toBe(1)
    expect(lagerLaeuft(beginn, ende, new Date('2027-08-05T21:59:00Z'))).toBe(false)
    expect(lagerLaeuft(beginn, ende, new Date('2027-08-05T22:01:00Z'))).toBe(true)
    expect(lagerLaeuft(beginn, ende, new Date('2027-08-15T22:01:00Z'))).toBe(false)
  })

  it('findet den laufenden Programmpunkt, nachts den vom Vorabend', () => {
    const ab = ['07:45', '12:30', '22:00']
    expect(aktuellerPunkt(ab, new Date('2027-08-07T05:45:00Z'))).toBe(0)
    expect(aktuellerPunkt(ab, new Date('2027-08-07T01:00:00Z'))).toBe(2)
  })
})

it('Suche findet Umlaute und Wortteile, kurze Wörter nur am Wortanfang', () => {
  const text = norm('Darf mein Kind ein Handy mitnehmen? Ausrüstung')
  expect(passt(text, woerter('ausrust'))).toBe(true)
  expect(passt(text, woerter('Rüstung'))).toBe(true)
  expect(passt(text, woerter('ind'))).toBe(false)
})

it('Links und Auszeichnungen', () => {
  expect(resolveHref('#termine')).toBe('/#termine')
  expect(telHref('0176 55055907')).toBe('tel:+4917655055907')
  expect(plain('==Folgt==, **siehe** [hier](/fragen)')).toBe('Folgt, siehe hier')
  const lager = { jahr: 2027, email: 'a@b.de' } as Lager
  expect(anmeldeLink(lager).href).toMatch(/^mailto:a@b\.de/)
  expect(anmeldeLink({ ...lager, anmeldeLink: 'https://x.de' }).label).toBe('Kind anmelden')
})

describe('Platzhalter aus den Zeltlager-Infos', () => {
  const lager = lagerData as Lager
  const w = werte(lager)

  it('setzt Eckdaten ein, auch großgeschrieben und in verschachtelten Inhalten', () => {
    expect(fuelle({ a: ['{Tage} Tage für Kinder von {alter}. Vom {zeitraum} {jahr}.'], n: 1 }, w)).toEqual({
      a: ['Zehn Tage für Kinder von 8 bis 14. Vom 6. bis 15. August 2027.'],
      n: 1,
    })
    expect(fuelle('{beginn_und_ende}, {ende_wochentag}, bis {absagefrist}', w)).toBe('6. und 15. August, Sonntag, bis 23. Juli')
    expect(fuelle('{zeltplatz} {unbekannt}', w)).toBe('==folgt== {unbekannt}')
    expect(fuelle('Alles drin.\n\n{beitragshinweis}', werte({ ...lager, beitragshinweis: '' }))).toBe('Alles drin.')
  })

  it('nennt beide Monate, wenn das Lager über den Monatswechsel geht', () => {
    const l = { ...lager, beginn: '2028-07-28T10:00:00.000Z', ende: '2028-08-06T10:00:00.000Z' }
    expect(werte(l).zeitraum).toBe('28. Juli bis 6. August')
  })

  it('Startinhalte enthalten nur bekannte Platzhalter und keine festen Eckdaten', () => {
    const roh = JSON.stringify([startseite({}), unterseiten({}, {})])
    expect(roh).not.toMatch(/202[0-9]|August|Juli|130 €|Rund 14|8 bis 14/)
    expect(JSON.stringify(fuelle([startseite({}), unterseiten({}, {})], w))).not.toMatch(/\{[A-Za-z_]+\}/)
  })
})
