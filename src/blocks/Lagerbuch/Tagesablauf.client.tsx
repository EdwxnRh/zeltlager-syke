'use client'
import React, { useCallback, useEffect, useRef, useState } from 'react'

/** Waagerecht wischbare Galerie mit Vor/Zurück-Knöpfen und Pfeiltasten. */
export const DayGallery: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => {
  const ref = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const el = ref.current
    if (!el) return
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 })
  }, [])

  useEffect(() => {
    update()
    const el = ref.current
    el?.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el?.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [update])

  const go = (dir: number) => {
    const el = ref.current
    const card = el?.querySelector('.card')
    if (!el || !card) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 20), behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <>
      <div
        aria-label={label}
        className="gal"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault()
            go(1)
          }
          if (e.key === 'ArrowLeft') {
            e.preventDefault()
            go(-1)
          }
        }}
        ref={ref}
        role="region"
        tabIndex={0}
      >
        {children}
      </div>
      <div className="galnav">
        <button aria-label="Zurück" disabled={edge.start} onClick={() => go(-1)} type="button">
          ‹
        </button>
        <button aria-label="Weiter" disabled={edge.end} onClick={() => go(1)} type="button">
          ›
        </button>
      </div>
    </>
  )
}
