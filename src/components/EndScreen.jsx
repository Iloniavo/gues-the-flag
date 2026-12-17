import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { Award, Home, RotateCcw } from 'lucide-react'
import HostAvatar from './HostAvatar.jsx'
import './EndScreen.css'

const scoreFormat = new Intl.NumberFormat('fr-FR')

function endPose(correctCount) {
  if (correctCount >= 7) return 'impressed'
  if (correctCount >= 4) return 'thinking'
  return 'disappointed'
}

export default function EndScreen({
  score,
  correctCount,
  total,
  bestStreak,
  quip,
  records,
  summary,
  onRestart,
  onHome,
}) {
  const titleRef = useRef(null)
  const isNewRecord = summary?.isNewRecord ?? false
  const hadPreviousRecord = (summary?.previousBest ?? 0) > 0

  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  return (
    <motion.section
      className="end"
      aria-labelledby="end-title"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <div className="end__host">
        <HostAvatar pose={endPose(correctCount)} />
      </div>

      <span className="stamp">C’est plié</span>
      <h1 className="end__title" id="end-title" ref={titleRef} tabIndex={-1}>
        Score final
      </h1>
      <p className="end__score">{scoreFormat.format(score)}</p>

      {isNewRecord && (
        <motion.p
          className="end__record"
          initial={{ opacity: 0, scale: 0.6, rotate: -14 }}
          animate={{ opacity: 1, scale: 1, rotate: -4 }}
          transition={{ type: 'spring', stiffness: 380, damping: 14, delay: 0.25 }}
        >
          <Award size={18} aria-hidden="true" />
          {hadPreviousRecord ? 'Nouveau record' : 'Premier record'}
        </motion.p>
      )}

      <blockquote className="end__quip">
        <p>{quip}</p>
        <footer>Capitaine Colvert</footer>
      </blockquote>

      <dl className="end__stats">
        <div>
          <dt>Bonnes réponses</dt>
          <dd>
            {correctCount} / {total}
          </dd>
        </div>
        <div>
          <dt>Meilleure série</dt>
          <dd>{bestStreak}</dd>
        </div>
        <div>
          <dt>Record</dt>
          <dd className="end__best">{scoreFormat.format(records.bestScore)}</dd>
        </div>
      </dl>

      {isNewRecord && hadPreviousRecord && (
        <p className="end__note">Ancien record&nbsp;: {scoreFormat.format(summary.previousBest)}</p>
      )}

      <div className="end__actions">
        <button type="button" className="btn btn--coral" onClick={onRestart}>
          <RotateCcw size={18} aria-hidden="true" />
          On remet ça
        </button>
        <button type="button" className="btn btn--ghost" onClick={onHome}>
          <Home size={18} aria-hidden="true" />
          Accueil
        </button>
      </div>

      <p className="end__note">
        {records.gamesPlayed} {records.gamesPlayed > 1 ? 'parties jouées' : 'partie jouée'} sur cet
        appareil · meilleure série tous temps&nbsp;: {records.bestStreak}
      </p>
    </motion.section>
  )
}
