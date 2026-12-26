/** Datumsrechnung in deutscher Zeit, egal wo Server oder Gerät stehen. */
const tz = { timeZone: 'Europe/Berlin' } as const
const ymd = new Intl.DateTimeFormat('en-CA', tz)
const tagMonat = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', ...tz })
const uhr = new Intl.DateTimeFormat('de-DE', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', ...tz })

const tagNr = (d: Date | string) => Date.parse(ymd.format(new Date(d))) / 864e5

export const formatTag = (d: string) => tagMonat.format(new Date(d))
export const tageBis = (d: string, jetzt = new Date()) => tagNr(d) - tagNr(jetzt)
export const lagerLaeuft = (beginn: string, ende: string, jetzt = new Date()) =>
  tageBis(beginn, jetzt) <= 0 && tageBis(ende, jetzt) >= 0

export const minuten = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/** Index des laufenden Programmpunkts. Vor dem ersten Punkt gilt noch der letzte vom Vorabend. */
export const aktuellerPunkt = (ab: string[], jetzt = new Date()) => {
  const m = minuten(uhr.format(jetzt))
  const i = ab.findLastIndex((x) => minuten(x) <= m)
  return i < 0 ? ab.length - 1 : i
}
