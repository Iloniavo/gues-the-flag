// Records conservés dans le navigateur (localStorage), sans compte utilisateur.
// Toute erreur (navigation privée, stockage plein ou bloqué, JSON corrompu) est absorbée :
// le jeu continue simplement sans mémoire.

const STORAGE_KEY = 'gtf:v1'

export const EMPTY_RECORDS = {
  bestScore: 0,
  bestStreak: 0,
  lastScore: null,
  gamesPlayed: 0,
}

function toCount(value, fallback) {
  return Number.isFinite(value) && value >= 0 ? Math.floor(value) : fallback
}

export function loadRecords() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY_RECORDS
    const data = JSON.parse(raw)
    return {
      bestScore: toCount(data?.bestScore, 0),
      bestStreak: toCount(data?.bestStreak, 0),
      lastScore: toCount(data?.lastScore, null),
      gamesPlayed: toCount(data?.gamesPlayed, 0),
    }
  } catch {
    return EMPTY_RECORDS
  }
}

export function saveRecords(records) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
    return true
  } catch {
    return false
  }
}

// Intègre une partie terminée aux records.
export function mergeGame(records, { score, bestStreak }) {
  return {
    bestScore: Math.max(records.bestScore, score),
    bestStreak: Math.max(records.bestStreak, bestStreak),
    lastScore: score,
    gamesPlayed: records.gamesPlayed + 1,
  }
}
