import { AnimatePresence, motion } from 'motion/react'
import HostAvatar from './HostAvatar.jsx'
import './HostPanel.css'

// Animateur + bulle. La bulle est décorative pour les lecteurs d'écran :
// la réplique est aussi lue via la région de statut du jeu.
export default function HostPanel({ pose, quip }) {
  return (
    <aside className="host" aria-label="Animateur : Capitaine Colvert">
      <div className="host__portrait">
        <HostAvatar pose={pose} />
      </div>
      <div className="host__body">
        <p className="host__name">
          Capitaine Colvert
          <span className="host__role">Cartographe, rentier, juge</span>
        </p>
        <div className="host__bubble-wrap" aria-hidden="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={quip}
              className="host__bubble"
              data-pose={pose}
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            >
              {quip}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </aside>
  )
}
