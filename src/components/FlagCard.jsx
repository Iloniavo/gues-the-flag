import { useState } from 'react'
import { Globe2, ImageOff, SkipForward } from 'lucide-react'
import { flagUrl } from '../data/countries.js'
import './FlagCard.css'

// Remonté (key) à chaque question : l'état de chargement repart de zéro.
function FlagImage({ code, alt, onSkip }) {
  const [status, setStatus] = useState('loading')

  return (
    <div className="flagcard__mat" data-status={status}>
      {status !== 'error' && (
        <img
          className="flagcard__img"
          src={flagUrl(code)}
          alt={alt}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
      )}
      {status === 'loading' && (
        <div className="flagcard__placeholder" aria-hidden="true">
          <Globe2 size={40} strokeWidth={1.25} />
        </div>
      )}
      {status === 'error' && (
        <div className="flagcard__placeholder flagcard__placeholder--error">
          <ImageOff size={36} strokeWidth={1.25} aria-hidden="true" />
          <p>Le drapeau il a pas suivi. Check ta connexion.</p>
          {onSkip && (
            <button type="button" className="flagcard__skip" onClick={onSkip}>
              <SkipForward size={16} aria-hidden="true" />
              On passe à la suite
            </button>
          )}
        </div>
      )}
    </div>
  )
}

// `onSkip` : fourni tant que la question attend une réponse ; proposé si le drapeau ne charge pas.
export default function FlagCard({ code, index, total, titleRef, onSkip }) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <figure className="flagcard">
      <div className="flagcard__head">
        <span className="stamp">Fiche n° {number}</span>
        <h2 className="flagcard__title" id="question-title" ref={titleRef} tabIndex={-1}>
          C’est le drapeau de qui, ça, abrutie&#8239;?
        </h2>
      </div>

      <FlagImage
        key={code}
        code={code}
        alt={`Drapeau à identifier, question ${index + 1} sur ${total}`}
        onSkip={onSkip}
      />

      <figcaption className="flagcard__foot" aria-hidden="true">
        <span>Lat. ??° · Long. ??°</span>
        <span>Provenance&nbsp;: à déterminer</span>
      </figcaption>
    </figure>
  )
}
