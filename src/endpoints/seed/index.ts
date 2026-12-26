import path from 'path'
import type { Payload, PayloadRequest } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

import type { Page } from '@/payload-types'

import {
  bilder,
  type Bilder,
  footerData,
  headerData,
  impressumPage,
  lagerData,
  type SeitenIds,
  startseite,
  unterseiten,
} from './lagerbuch-content'

/** Demo-Inhalte aus dem Payload-Template, die beim Einspielen entfernt werden. */
const templatePageSlugs = ['contact']
const templatePostSlugs = [
  'digital-horizons',
  'global-gaze',
  'dollar-and-sense-the-financial-forecast',
]

/** Zeigt im Admin die Überschrift neben jedem Abschnitt statt „Ohne Titel“. */
const benannt = (layout: Page['layout']): Page['layout'] =>
  layout.map((a) => ({ ...a, blockName: 'titel' in a ? a.titel : undefined }))

const bilderOrdner = path.join(process.cwd(), 'src/endpoints/seed/bilder')

/**
 * Spielt die Startinhalte (Entwurf „Im Grünen“) ein.
 *
 * Achtung: Überschreibt die Startseite, die sieben Unterseiten, die
 * Zeltlager-Infos sowie Kopf- und Fußbereich mit den Inhalten aus
 * lagerbuch-content.ts. Impressum und Datenschutz werden nur angelegt, wenn es
 * die Seite noch nicht gibt. Andere Seiten, Beiträge, Bilder und Benutzer
 * bleiben erhalten (bis auf die Demo-Inhalte des Payload-Templates).
 */
export const seed = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}): Promise<void> => {
  payload.logger.info('Startinhalte werden eingespielt …')
  const context = { disableRevalidate: true }

  // Bilder nur einmal hochladen, damit wiederholtes Einspielen keine Kopien erzeugt
  const b: Bilder = {}
  for (const [name, { alt, fokus }] of Object.entries(bilder)) {
    const datei = `lagerszene-${name}.webp`
    const { docs } = await payload.find({
      collection: 'media',
      where: { filename: { equals: datei } },
      limit: 1,
      depth: 0,
      req,
    })
    b[name] =
      docs[0]?.id ??
      (
        await payload.create({
          collection: 'media',
          data: { alt, focalX: fokus[0], focalY: fokus[1] },
          filePath: path.join(bilderOrdner, datei),
          req,
          context,
        })
      ).id
  }

  await payload.delete({
    collection: 'pages',
    where: { slug: { in: templatePageSlugs } },
    req,
    context,
  })
  await payload.delete({
    collection: 'posts',
    where: { slug: { in: templatePostSlugs } },
    req,
    context,
  })
  await payload.delete({
    collection: 'users',
    where: { email: { equals: 'demo-author@example.com' } },
    req,
    context,
  })

  // Schon gepflegte Zeltlager-Infos bleiben, nur leere Felder werden ergänzt
  const lager = await payload.findGlobal({ slug: 'lager', depth: 0, req })
  const gepflegt = lager.updatedAt
    ? Object.fromEntries(Object.entries(lager).filter(([, v]) => v !== null && v !== '' && !(Array.isArray(v) && !v.length)))
    : {}
  await payload.updateGlobal({ slug: 'lager', data: { ...lagerData, ...gepflegt }, req, context })
  await payload.updateGlobal({ slug: 'header', data: headerData, req, context })
  await payload.updateGlobal({ slug: 'footer', data: footerData(b), req, context })

  // Vorhandene Seiten aktualisieren statt löschen: So bleibt auch nach einem Abbruch jede Seite erreichbar
  const { docs: vorhanden } = await payload.find({
    collection: 'pages',
    depth: 0,
    pagination: false,
    select: { slug: true },
    req,
  })
  const ids: SeitenIds = Object.fromEntries(vorhanden.map((p) => [p.slug, p.id]))
  const speichern = async (seite: ReturnType<typeof startseite>) => {
    const data = { ...seite, layout: benannt(seite.layout) }
    ids[seite.slug] = ids[seite.slug]
      ? (await payload.update({ collection: 'pages', id: ids[seite.slug], data, req, context })).id
      : (await payload.create({ collection: 'pages', data, req, context })).id
  }

  await speichern(startseite(b))
  // Die Unterseiten verweisen aufeinander: fehlende erst anlegen, dann alle mit Verweisen speichern
  for (const seite of unterseiten(b, {})) if (!ids[seite.slug]) await speichern(seite)
  for (const seite of unterseiten(b, ids)) await speichern(seite)

  const { totalDocs } = await payload.count({
    collection: 'pages',
    where: { slug: { equals: impressumPage.slug } },
    req,
  })
  if (!totalDocs) await payload.create({ collection: 'pages', data: impressumPage, req, context })

  // Website neu aufbauen lassen, damit die neuen Inhalte sofort sichtbar sind
  try {
    for (const tag of ['global_lager', 'global_header', 'global_footer', 'pages-sitemap'])
      revalidateTag(tag, { expire: 0 })
    revalidatePath('/', 'layout')
  } catch {
    // außerhalb von Next.js (z. B. per Skript) gibt es nichts zu aktualisieren
  }

  payload.logger.info('Startinhalte eingespielt.')
}
