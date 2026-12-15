import React from 'react'

const Mark: React.FC<{ size: number }> = ({ size }) => (
  <svg aria-hidden="true" height={size} viewBox="0 0 32 32" width={size}>
    <rect fill="#088e7e" height="32" rx="9" width="32" />
    <path d="M7 23 16 8l9 15H7Z" fill="none" stroke="#fff" strokeLinejoin="round" strokeWidth="1.9" />
    <path d="M16 8v15M13.2 23 16 17.5l2.8 5.5" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" />
    <circle cx="23.5" cy="9" fill="#dbad33" r="2.2" />
  </svg>
)

/** Logo auf der Login-Seite des Admin-Bereichs: das Zeltlager-Banner */
export const AdminLogo: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="Zeltlager Syke" height={96} src="/zeltlager-banner.svg" style={{ width: 320, height: 'auto' }} width={320} />
    <div style={{ fontSize: 15, color: '#6e6e73' }}>Website bearbeiten</div>
  </div>
)

/** Kleines Symbol oben links im Admin-Bereich */
export const AdminIcon: React.FC = () => <Mark size={28} />
