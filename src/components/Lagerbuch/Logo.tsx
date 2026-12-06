import React from 'react'

export const LogoMark: React.FC<{ withFlag?: boolean }> = ({ withFlag = true }) => (
  <svg aria-hidden="true" viewBox="0 0 46 46">
    <path d="M23 2c12 0 21 8 21 20s-9 22-21 22S2 35 2 23 11 2 23 2Z" fill="#1f4d3a" />
    <path d="M23 11 35 32H11Z" fill="#fff" />
    <path d="M23 19l4.5 13h-9Z" fill="#e0644b" />
    {withFlag && (
      <>
        <path d="M23 11v-3l5 1.5-5 1.5" fill="#f0b33a" />
        <path d="M8 32h30" stroke="#fff" strokeLinecap="round" strokeWidth="2" />
      </>
    )}
  </svg>
)
