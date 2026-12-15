import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { LbFaq } from '@/blocks/Lagerbuch/Faq'
import { LbFotoband, LbFotos } from '@/blocks/Lagerbuch/Fotos'
import { LbHero } from '@/blocks/Lagerbuch/Hero'
import { LbInfo, infoBands } from '@/blocks/Lagerbuch/Info'
import { LbIntro } from '@/blocks/Lagerbuch/Intro'
import { LbKontakt } from '@/blocks/Lagerbuch/Kontakt'
import { LbPackliste } from '@/blocks/Lagerbuch/Packliste'
import { LbTagesablauf } from '@/blocks/Lagerbuch/Tagesablauf'
import { LbTeam } from '@/blocks/Lagerbuch/Team'
import { LbText } from '@/blocks/Lagerbuch/Text'
import { LbAufruf } from '@/blocks/Lagerbuch/Aufruf'
import { LbCountdown } from '@/blocks/Lagerbuch/Countdown'
import { LbDownloads } from '@/blocks/Lagerbuch/Downloads'
import { LbKarten } from '@/blocks/Lagerbuch/Karten'
import { LbTermine } from '@/blocks/Lagerbuch/Termine'
import { LbNeuigkeiten } from '@/blocks/Lagerbuch/Neuigkeiten'
import { LbSteckbrief } from '@/blocks/Lagerbuch/Steckbrief'

/** Abschnitte der Website: bringen ihr eigenes Layout mit. */
const lagerbuchComponents = {
  lbHero: LbHero,
  lbIntro: LbIntro,
  lbInfo: LbInfo,
  lbTeam: LbTeam,
  lbTagesablauf: LbTagesablauf,
  lbPackliste: LbPackliste,
  lbFotos: LbFotos,
  lbFaq: LbFaq,
  lbKontakt: LbKontakt,
  lbText: LbText,
  lbAufruf: LbAufruf,
  lbCountdown: LbCountdown,
  lbDownloads: LbDownloads,
  lbKarten: LbKarten,
  lbTermine: LbTermine,
  lbNeuigkeiten: LbNeuigkeiten,
  lbFotoband: LbFotoband,
  lbSteckbrief: LbSteckbrief,
}

/** Abschnitte ohne eigenen Hintergrund-Wechsel (haben ein festes Aussehen). */
const ownLook = new Set(['lbHero', 'lbCountdown', 'lbFotoband'])

/** Blöcke aus dem Payload-Template (Formular, Medien, Beiträge …). */
const templateComponents = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = async (props) => {
  const { blocks: all } = props

  if (!all || !Array.isArray(all) || all.length === 0) return null

  // Der Neuigkeiten-Abschnitt erscheint erst, wenn es Beiträge gibt.
  let blocks = all
  if (all.some((b) => b.blockType === 'lbNeuigkeiten')) {
    const payload = await getPayload({ config: configPromise })
    const { totalDocs } = await payload.count({ collection: 'posts', overrideAccess: false })
    if (totalDocs === 0) blocks = all.filter((b) => b.blockType !== 'lbNeuigkeiten')
  }

  // Abschnitte wechseln automatisch zwischen weißem und hellgrauem Hintergrund.
  let band = 0
  return (
    <Fragment>
      {blocks.map((block, index) => {
        const { blockType } = block

        if (blockType in lagerbuchComponents) {
          const Block = lagerbuchComponents[blockType as keyof typeof lagerbuchComponents]
          const alt = ownLook.has(blockType) ? undefined : band++ % 2 === 1
          // Der Teilnehmerbeitrag ist ein eigener Abschnitt innerhalb der Infos.
          if (blockType === 'lbInfo') band += infoBands(block as never) - 1
          // @ts-expect-error each block receives its own props
          return <Block key={block.id || index} {...block} alt={alt} />
        }

        if (blockType in templateComponents) {
          const Block = templateComponents[blockType as keyof typeof templateComponents]
          return (
            <div className="lb-std my-16" key={block.id || index}>
              {/* @ts-expect-error there may be some mismatch between the expected types here */}
              <Block {...block} disableInnerContainer />
            </div>
          )
        }
        return null
      })}
    </Fragment>
  )
}
