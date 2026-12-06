import { Banner } from '@payloadcms/ui/elements/Banner'
import React from 'react'

import { SeedButton } from './SeedButton'
import './index.scss'

const baseClass = 'before-dashboard'

const BeforeDashboard: React.FC = () => {
  return (
    <div className={baseClass}>
      <Banner className={`${baseClass}__banner`} type="success">
        <h4>Willkommen im Lagerbuch!</h4>
      </Banner>
      So pflegt ihr die Website:
      <ul className={`${baseClass}__instructions`}>
        <li>
          <strong>Zeltlager-Infos</strong> (unter Einstellungen): Termin, Alter, Anmelde-Link, Notizzettel
          „Auf einen Blick“ und Kontoverbindung. Das jedes Jahr zuerst aktualisieren.
        </li>
        <li>
          <strong>Seiten → Startseite</strong>: alle Abschnitte der Startseite (Begrüßung, Infos, Team,
          Tagesablauf, Packliste, Fotos, Fragen, Kontakt). Abschnitte lassen sich per Drag &amp; Drop
          umsortieren. Mit „Vorschau“ seht ihr Änderungen sofort, erst „Veröffentlichen“ macht sie öffentlich.
        </li>
        <li>
          <strong>Medien</strong>: Fotos und PDFs (z. B. Packliste, Gesundheitserklärung) hochladen.
          Bitte nur Fotos mit Einverständnis der Eltern verwenden.
        </li>
        <li>
          Text zwischen <code>==zwei Gleichheitszeichen==</code> wird auf der Website gelb markiert, z. B. für
          Angaben, die noch offen sind.
        </li>
        <li>
          Einmalig für eine leere Datenbank: <SeedButton />. Achtung: überschreibt Startseite, Impressum,
          Zeltlager-Infos sowie Kopf- und Fußbereich.{' '}
          <a href="/" target="_blank">
            Zur Website
          </a>
        </li>
      </ul>
    </div>
  )
}

export default BeforeDashboard
