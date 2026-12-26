import { describe, expect, it } from 'vitest'

import { anmeldeLink, resolveHref, telHref } from '@/components/Lagerbuch/links'
import { plain } from '@/components/Lagerbuch/Marked'
import { norm, passt, woerter } from '@/components/Lagerbuch/suche'
import { aktuellerPunkt, lagerLaeuft, tageBis } from '@/components/Lagerbuch/zeit'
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
  expect(resolveHref('#plan')).toBe('/#plan')
  expect(telHref('0176 55055907')).toBe('tel:+4917655055907')
  expect(plain('==Folgt==, **siehe** [hier](/fragen)')).toBe('Folgt, siehe hier')
  const lager = { jahr: 2027, email: 'a@b.de' } as Lager
  expect(anmeldeLink(lager).href).toMatch(/^mailto:a@b\.de/)
  expect(anmeldeLink({ ...lager, anmeldeLink: 'https://x.de' }).label).toBe('Kind anmelden')
})
