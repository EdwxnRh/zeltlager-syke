import React from 'react'

/** Logo auf der Login-Seite des Admin-Bereichs: das runde Zeltlager-Logo */
export const AdminLogo: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="Zeltlager Syke" height={160} src="/logo.png" width={160} />
    <div style={{ fontSize: 15, color: '#6e6e73' }}>Website bearbeiten</div>
  </div>
)

/** Kleines Symbol oben links im Admin-Bereich */
export const AdminIcon: React.FC = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="" height={28} src="/favicon-96.png" style={{ borderRadius: 7 }} width={28} />
)
