import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Flag } from 'lucide-react'
import TopBar from './TopBar.jsx'
import FlagCard from './FlagCard.jsx'
import AnswerGrid from './AnswerGrid.jsx'
import HostPanel from './HostPanel.jsx'
import { SKIPPED } from '../game/gameReducer.js'
import { usePreloadFlag } from '../hooks/usePreloadFlag.js'
import './GameScreen.css'

function resultText(isCorrect, isSkipped, points, answerName) {
  if (isSkipped) return `Question zappée. C’était\u00a0: ${answerName}.`
  return isCorrect
    ? `Validé, +${points} points.`
    : `Raté, c’était\u00a0: ${answerName}.`
}

export default function GameScreen({ game, bestScore }) {
  const { state, question, nextQuestion, total, answer, skip, next } = game
  const { status, index, selectedCode, score, streak, results, lastPoints, quip } = state
  const answered = status === 'answered'
  const isLast = index + 1 >= total
  const isSkipped = answered && selectedCode === SKIPPED
  const isCorrect = answered && selectedCode === question.answer.code
  const pose = !answered || isSkipped ? 'thinking' : isCorrect ? 'impressed' : 'disappointed'
  const feedbackTone = isSkipped ? undefined : pose

  usePreloadFlag(nextQuestion?.answer.code)

  const titleRef = useRef(null)
  const nextRef = useRef(null)

  // Focus : bouton « suivant » après une réponse, titre de la question ensuite.
  useEffect(() => {
    if (status === 'answered') nextRef.current?.focus()
    else if (status === 'playing' && index > 0) titleRef.current?.focus()
  }, [status, index])

  // Raccourcis clavier 1 à 4.
  useEffect(() => {
    if (status !== 'playing') return
    function onKeyDown(event) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return
      const n = Number(event.key)
      if (Number.isInteger(n) && n >= 1 && n <= question.options.length) {
        answer(question.options[n - 1].code)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [status, question, answer])

  return (
    <div className="game">
      <TopBar
        index={index}
        total={total}
        results={results}
        score={score}
        streak={streak}
        bestScore={bestScore}
      />

      <div className="game__stage">
        <HostPanel pose={pose} quip={quip} />

        <section className="game__board" aria-labelledby="question-title">
          <FlagCard
            code={question.answer.code}
            index={index}
            total={total}
            titleRef={titleRef}
            onSkip={answered ? undefined : skip}
          />

          <AnswerGrid
            options={question.options}
            answerCode={question.answer.code}
            selectedCode={selectedCode}
            onAnswer={answer}
          />

          <div className="game__footer">
            {/* Région annoncée aux technologies d'assistance : résultat factuel + réplique */}
            <p
              className="game__result"
              role="status"
              data-correct={answered && !isSkipped ? isCorrect : undefined}
            >
              {answered && (
                <>
                  <motion.span
                    key={`${index}-${lastPoints}`}
                    className="game__result-tag"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 600, damping: 18 }}
                  >
                    +{lastPoints}
                  </motion.span>
                  <span>{resultText(isCorrect, isSkipped, lastPoints, question.answer.name)}</span>
                  <span className="visually-hidden"> Capitaine Colvert&nbsp;: {quip}</span>
                </>
              )}
            </p>
            {/* Petits écrans : la bulle de l'animateur est hors champ, la réplique est reprise ici */}
            {answered && (
              <motion.p
                key={quip}
                className="game__quip"
                data-pose={feedbackTone}
                aria-hidden="true"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
              >
                {quip}
              </motion.p>
            )}
            {answered && (
              <motion.button
                ref={nextRef}
                type="button"
                className="btn btn--coral"
                onClick={next}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
              >
                {isLast ? (
                  <>
                    Voir mon score <Flag size={18} aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Suivant <ArrowRight size={18} aria-hidden="true" />
                  </>
                )}
              </motion.button>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
