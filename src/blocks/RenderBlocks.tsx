import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { LbFaq } from '@/blocks/Lagerbuch/Faq'
import { LbFotos } from '@/blocks/Lagerbuch/Fotos'
import { LbHero } from '@/blocks/Lagerbuch/Hero'
import { LbInfo } from '@/blocks/Lagerbuch/Info'
import { LbIntro } from '@/blocks/Lagerbuch/Intro'
import { LbKontakt } from '@/blocks/Lagerbuch/Kontakt'
import { LbPackliste } from '@/blocks/Lagerbuch/Packliste'
import { LbTagesablauf } from '@/blocks/Lagerbuch/Tagesablauf'
import { LbTeam } from '@/blocks/Lagerbuch/Team'
import { LbText } from '@/blocks/Lagerbuch/Text'

/** Abschnitte im Lagerbuch-Design: bringen ihr eigenes Layout mit. */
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
}> = (props) => {
  const { blocks } = props

  if (!blocks || !Array.isArray(blocks) || blocks.length === 0) return null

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
