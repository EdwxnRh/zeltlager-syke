import React from 'react'

export const WaveTop: React.FC<{ variant?: 1 | 2 }> = ({ variant = 1 }) => (
  <svg aria-hidden="true" className="wavetop" preserveAspectRatio="none" viewBox="0 0 1440 28">
    <path
      d={
        variant === 1
          ? 'M0 0h1440v8c-120 14-240 14-360 4S840 0 720 10 480 24 360 14 120 0 0 10Z'
          : 'M0 0h1440v12c-140 10-260 0-400 6S760 26 620 14 300 2 0 14Z'
      }
      fill="#fff"
    />
  </svg>
)

const treelinePath = () => {
  let d = 'M0 0H1440V24'
  for (let x = 1440; x >= 0; x -= 30) {
    const h = 14 + ((x * 7) % 23)
    d += `L${x} 24L${x - 8} ${24 + h * 0.5}L${x - 4} ${24 + h * 0.5}L${x - 15} ${24 + h}L${x - 26} ${24 + h * 0.5}L${x - 22} ${24 + h * 0.5}L${x - 30} 24`
  }
  return d + 'L0 24Z'
}
const TREELINE = treelinePath()

export const Treeline: React.FC = () => (
  <svg aria-hidden="true" className="treeline" preserveAspectRatio="none" viewBox="0 0 1440 60">
    <path d={TREELINE} fill="#fff" />
  </svg>
)
