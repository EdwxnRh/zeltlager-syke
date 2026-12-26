import NextImage from 'next/image'
import Link from 'next/link'
import React from 'react'

import type { Lager, Media } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { anmeldeLink, linkProps } from './links'
import { Marked } from './Marked'
import { fuelle, werte } from './werte'

export const getLager = async (): Promise<Lager> => {
  const lager = await getCachedGlobal('lager', 1)()
  return fuelle(lager, werte(lager))
}

/** Setzt die Eckdaten aus den Zeltlager-Infos in Texte aus dem Admin ein. */
export const mitEckdaten = async <T,>(inhalt: T): Promise<T> => fuelle(inhalt, werte(await getLager()))

/** Bild aus den Medien. Der Ausschnitt folgt dem Fokuspunkt, den das Team im Admin setzt. */
export const Bild: React.FC<{
  bild?: number | Media | null
  sizes: string
  deko?: boolean
  priority?: boolean
}> = ({ bild, sizes, deko, priority }) => {
  if (!bild || typeof bild !== 'object' || !bild.url || !bild.width || !bild.height)
    return <span aria-hidden="true" className="ohne-bild" />
  return (
    <NextImage
      alt={deko ? '' : bild.alt || ''}
      height={bild.height}
      priority={priority}
      sizes={sizes}
      src={getMediaUrl(bild.url, bild.updatedAt)}
      style={{ objectPosition: `${bild.focalX ?? 50}% ${bild.focalY ?? 50}%` }}
      width={bild.width}
    />
  )
}

export const AnmeldeKnopf: React.FC<{ className?: string }> = async ({ className = '' }) => {
  const { label, ...link } = anmeldeLink(await getLager())
  return (
    <a className={`knopf ${className}`} {...link}>
      {label}
    </a>
  )
}

type KnopfData = { art?: ('keiner' | 'anmeldung' | 'link') | null; text?: string | null; link?: string | null }

export const Knopf: React.FC<{ knopf?: KnopfData; className?: string }> = ({ knopf, className = '' }) => {
  if (knopf?.art === 'anmeldung') return <AnmeldeKnopf className={className} />
  if (knopf?.art !== 'link' || !knopf.text) return null
  return (
    <Link className={`knopf ${className}`} {...linkProps(knopf.link)}>
      {knopf.text}
    </Link>
  )
}

export const Schild: React.FC<{ text?: string | null; ton?: string }> = ({ text, ton = '' }) =>
  text ? <span className={`tag ${ton}`}>{text}</span> : null

export const Absatz: React.FC<{ text?: string | null; className?: string }> = ({ text, className }) =>
  text ? (
    <p className={className}>
      <Marked text={text} />
    </p>
  ) : null

const farben = { hell: 'hell', blatt: 'b', gruen: 'gruen', dunkel: 'dunkel' }

export const Teil: React.FC<{
  farbe?: keyof typeof farben | null
  id?: string | null
  className?: string
  children: React.ReactNode
}> = ({ farbe, id, className = '', children }) => (
  <section className={`teil rand ${farben[farbe || 'hell']} ${className}`} id={id || undefined}>
    {children}
  </section>
)

/** Auf kräftigem Grün sind die Schildchen gelb, sonst grün. */
export const schildTon = (farbe?: string | null) => (farbe === 'gruen' || farbe === 'dunkel' || farbe === 'blatt' ? '' : 'g')
