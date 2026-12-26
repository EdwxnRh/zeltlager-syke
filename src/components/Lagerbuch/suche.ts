export const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss')

export const woerter = (s: string) =>
  norm(s)
    .split(/\s+/)
    .filter((x) => x.length > 1)

/** Lange Suchwörter dürfen mitten im Wort stehen, kurze nur am Wortanfang. `text` muss schon normalisiert sein. */
export const passt = (text: string, w: string[]) =>
  w.every((x) => (x.length > 3 ? text.includes(x) : ` ${text.replace(/[^a-z0-9]+/g, ' ')}`.includes(` ${x}`)))
