'use client'
import { useCallback, useEffect, useState } from 'react'

/** Zustand, der nur im Browser der Familie gespeichert bleibt (localStorage). */
export const useGespeichert = <T>(name: string, start: T) => {
  const [wert, setWert] = useState(start)

  useEffect(() => {
    try {
      const alt = localStorage.getItem(`zl-${name}`)
      if (alt) setWert(JSON.parse(alt))
    } catch {
      // Speicher gesperrt oder unlesbar: mit dem Startwert weiter
    }
  }, [name])

  const setzen = useCallback(
    (neu: T) => {
      setWert(neu)
      try {
        localStorage.setItem(`zl-${name}`, JSON.stringify(neu))
      } catch {
        // Speicher gesperrt: gilt dann nur bis zum Schließen der Seite
      }
    },
    [name],
  )

  return [wert, setzen] as const
}
