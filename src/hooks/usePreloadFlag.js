import { useEffect } from 'react'
import { flagUrl } from '../data/countries.js'

// Précharge le drapeau de la question suivante pendant que le joueur réfléchit.
export function usePreloadFlag(code) {
  useEffect(() => {
    if (!code) return
    const img = new Image()
    img.decoding = 'async'
    img.src = flagUrl(code)
  }, [code])
}
