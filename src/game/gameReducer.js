import { pointsFor } from './scoring.js'
import { OPENING_QUIP } from './quips.js'

// Reducer pur : tout tirage aléatoire (questions, répliques) est fait avant le dispatch.

export const SKIPPED = '__skipped__'

export function createInitialState(questions, quip = OPENING_QUIP) {
  return {
    quip,
    status: 'playing', // 'playing' | 'answered' | 'finished'
    questions,
    index: 0,
    selectedCode: null,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    lastPoints: 0,
    results: [], // true / false par question répondue, null si passée
  }
}

export function gameReducer(state, action) {
  switch (action.type) {
    case 'ANSWER': {
      if (state.status !== 'playing') return state
      const question = state.questions[state.index]
      const isCorrect = action.code === question.answer.code
      const streak = isCorrect ? state.streak + 1 : 0
      const points = isCorrect ? pointsFor(streak) : 0
      return {
        ...state,
        status: 'answered',
        selectedCode: action.code,
        score: state.score + points,
        streak,
        bestStreak: Math.max(state.bestStreak, streak),
        correctCount: state.correctCount + (isCorrect ? 1 : 0),
        lastPoints: points,
        results: [...state.results, isCorrect],
        quip: action.quip ?? state.quip,
      }
    }

    // Drapeau impossible à charger : la question est passée, sans point ni rupture de série.
    case 'SKIP': {
      if (state.status !== 'playing') return state
      return {
        ...state,
        status: 'answered',
        selectedCode: SKIPPED,
        lastPoints: 0,
        results: [...state.results, null],
        quip: action.quip ?? state.quip,
      }
    }

    case 'NEXT': {
      if (state.status !== 'answered') return state
      const quip = action.quip ?? state.quip
      if (state.index + 1 >= state.questions.length) {
        return { ...state, status: 'finished', quip }
      }
      return {
        ...state,
        status: 'playing',
        index: state.index + 1,
        selectedCode: null,
        lastPoints: 0,
        quip,
      }
    }

    case 'RESTART':
      return createInitialState(action.questions, action.quip)

    default:
      return state
  }
}
