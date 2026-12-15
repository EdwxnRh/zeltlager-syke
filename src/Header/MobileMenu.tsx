'use client'
import React, { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

type L = { label: string; href: string; target?: string; rel?: string }

/** Menü-Button für schmale Bildschirme. Öffnet ein Panel mit allen Links. */
export const MobileMenu: React.FC<{ links: L[]; extra: L[] }> = ({ links, extra }) => {
  const [open, setOpen] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.documentElement.classList.add('menu-open')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('menu-open')
    }
  }, [open])

  return (
    <>
      <button
        aria-controls="mobilmenue"
        aria-expanded={open}
        className="menubtn"
        onClick={() => setOpen((o) => !o)}
        ref={btn}
        type="button"
      >
        <span aria-hidden="true" className="burger">
          <i />
          <i />
          <i />
        </span>
        <span className="sr-only">{open ? 'Menü schließen' : 'Menü öffnen'}</span>
      </button>
      <div className={`mnav${open ? ' open' : ''}`} hidden={!open} id="mobilmenue">
        <nav aria-label="Menü">
          <ul>
            {links.map((l, i) => (
              <li key={i}>
                <a href={l.href} onClick={() => setOpen(false)} rel={l.rel} target={l.target}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          {extra.length > 0 && (
            <ul className="mextra">
              {extra.map((l, i) => (
                <li key={i}>
                  <a href={l.href} onClick={() => setOpen(false)} rel={l.rel} target={l.target}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </nav>
      </div>
    </>
  )
}
