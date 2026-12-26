import Link from 'next/link'
import React from 'react'

import { linkProps } from './links'

/**
 * Zeigt Text aus dem CMS an: ==so== wird gelb markiert (offene Angaben), **so** wird fett,
 * [so](/packliste) wird ein Link. Zeilenumbrüche bleiben erhalten.
 */
const LINK = /^\[([^\]]+)\]\(((?:\/|#|https?:|mailto:|tel:)[^)\s]*)\)$/

const inline = (line: string): React.ReactNode[] =>
  line.split(/(==[^=]+==|\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    if (part.length > 4 && part.startsWith('==') && part.endsWith('=='))
      return (
        <mark className="offen" key={i}>
          {part.slice(2, -2)}
        </mark>
      )
    if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) return <b key={i}>{inline(part.slice(2, -2))}</b>
    const link = part.match(LINK)
    if (link)
      return (
        <Link key={i} {...linkProps(link[2])}>
          {link[1]}
        </Link>
      )
    return <React.Fragment key={i}>{part}</React.Fragment>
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
export const plain = (text?: string | null) =>
  (text || '')
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
    .replace(/==|\*\*/g, '')
    .replace(/\s*\n\s*/g, ' ')
    .trim()
