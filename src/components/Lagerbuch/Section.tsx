import React from 'react'

import { Marked } from './Marked'

/** Hintergrund eines Abschnitts. Wird in RenderBlocks automatisch abwechselnd gesetzt. */
export type Tone = { alt?: boolean }

export const Section: React.FC<{
  id?: string | null
  alt?: boolean
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}> = ({ id, alt, className, style, children }) => (
  <section className={['band', alt ? 'alt' : '', className || ''].filter(Boolean).join(' ')} id={id || undefined} style={{ ...style }}>
    {children}
  </section>
)

/** Kurze Nachsätze stehen grau direkt hinter der Überschrift, längere Texte darunter. */
const SHORT = 90

/**
 * Überschrift im Stil „Aussage. Grauer Nachsatz.“
 * Die frühere kleine Zeile über der Überschrift (eyebrow) wird bewusst nicht mehr angezeigt.
 */
export const Head: React.FC<{
  eyebrow?: string | null
  title?: string | null
  lead?: string | null
  center?: boolean
  level?: 'h1' | 'h2'
  className?: string
  children?: React.ReactNode
}> = ({ title, lead, center = false, level = 'h2', className = '', children }) => {
  const H = level
  const inline = !!lead && lead.length <= SHORT && !lead.includes('\n')
  return (
    <div className={['head rv', center ? 'c' : '', className].filter(Boolean).join(' ')}>
      {title && (
        <H className={level === 'h1' ? 'hd h1' : 'hd'}>
          <Marked text={title} />
          {inline && (
            <>
              {' '}
              <span>
                <Marked text={lead!} />
              </span>
            </>
          )}
        </H>
      )}
      {lead && !inline && (
        <p className="lead">
          <Marked text={lead} />
        </p>
      )}
      {children}
    </div>
  )
}

/** Schlichter grauer Platzhalter, solange noch kein Foto hochgeladen ist. */
export const PhotoPlaceholder: React.FC<{ title: string; hint?: string; className?: string }> = ({
  title,
  hint,
  className = '',
}) => (
  <figure aria-label={`Platzhalter für ein Foto: ${title}`} className={`photo ph-img ${className}`} role="img">
    <figcaption>
      Foto: {title}
      {hint ? `, ${hint}` : ''}
    </figcaption>
  </figure>
)
