import { useCallback, useState } from 'react'
import { loadRecords, mergeGame, saveRecords } from '../game/storage.js'

export function useRecords() {
  const [records, setRecords] = useState(loadRecords)

  // À appeler une fois par partie terminée (dans un gestionnaire d'événement).
  // Renvoie le résumé affiché par l'écran de fin.
  const recordGame = useCallback(
    (game) => {
      const previousBest = records.bestScore
      const updated = mergeGame(records, game)
      saveRecords(updated)
      setRecords(updated)
      return {
        previousBest,
        isNewRecord: game.score > previousBest && game.score > 0,
        isFirstGame: records.gamesPlayed === 0,
      }
    },
    [records],
  )

  return { records, recordGame }
}
