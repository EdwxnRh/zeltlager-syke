import React from 'react'

/** Kleines Zeichen: Zelt auf petrolfarbenem Grund. */
export const LogoMark: React.FC = () => (
  <svg aria-hidden="true" viewBox="0 0 32 32">
    <rect fill="#088e7e" height="32" rx="9" width="32" />
    <path d="M7 23 16 8l9 15H7Z" fill="none" stroke="#fff" strokeLinejoin="round" strokeWidth="1.9" />
    <path d="M16 8v15M13.2 23 16 17.5l2.8 5.5" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" />
    <circle cx="23.5" cy="9" fill="#dbad33" r="2.2" />
  </svg>
)
