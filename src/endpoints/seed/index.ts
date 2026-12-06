import type { Payload, PayloadRequest } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

import { footerData, headerData, homePage, impressumPage, lagerData } from './lagerbuch-content'

/** Demo-Inhalte aus dem Payload-Template, die beim Einspielen entfernt werden. */
const templatePageSlugs = ['contact']
const templatePostSlugs = ['digital-horizons', 'global-gaze', 'dollar-and-sense-the-financial-forecast']

/**
 * Spielt die Startinhalte (Lagerbuch) ein.
 *
 * Achtung: Überschreibt die Startseite, die Seite „Impressum und Datenschutz“,
 * die Zeltlager-Infos sowie Kopf- und Fußbereich mit den Inhalten aus
 * lagerbuch-content.ts. Andere Seiten, Beiträge, Bilder und Benutzer bleiben
 * erhalten (bis auf die Demo-Inhalte des Payload-Templates).
 */
export const seed = async ({ payload, req }: { payload: Payload; req: PayloadRequest }): Promise<void> => {
  payload.logger.info('Lagerbuch-Inhalte werden eingespielt …')
  const context = { disableRevalidate: true }

  await payload.delete({
    collection: 'pages',
    where: { slug: { in: [...templatePageSlugs, homePage.slug, impressumPage.slug] } },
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

  await payload.updateGlobal({ slug: 'lager', data: lagerData, req, context })
  await payload.updateGlobal({ slug: 'header', data: headerData, req, context })
  await payload.updateGlobal({ slug: 'footer', data: footerData, req, context })

  await payload.create({ collection: 'pages', data: homePage, req, context })
  await payload.create({ collection: 'pages', data: impressumPage, req, context })

  // Website neu aufbauen lassen, damit die neuen Inhalte sofort sichtbar sind
  try {
    for (const tag of ['global_lager', 'global_header', 'global_footer', 'pages-sitemap']) revalidateTag(tag, 'max')
    revalidatePath('/', 'layout')
  } catch {
    // außerhalb von Next.js (z. B. per Skript) gibt es nichts zu aktualisieren
  }

  payload.logger.info('Lagerbuch-Inhalte eingespielt.')
}
