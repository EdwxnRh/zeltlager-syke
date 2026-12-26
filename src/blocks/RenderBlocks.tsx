import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { LbFaq } from '@/blocks/Lagerbuch/Faq'
import { LbNeuigkeiten } from '@/blocks/Lagerbuch/Neuigkeiten'
import * as Startseite from '@/blocks/Lagerbuch/Startseite'
import * as Unterseiten from '@/blocks/Lagerbuch/Unterseiten'

/** Abschnitte der Website: bringen ihr eigenes Layout mit. */
const lagerbuchComponents = {
  lbHero: Startseite.LbHero,
  lbEckdaten: Startseite.LbEckdaten,
  lbSchnellwahl: Startseite.LbSchnellwahl,
  lbRundbilder: Startseite.LbRundbilder,
  lbProgramm: Startseite.LbProgramm,
  lbVertrauen: Startseite.LbVertrauen,
  lbZitat: Startseite.LbZitat,
  lbPlan: Startseite.LbPlan,
  lbTermine: Startseite.LbTermine,
  lbEinladungen: Startseite.LbEinladungen,
  lbNeuigkeiten: LbNeuigkeiten,
  lbSeitenkopf: Unterseiten.LbSeitenkopf,
  lbTagesablauf: Unterseiten.LbTagesablauf,
  lbKarten: Unterseiten.LbKarten,
  lbLeute: Unterseiten.LbLeute,
  lbZweispaltig: Unterseiten.LbZweispaltig,
  lbAufklappen: Unterseiten.LbAufklappen,
  lbPostkarte: Unterseiten.LbPostkarte,
  lbPackliste: Unterseiten.LbPackliste,
  lbBeitrag: Unterseiten.LbBeitrag,
  lbKonto: Unterseiten.LbKonto,
  lbLive: Unterseiten.LbLive,
  lbDownloads: Unterseiten.LbDownloads,
  lbWeiter: Unterseiten.LbWeiter,
  lbText: Unterseiten.LbText,
  lbFaq: LbFaq,
}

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
}> = ({ blocks }) => {
  if (!Array.isArray(blocks)) return null

  return (
    <Fragment>
      {blocks.map((block, index) => {
        const { blockType } = block

        if (blockType in lagerbuchComponents) {
          const Block = lagerbuchComponents[blockType as keyof typeof lagerbuchComponents]
          // @ts-expect-error each block receives its own props
          return <Block key={block.id || index} {...block} />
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
