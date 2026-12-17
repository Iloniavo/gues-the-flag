import { useCallback, useReducer, useRef } from 'react'
import { createGame } from '../game/questions.js'
import { createInitialState, gameReducer } from '../game/gameReducer.js'
import { createQuipDeck, endCategory } from '../game/quips.js'

const STREAK_QUIP_FROM = 3

function initGame(countries) {
  return createInitialState(createGame(countries))
}

// `onFinish({ score, bestStreak, correctCount })` est appelé une fois, au passage à l'écran de fin.
export function useGame(countries, { onFinish } = {}) {
  const [state, dispatch] = useReducer(gameReducer, countries, initGame)
  // La pioche de répliques survit aux parties : pas de répétition d'une partie à l'autre.
  const deckRef = useRef(null)

  const draw = useCallback((category) => {
    deckRef.current ??= createQuipDeck()
    return deckRef.current.draw(category)
  }, [])

  const answer = useCallback(
    (code) => {
      if (state.status !== 'playing') return
      const isCorrect = code === state.questions[state.index].answer.code
      const category = !isCorrect
        ? 'wrong'
        : state.streak + 1 >= STREAK_QUIP_FROM
          ? 'streak'
          : 'correct'
      dispatch({ type: 'ANSWER', code, quip: draw(category) })
    },
    [state, draw],
  )

  const skip = useCallback(() => {
    if (state.status !== 'playing') return
    dispatch({ type: 'SKIP', quip: draw('skip') })
  }, [state, draw])

  const next = useCallback(() => {
    if (state.status !== 'answered') return
    const isLast = state.index + 1 >= state.questions.length
    const quip = draw(isLast ? endCategory(state.correctCount, state.questions.length) : 'idle')
    dispatch({ type: 'NEXT', quip })
    if (isLast) {
      onFinish?.({
        score: state.score,
        bestStreak: state.bestStreak,
        correctCount: state.correctCount,
      })
    }
  }, [state, draw, onFinish])

  const restart = useCallback(
    () => dispatch({ type: 'RESTART', questions: createGame(countries), quip: draw('idle') }),
    [countries, draw],
  )

  return {
    state,
    question: state.questions[state.index],
    nextQuestion: state.questions[state.index + 1] ?? null,
    total: state.questions.length,
    answer,
    skip,
    next,
    restart,
  }
}
