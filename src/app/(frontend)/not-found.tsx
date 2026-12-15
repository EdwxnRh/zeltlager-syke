import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <section className="band subhead notfound">
      <div className="wrap">
        <p aria-hidden="true" className="bigno">
          404
        </p>
        <h1 className="hd">
          Hier ist kein Zelt. <span>Jedenfalls nicht auf dieser Seite.</span>
        </h1>
        <p className="lead">
          Diese Seite gibt es nicht (mehr). Vielleicht hat sie sich beim Geländespiel versteckt. Auf der Startseite finden Sie alles
          Wichtige zum Zeltlager.
        </p>
        <div className="ctas">
          <Link className="btn" href="/">
            Zur Startseite
          </Link>
          <Link className="btn ghost" href="/#fragen">
            Fragen von Eltern
          </Link>
        </div>
      </div>
    </section>
  )
}
