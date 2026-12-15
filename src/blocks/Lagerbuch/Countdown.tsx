import React from 'react'

import type { LbCountdownBlock } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { CountdownClient } from './Countdown.client'

/** Steht direkt unter dem Titelbereich und zählt die Tage bis zur Abfahrt. */
export const LbCountdown: React.FC<LbCountdownBlock> = async ({ vorher, nachher, waehrend, danach }) => {
  const lager = await getCachedGlobal('lager', 0)()
  if (!lager?.beginn) return null
  return (
    <div className="cdwrap">
      <CountdownClient
        beginn={lager.beginn}
        danach={danach || ''}
        ende={lager.ende || lager.beginn}
        nachher={nachher || ''}
        vorher={vorher || ''}
        waehrend={waehrend || ''}
      />
    </div>
  )
}
