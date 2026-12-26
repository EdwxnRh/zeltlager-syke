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
          <strong>Zeltlager-Infos</strong> (unter Einstellungen): Termin, Alter, Preise, Anmelde-Link, Notfallnummer
          und Kontoverbindung. Das jedes Jahr zuerst aktualisieren. Sobald der Anmelde-Link eingetragen ist, wird
          aus „Bescheid bekommen“ überall „Kind anmelden“.
        </li>
        <li>
          <strong>Seiten</strong>: die Startseite und alle Unterseiten (Ein Tag, Betreuung, Heimweh, Packliste,
          Anmeldung, Während des Lagers, Fragen). Abschnitte lassen sich per Drag &amp; Drop umsortieren. Mit
          „Vorschau“ seht ihr Änderungen sofort, erst „Veröffentlichen“ macht sie öffentlich.
        </li>
        <li>
          <strong>Medien</strong>: Fotos und PDFs (z. B. Packliste, Gesundheitserklärung) hochladen.
          Bitte nur Fotos mit Einverständnis der Eltern verwenden.
        </li>
        <li>
          Text zwischen <code>==zwei Gleichheitszeichen==</code> wird auf der Website gelb markiert, z. B. für
          Angaben, die noch offen sind. <code>**fett**</code> und{' '}
          <code>[Linktext](/packliste)</code> gehen auch.
        </li>
        <li>
          Einmalig für eine leere Datenbank: <SeedButton />. Achtung: überschreibt die Startseite, die sieben
          Unterseiten, die Zeltlager-Infos sowie Kopf- und Fußbereich.{' '}
          <a href="/" target="_blank">
            Zur Website
          </a>
        </li>
      </ul>
    </div>
  )
}

export default BeforeDashboard
