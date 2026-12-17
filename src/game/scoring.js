import { BASE_POINTS, STREAK_BONUS_MAX, STREAK_BONUS_STEP } from './constants.js'

// Points d'une bonne réponse, `streak` incluant cette réponse (1 = première de la série).
// 100, 125, 150, 175, puis 200 au maximum.
export function pointsFor(streak) {
  const bonus = Math.min((streak - 1) * STREAK_BONUS_STEP, STREAK_BONUS_MAX)
  return BASE_POINTS + Math.max(bonus, 0)
}
