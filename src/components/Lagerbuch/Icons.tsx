// Icon-Sprite aus dem Lagerbuch-Entwurf. Einmal pro Seite im Layout eingebunden,
// danach per <Icon name="..." /> nutzbar.
import React from 'react'

const spriteMarkup = "<symbol id=\"i-sun\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"14\" r=\"4\"/><path d=\"M12 4v3M4.5 9.5l2 1.5M19.5 9.5l-2 1.5M3 18h18\"/></symbol><symbol id=\"i-cup\" viewBox=\"0 0 24 24\"><path d=\"M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5Z\"/><path d=\"M16 11h2a2 2 0 0 1 0 4h-2M9 3v3M12 3v3\"/></symbol><symbol id=\"i-saw\" viewBox=\"0 0 24 24\"><path d=\"m14 4 6 6-9 9-6-6Z\"/><path d=\"m4 20 3-3M9 11l2 2M12 8l2 2\"/></symbol><symbol id=\"i-bowl\" viewBox=\"0 0 24 24\"><path d=\"M3 11h18a9 7 0 0 1-18 0Z\"/><path d=\"M8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4\"/></symbol><symbol id=\"i-compass\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m15.5 8.5-2 5-5 2 2-5Z\"/></symbol><symbol id=\"i-plate\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"7\"/><circle cx=\"12\" cy=\"12\" r=\"3.5\"/><path d=\"M2 5v6M22 5v14M2 8h2\"/></symbol><symbol id=\"i-fire\" viewBox=\"0 0 24 24\"><path d=\"M12 3c3 4 5 6 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9Z\"/><path d=\"M5 21l14-3M5 18l14 3\"/></symbol><symbol id=\"i-moon\" viewBox=\"0 0 24 24\"><path d=\"M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10Z\"/><path d=\"M17 3v3M15.5 4.5h3\"/></symbol><symbol id=\"i-acorn\" viewBox=\"0 0 24 24\"><path d=\"M6 10h12a6 7 0 0 1-12 0Z\"/><path d=\"M5 10c0-3 3-5 7-5s7 2 7 5Z\"/><path d=\"M12 5V2\"/></symbol><symbol id=\"i-tent\" viewBox=\"0 0 24 24\"><path d=\"M3 20 12 4l9 16Z\"/><path d=\"m12 11-3 9M12 11l3 9\"/></symbol><symbol id=\"i-cal\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/></symbol><symbol id=\"i-euro\" viewBox=\"0 0 24 24\"><path d=\"M17 6a7 7 0 1 0 0 12M4 10h9M4 14h9\"/></symbol><symbol id=\"i-kid\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"6\" r=\"3\"/><path d=\"M8 21v-6l-2-3 3-3h6l3 3-2 3v6\"/></symbol><symbol id=\"i-cam\" viewBox=\"0 0 24 24\"><path d=\"M4 8h3l2-3h6l2 3h3v11H4Z\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/></symbol><symbol id=\"i-rain\" viewBox=\"0 0 40 40\"><path d=\"M11 22a7 7 0 0 1 2-13.6A9 9 0 0 1 30 11a6 6 0 0 1 0 11Z\" fill=\"#fff\" stroke=\"none\"/><path d=\"M14 27l-2 5M21 27l-2 5M28 27l-2 5\" stroke=\"#9fd0e0\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></symbol><symbol id=\"i-phone\" viewBox=\"0 0 40 40\"><rect x=\"12\" y=\"5\" width=\"16\" height=\"30\" rx=\"4\" fill=\"#fff\" stroke=\"none\"/><path d=\"M7 7l26 26\" stroke=\"#e0644b\" stroke-width=\"3\" stroke-linecap=\"round\"/></symbol><symbol id=\"i-arrow\" viewBox=\"0 0 60 34\"><path d=\"M2 6c14-6 34-4 46 14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M40 20l9 2 1-10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></symbol><symbol id=\"i-plus\" viewBox=\"0 0 14 14\"><path d=\"M7 1v12M1 7h12\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></symbol>"

export const IconSprite: React.FC = () => (
  <svg
    aria-hidden="true"
    height="0"
    style={{ position: 'absolute' }}
    width="0"
    dangerouslySetInnerHTML={{ __html: spriteMarkup }}
  />
)

export { iconNames, type IconName } from './iconNames'

export const Icon: React.FC<{
  name?: string | null
  className?: string
  style?: React.CSSProperties
}> = ({ name, className = 'ico', style }) => {
  if (!name) return null
  return (
    <svg aria-hidden="true" className={className} style={style}>
      <use href={`#i-${name}`} />
    </svg>
  )
}
