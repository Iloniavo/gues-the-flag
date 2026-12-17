import { motion } from 'motion/react'
import './HostAvatar.css'

// Le Capitaine Colvert : vieux colvert cartographe, personnage original du jeu.
// Poses : 'thinking' (réflexion blasée), 'impressed' (victoire faussement impressionnée),
// 'disappointed' (déception théâtrale). Les poses sont des transitions CSS sur des groupes SVG ;
// la réaction globale (sursaut, affaissement) est jouée par Motion.

const REACTIONS = {
  thinking: { y: 0, rotate: 0 },
  impressed: { y: [0, -10, 0, -4, 0], rotate: 0, transition: { duration: 0.55 } },
  disappointed: { y: [0, 4, 2], rotate: [0, -3, 2, 0], transition: { duration: 0.6 } },
}

export default function HostAvatar({ pose = 'thinking' }) {
  return (
    <motion.div
      className="duck"
      data-pose={pose}
      animate={pose}
      variants={REACTIONS}
      initial={false}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 240" className="duck__svg" focusable="false">
        <defs>
          <radialGradient id="colvert-head" cx="0.38" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#3fc08c" />
            <stop offset="0.45" stopColor="#1d7d58" />
            <stop offset="1" stopColor="#0f4a37" />
          </radialGradient>
          <linearGradient id="colvert-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a9a397" />
            <stop offset="1" stopColor="#7d776c" />
          </linearGradient>
          <linearGradient id="colvert-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f0c565" />
            <stop offset="1" stopColor="#b07d22" />
          </linearGradient>
          <clipPath id="colvert-eye-r">
            <ellipse cx="111" cy="76" rx="7.5" ry="8.5" />
          </clipPath>
          <clipPath id="colvert-eye-l">
            <ellipse cx="86" cy="77" rx="6" ry="7.5" />
          </clipPath>
        </defs>

        {/* Pattes */}
        <g fill="#e8893a">
          <path d="M70 226 q12 -10 26 0 q-13 6 -26 0z" />
          <path d="M104 226 q12 -10 26 0 q-13 6 -26 0z" />
        </g>

        {/* Corps */}
        <g className="duck__body">
          <path
            d="M100 112 C140 112 156 150 154 180 C152 212 128 228 100 228 C72 228 48 212 46 180 C44 150 60 112 100 112 Z"
            fill="url(#colvert-body)"
          />
          {/* Poitrail châtain du colvert */}
          <path d="M100 118 C126 118 138 136 136 156 C126 170 74 170 64 156 C62 136 74 118 100 118 Z" fill="#7b4a33" />
          <path d="M72 186 q28 10 56 0" stroke="#6b665d" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M76 200 q24 8 48 0" stroke="#6b665d" strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* Carte roulée serrée contre le flanc */}
          <g className="duck__map">
            <rect x="28" y="170" width="46" height="15" rx="7.5" fill="#efe3c8" />
            <ellipse cx="28" cy="177.5" rx="4" ry="7.5" fill="#d8c8a6" />
            <rect x="46" y="170" width="6" height="15" fill="#ff6b4a" />
          </g>
        </g>

        {/* Aile droite et longue-vue */}
        <g className="duck__wing-r">
          <g className="duck__spyglass">
            <rect x="140" y="168" width="44" height="9" rx="3" fill="url(#colvert-brass)" transform="rotate(-38 142 172)" />
            <rect x="166" y="150" width="20" height="12" rx="3" fill="url(#colvert-brass)" transform="rotate(-38 168 156)" />
            <rect x="152" y="160" width="3" height="10" fill="#8a6118" transform="rotate(-38 153 165)" />
          </g>
          <path d="M134 128 C150 140 156 166 148 188 C140 182 130 160 126 138 Z" fill="#6f6a62" />
          <path d="M144 178 q-6 -16 -12 -34" stroke="#5c5750" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>

        {/* Tête, collier, écharpe, casquette */}
        <g className="duck__head">
          {/* Collier blanc du colvert */}
          <ellipse cx="100" cy="110" rx="22" ry="6" fill="#f4ecdc" />
          {/* Tête verte irisée */}
          <ellipse cx="100" cy="80" rx="32" ry="31" fill="url(#colvert-head)" />

          {/* Yeux (paupières animées par la pose) */}
          <g clipPath="url(#colvert-eye-r)">
            <ellipse cx="111" cy="76" rx="7.5" ry="8.5" fill="#fbf7ee" />
            <circle className="duck__pupil" cx="113" cy="77" r="3.6" fill="#111" />
            <rect className="duck__lid duck__lid--r" x="102" y="66" width="18" height="19" fill="#1a6b4c" />
          </g>
          <g clipPath="url(#colvert-eye-l)">
            <ellipse cx="86" cy="77" rx="6" ry="7.5" fill="#fbf7ee" />
            <circle className="duck__pupil" cx="88" cy="78" r="3.1" fill="#111" />
            <rect className="duck__lid duck__lid--l" x="78" y="68" width="16" height="17" fill="#1a6b4c" />
          </g>

          {/* Sourcils broussailleux gris */}
          <path className="duck__brow duck__brow--r" d="M102 63 L121 61" stroke="#d9d4c7" strokeWidth="4" strokeLinecap="round" />
          <path className="duck__brow duck__brow--l" d="M79 65 L93 64" stroke="#d9d4c7" strokeWidth="4" strokeLinecap="round" />

          {/* Bec */}
          <path d="M108 88 C128 84 146 88 146 96 C146 104 128 106 108 100 Z" fill="#e9b23e" />
          <path d="M110 96 C124 98 136 98 145 97" stroke="#b9831f" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <circle cx="132" cy="90" r="1.4" fill="#8a6118" />

          {/* Écharpe corail */}
          <path d="M74 106 C90 116 110 116 126 106 L128 116 C110 126 90 126 72 116 Z" fill="#ff6b4a" />
          <path d="M112 118 L124 152 L114 150 L106 120 Z" fill="#e85a3a" />

          {/* Casquette de capitaine */}
          <g className="duck__cap">
            <path d="M66 58 C66 36 82 26 102 26 C122 26 136 36 136 56 Z" fill="#16243f" />
            <rect x="66" y="50" width="70" height="9" rx="2" fill="#ff6b4a" />
            <path d="M68 58 C92 54 120 54 148 62 C132 68 96 66 68 62 Z" fill="#0b1222" />
            <circle cx="101" cy="40" r="6.5" fill="url(#colvert-brass)" />
            <path d="M101 35 L103 40 L101 45 L99 40 Z" fill="#16243f" />
          </g>
        </g>

        {/* Aile gauche, dessinée après la tête : en déception, elle se pose sur le front */}
        <g className="duck__wing-l">
          <path d="M66 128 C50 140 44 166 52 188 C60 182 70 160 74 138 Z" fill="#6f6a62" />
          <path d="M56 178 q6 -16 12 -34" stroke="#5c5750" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </motion.div>
  )
}
