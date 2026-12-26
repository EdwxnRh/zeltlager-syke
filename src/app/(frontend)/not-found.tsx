import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <section className="teil rand hell notfound">
      <div>
        <p aria-hidden="true" className="bigno">
          404
        </p>
        <h1>
          Hier ist kein Zelt
        </h1>
        <p className="lead">
          Diese Seite gibt es nicht (mehr). Vielleicht hat sie sich beim Geländespiel versteckt. Auf der Startseite finden Sie alles
          Wichtige zum Zeltlager.
        </p>
        <div className="knoepfe links">
          <Link className="knopf" href="/">
            Zur Startseite
          </Link>
          <Link className="knopf rahmen" href="/fragen">
            Fragen von Eltern
          </Link>
        </div>
      </div>
    </section>
  )
}
