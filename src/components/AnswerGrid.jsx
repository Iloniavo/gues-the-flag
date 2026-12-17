import { Check, X } from 'lucide-react'
import './AnswerGrid.css'

function answerState(code, answerCode, selectedCode) {
  if (selectedCode === null) return 'idle'
  if (code === answerCode) return 'correct'
  if (code === selectedCode) return 'wrong'
  return 'dimmed'
}

const STATE_LABEL = {
  correct: ' — bonne réponse',
  wrong: ' — votre réponse, incorrecte',
}

export default function AnswerGrid({ options, answerCode, selectedCode, onAnswer }) {
  const locked = selectedCode !== null

  return (
    <ul className="answers" aria-labelledby="question-title">
      {options.map((option, i) => {
        const state = answerState(option.code, answerCode, selectedCode)
        return (
          <li key={option.code}>
            <button
              type="button"
              className="answer"
              data-state={state}
              disabled={locked}
              onClick={() => onAnswer(option.code)}
            >
              <kbd className="answer__key" aria-hidden="true">
                {i + 1}
              </kbd>
              <span className="answer__label">
                {option.name}
                {STATE_LABEL[state] && <span className="visually-hidden">{STATE_LABEL[state]}</span>}
              </span>
              <span className="answer__icon" aria-hidden="true">
                {state === 'correct' && <Check size={20} strokeWidth={2.5} />}
                {state === 'wrong' && <X size={20} strokeWidth={2.5} />}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
