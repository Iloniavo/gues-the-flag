import { LOOKALIKE_PAIRS, OPTIONS_PER_QUESTION, QUESTIONS_PER_GAME } from './constants.js'
import { shuffle } from './random.js'

function areLookalikes(a, b) {
  return LOOKALIKE_PAIRS.some(([x, y]) => (a === x && b === y) || (a === y && b === x))
}

// Leurres tirés en priorité dans la même région, sans drapeau quasi identique dans la question.
function pickDistractors(answer, countries, rng) {
  const eligible = countries.filter(
    (c) => c.code !== answer.code && !areLookalikes(c.code, answer.code),
  )
  const sameRegion = shuffle(eligible.filter((c) => c.region === answer.region), rng)
  const elsewhere = shuffle(eligible.filter((c) => c.region !== answer.region), rng)

  const picked = []
  for (const candidate of [...sameRegion, ...elsewhere]) {
    if (picked.length === OPTIONS_PER_QUESTION - 1) break
    if (picked.some((p) => areLookalikes(p.code, candidate.code))) continue
    picked.push(candidate)
  }
  return picked
}

// Crée une partie : `count` pays distincts à deviner, chacun avec 4 options mélangées.
export function createGame(countries, { count = QUESTIONS_PER_GAME, rng = Math.random } = {}) {
  return shuffle(countries, rng)
    .slice(0, count)
    .map((answer) => ({
      answer,
      options: shuffle([answer, ...pickDistractors(answer, countries, rng)], rng),
    }))
}
