import React from 'react'

import { sprite } from './symbole.svg'

/** Einmal pro Seite im Layout, danach per <Symbol name="uhr" /> nutzbar. */
export const SymbolSprite: React.FC = () => (
  <svg aria-hidden="true" dangerouslySetInnerHTML={{ __html: sprite }} height="0" style={{ position: 'absolute' }} width="0" />
)

export const Symbol: React.FC<{ name?: string | null }> = ({ name }) =>
  name ? (
    <svg aria-hidden="true">
      <use href={`#s-${name}`} />
    </svg>
  ) : null
