import React from 'react'

/**
 * Zeigt Text aus dem CMS an. Alles zwischen zwei Gleichheitszeichen (==so==)
 * wird wie im Entwurf gelb markiert, z. B. für noch offene Angaben.
 * Zeilenumbrüche aus mehrzeiligen Feldern bleiben erhalten.
 */
export const Marked: React.FC<{ text?: string | null }> = ({ text }) => {
  if (!text) return null
  const lines = text.split('\n')
  return (
    <>
      {lines.map((line, li) => (
        <React.Fragment key={li}>
          {li > 0 && <br />}
          {line.split(/(==[^=]+==)/g).map((part, pi) =>
            part.startsWith('==') && part.endsWith('==') && part.length > 4 ? (
              <mark className="ph" key={pi}>
                {part.slice(2, -2)}
              </mark>
            ) : (
              <React.Fragment key={pi}>{part}</React.Fragment>
            ),
          )}
        </React.Fragment>
      ))}
    </>
  )
}
