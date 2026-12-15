import React from 'react'

/**
 * Zeigt Text aus dem CMS an. Alles zwischen zwei Gleichheitszeichen (==so==)
 * wird gelb markiert, z. B. für noch offene Angaben. **So** wird Text fett
 * (in grauen Absätzen erscheint er dann dunkel).
 * Zeilenumbrüche aus mehrzeiligen Feldern bleiben erhalten.
 */
const inline = (line: string) =>
  line.split(/(==[^=]+==|\*\*[^*]+\*\*)/g).map((part, pi) => {
    if (part.length > 4 && part.startsWith('==') && part.endsWith('=='))
      return (
        <mark className="ph" key={pi}>
          {part.slice(2, -2)}
        </mark>
      )
    if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) return <b key={pi}>{inline(part.slice(2, -2))}</b>
    return <React.Fragment key={pi}>{part}</React.Fragment>
  })

export const Marked: React.FC<{ text?: string | null }> = ({ text }) => {
  if (!text) return null
  return (
    <>
      {text.split('\n').map((line, li) => (
        <React.Fragment key={li}>
          {li > 0 && <br />}
          {inline(line)}
        </React.Fragment>
      ))}
    </>
  )
}

/** Derselbe Text ohne Markierungen, z. B. für Suchmaschinen. */
export const plain = (text?: string | null) => (text || '').replace(/==|\*\*/g, '').replace(/\s*\n\s*/g, ' ').trim()
