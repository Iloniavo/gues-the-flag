import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { Compass, Flag, Flame, Keyboard, Play, ShieldCheck, Trophy } from 'lucide-react'
import HostAvatar from './HostAvatar.jsx'
import { PLAYER_NAME } from '../game/quips.js'
import './HomeScreen.css'

const scoreFormat = new Intl.NumberFormat('fr-FR')

const RULES = [
  {
    icon: Flag,
    title: '10 drapeaux',
    text: 'Un drapeau, quatre pays. Un seul est le bon. Pour toi, c’est déjà un de trop.',
  },
  {
    icon: Flame,
    title: 'Bonus de série',
    text: 'Jusqu’à 200 points si t’enchaînes. Écrit pour la forme, ça t’arrivera jamais.',
  },
  {
    icon: ShieldCheck,
    title: 'Zéro malus',
    text: 'Une erreur te coûte aucun point. Juste ta dignité. Il t’en reste plus beaucoup.',
  },
  {
    icon: Keyboard,
    title: 'Au clavier',
    text: 'Touches 1 à 4 pour répondre. Remonte tes lunettes pour les trouver.',
  },
]

// `focusTitle` : vrai quand on revient sur l'accueil depuis une partie (pas au premier chargement).
export default function HomeScreen({ records, onStart, focusTitle = false }) {
  const titleRef = useRef(null)
  const hasPlayed = records.gamesPlayed > 0

  useEffect(() => {
    if (focusTitle) titleRef.current?.focus()
  }, [focusTitle])

  return (
    <motion.section
      className="home"
      aria-labelledby="home-title"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <div className="home__hero">
        <div className="home__intro">
          <span className="stamp">
            <Compass size={12} aria-hidden="true" />
            Club des cas désespérés
          </span>
          <h1 className="home__title" id="home-title" ref={titleRef} tabIndex={-1}>
            Guess the Flag
          </h1>
          <p className="home__tagline">
            Dix drapeaux, quatre choix, et un vieux capitaine qui va défoncer {PLAYER_NAME} à chaque
            erreur. Spoiler : elle va en faire dix.
          </p>

          <button type="button" className="btn btn--coral btn--lg home__cta" onClick={onStart}>
            <Play size={20} aria-hidden="true" fill="currentColor" />
            {hasPlayed ? 'Reviens te faire humilier' : 'Viens te faire humilier'}
          </button>
        </div>

        <figure className="home__host">
          <div className="home__portrait">
            <HostAvatar pose="impressed" />
          </div>
          <figcaption>
            <p className="home__bubble">
              Oh putain, c’est toi {PLAYER_NAME} ? On m’avait prévenu, mais pas à ce point. Des
              études en commerce international, des culs de bouteille sur le nez, un cœur en
              miettes, et t’es pas foutue de reconnaître le drapeau de la France. Ramène-toi,
              abrutie, je vais te détruire.
            </p>
            <p className="home__signature">Capitaine Colvert · cartographe, rentier, ton pire cauchemar</p>
          </figcaption>
        </figure>
      </div>

      <ul className="home__rules" aria-label="Règles du jeu">
        {RULES.map(({ icon: Icon, title, text }) => (
          <li key={title} className="home__rule">
            <Icon className="home__rule-icon" size={22} strokeWidth={1.75} aria-hidden="true" />
            <div>
              <h2 className="home__rule-title">{title}</h2>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ul>

      {hasPlayed && (
        <dl className="home__records" aria-label="Tes records sur cet appareil">
          <div>
            <dt>
              <Trophy size={14} aria-hidden="true" />
              Record
            </dt>
            <dd className="home__best">{scoreFormat.format(records.bestScore)}</dd>
          </div>
          <div>
            <dt>Meilleure série</dt>
            <dd>{records.bestStreak}</dd>
          </div>
          <div>
            <dt>Dernière partie</dt>
            <dd>{records.lastScore === null ? '—' : scoreFormat.format(records.lastScore)}</dd>
          </div>
          <div>
            <dt>Parties jouées</dt>
            <dd>{records.gamesPlayed}</dd>
          </div>
        </dl>
      )}
    </motion.section>
  )
}
