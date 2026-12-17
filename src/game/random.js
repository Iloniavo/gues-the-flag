// Mélange de Fisher-Yates ; renvoie une copie. `rng` est injectable pour reproduire une partie.
export function shuffle(items, rng = Math.random) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
