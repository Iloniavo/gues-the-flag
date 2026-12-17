import { motion } from 'motion/react'
import { Compass, Flame, Trophy } from 'lucide-react'
import './TopBar.css'

const scoreFormat = new Intl.NumberFormat('fr-FR')

function pipState(i, index, results) {
  if (i < results.length) {
    if (results[i] === null) return 'skipped'
    return results[i] ? 'correct' : 'wrong'
  }
  if (i === index) return 'current'
  return 'upcoming'
}

export default function TopBar({ index, total, results, score, streak, bestScore }) {
  return (
    <header className="topbar">
      <h1 className="topbar__brand">
        <Compass className="topbar__logo" aria-hidden="true" size={22} strokeWidth={1.75} />
        <span>Guess the Flag</span>
      </h1>

      <div className="topbar__progress">
        <p className="topbar__counter">
          <span className="visually-hidden">Question </span>
          <span className="topbar__num">{String(index + 1).padStart(2, '0')}</span>
          <span aria-hidden="true"> / </span>
          <span className="visually-hidden"> sur </span>
          {String(total).padStart(2, '0')}
        </p>
        <ol className="topbar__pips" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <li key={i} className="topbar__pip" data-state={pipState(i, index, results)} />
          ))}
        </ol>
      </div>

      <dl className="topbar__stats">
        <div className="topbar__stat">
          <dt>Score</dt>
          <dd className="topbar__score">
            <motion.span
              key={score}
              initial={score > 0 ? { scale: 1.3, color: 'var(--c-green)' } : false}
              animate={{ scale: 1, color: 'var(--c-ivory)' }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              style={{ display: 'inline-block' }}
            >
              {scoreFormat.format(score)}
            </motion.span>
          </dd>
        </div>
        <div className="topbar__stat" data-hot={streak >= 2 || undefined}>
          <dt>
            <Flame aria-hidden="true" size={14} strokeWidth={2} />
            Série
          </dt>
          <dd>{streak}</dd>
        </div>
        <div className="topbar__stat topbar__stat--record">
          <dt>
            <Trophy aria-hidden="true" size={14} strokeWidth={2} />
            Record
          </dt>
          <dd>{scoreFormat.format(Math.max(bestScore, score))}</dd>
        </div>
      </dl>
    </header>
  )
}
