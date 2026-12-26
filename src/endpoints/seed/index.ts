import path from 'path'
import type { Payload, PayloadRequest } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

import type { Page } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'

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

/** Nur ein klares 404 zählt. Ist die Website nicht erreichbar (z. B. bei pnpm seed), gilt die Datei als vorhanden. */
const dateiFehlt = async (url?: string | null) => {
  if (!url) return true
  try {
    const antwort = await fetch(new URL(url, getServerSideURL()), { cache: 'no-store' })
    await antwort.body?.cancel()
    return antwort.status === 404
  } catch {
    return false
  }
}

/**
 * Spielt die Startinhalte (Entwurf „Im Grünen“) ein.
 *
 * Ergänzt nur, was fehlt: Bilder, Seiten, leere Zeltlager-Infos, Kopf- und
 * Fußbereich. Schon vorhandene Inhalte bleiben unverändert (bis auf die
 * Demo-Inhalte des Payload-Templates, die entfernt werden).
 */
export const seed = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}): Promise<void> => {
  payload.logger.info('Startinhalte werden eingespielt …')
  // Für jeden Aufruf neu: Payload merkt sich darin „Upload überspringen“, geteilt käme nur das erste Bild im Speicher an
  const context = () => ({ disableRevalidate: true })

  // Bilder nur einmal hochladen, damit wiederholtes Einspielen keine Kopien erzeugt.
  // Fehlt zu einem Eintrag die Datei im Speicher, wird sie nachgereicht.
  const b: Bilder = {}
  for (const [name, { alt, fokus }] of Object.entries(bilder)) {
    const datei = `lagerszene-${name}.webp`
    const filePath = path.join(bilderOrdner, datei)
    const { docs } = await payload.find({
      collection: 'media',
      where: { filename: { equals: datei } },
      limit: 1,
      depth: 0,
      req,
    })
    const bild = docs[0]
    if (!bild) {
      const data = { alt, focalX: fokus[0], focalY: fokus[1] }
      b[name] = (await payload.create({ collection: 'media', data, filePath, req, context: context() })).id
      continue
    }
    b[name] = bild.id
    if (await dateiFehlt(bild.url))
      await payload.update({
        collection: 'media',
        id: bild.id,
        data: {},
        filePath,
        overwriteExistingFiles: true,
        req,
        context: context(),
      })
  }

  await payload.delete({
    collection: 'pages',
    where: { slug: { in: templatePageSlugs } },
    req,
    context: context(),
  })
  await payload.delete({
    collection: 'posts',
    where: { slug: { in: templatePostSlugs } },
    req,
    context: context(),
  })
  await payload.delete({
    collection: 'users',
    where: { email: { equals: 'demo-author@example.com' } },
    req,
    context: context(),
  })

  // Schon gepflegte Zeltlager-Infos bleiben, nur leere Felder werden ergänzt
  const lager = await payload.findGlobal({ slug: 'lager', depth: 0, req })
  const gepflegt = lager.updatedAt
    ? Object.fromEntries(Object.entries(lager).filter(([, v]) => v !== null && v !== '' && !(Array.isArray(v) && !v.length)))
    : {}
  await payload.updateGlobal({ slug: 'lager', data: { ...lagerData, ...gepflegt }, req, context: context() })
  const [kopf, fuss] = [
    await payload.findGlobal({ slug: 'header', depth: 0, req }),
    await payload.findGlobal({ slug: 'footer', depth: 0, req }),
  ]
  if (!kopf.updatedAt) await payload.updateGlobal({ slug: 'header', data: headerData, req, context: context() })
  if (!fuss.updatedAt) await payload.updateGlobal({ slug: 'footer', data: footerData(b), req, context: context() })

  const { docs: vorhanden } = await payload.find({
    collection: 'pages',
    depth: 0,
    pagination: false,
    select: { slug: true },
    req,
  })
  const ids: SeitenIds = Object.fromEntries(vorhanden.map((p) => [p.slug, p.id]))
  const anlegen = async (seite: ReturnType<typeof startseite>) => {
    const data = { ...seite, layout: benannt(seite.layout) }
    ids[seite.slug] = (await payload.create({ collection: 'pages', data, req, context: context() })).id
  }

  if (!ids.home) await anlegen(startseite(b))
  // Die Unterseiten verweisen aufeinander: erst anlegen, dann in den neuen die Verweise eintragen
  const neu = unterseiten(b, {}).filter((s) => !ids[s.slug])
  for (const seite of neu) await anlegen(seite)
  for (const { slug, layout } of unterseiten(b, ids))
    if (neu.some((s) => s.slug === slug))
      await payload.update({
        collection: 'pages',
        id: ids[slug],
        data: { layout: benannt(layout) },
        req,
        context: context(),
      })

  const { totalDocs } = await payload.count({
    collection: 'pages',
    where: { slug: { equals: impressumPage.slug } },
    req,
  })
  if (!totalDocs) await payload.create({ collection: 'pages', data: impressumPage, req, context: context() })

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
