'use client'

import React, { Fragment, useCallback, useState } from 'react'
import { toast } from '@payloadcms/ui'

import './index.scss'

const SuccessMessage: React.FC = () => (
  <div>
    Inhalte eingespielt! Jetzt die{' '}
    <a target="_blank" href="/">
      Website ansehen
    </a>
  </div>
)

export const SeedButton: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [seeded, setSeeded] = useState(false)
  const [error, setError] = useState<null | string>(null)

  const handleClick = useCallback(
    async (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault()

      if (seeded) {
        toast.info('Die Inhalte wurden schon eingespielt.')
        return
      }
      if (loading) {
        toast.info('Wird gerade eingespielt …')
        return
      }
      setError(null)
      setLoading(true)

      try {
        toast.promise(
          new Promise((resolve, reject) => {
            try {
              fetch('/next/seed', { method: 'POST', credentials: 'include' })
                .then((res) => {
                  if (res.ok) {
                    resolve(true)
                    setSeeded(true)
                  } else {
                    setError('abgebrochen, bitte noch einmal drücken')
                    reject('Beim Einspielen ist ein Fehler aufgetreten.')
                  }
                })
                .catch((error) => {
                  setError('abgebrochen, bitte noch einmal drücken')
                  reject(error)
                })
                .finally(() => setLoading(false))
            } catch (error) {
              reject(error)
            }
          }),
          {
            loading: 'Inhalte werden eingespielt …',
            success: <SuccessMessage />,
            error: 'Beim Einspielen ist ein Fehler aufgetreten.',
          },
        )
      } catch (err) {
        const error = err instanceof Error ? err.message : String(err)
        setError(error)
      }
    },
    [loading, seeded],
  )

  let message = ''
  if (loading) message = ' (läuft …)'
  if (seeded) message = ' (fertig!)'
  if (error) message = ` (${error})`

  return (
    <Fragment>
      <button className="seedButton" onClick={handleClick}>
        Startinhalte einspielen
      </button>
      {message}
    </Fragment>
  )
}
