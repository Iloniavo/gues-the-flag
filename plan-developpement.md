# Plan de développement — Guess the Flag

Ce plan découle de [plan-conception.md](plan-conception.md). Il découpe la réalisation en lots livrables, chacun avec ses fichiers, ses tâches et ses critères de validation. Chaque lot peut être confié à un agent d’implémentation puis relu et validé avant de passer au suivant.

## État de départ

- Modèle Vite + React 19 en JavaScript (`.jsx`), ESLint configuré (règles React Hooks + React Refresh).
- Aucune dépendance installée (`node_modules` absent), pas de dépôt git.
- Environnement : Node 26, npm 11.
- À nettoyer : `src/App.jsx`, `src/App.css`, `src/index.css`, `src/assets/*`, `public/icons.svg`, `index.html` (`lang="en"`, titre générique).

## Avancement

| Lot | État |
|---|---|
| 0 — Préparation | Fait (git reporté) |
| 1 — Système visuel | Fait |
| 2 — Données et logique | Fait — 195 pays, partie jouable de bout en bout |
| 3 — Avatar et retour de réponse | Fait — Capitaine Colvert en SVG (3 poses), 84 répliques sans répétition |
| 4 — Sauvegarde, fin, rejouer | Fait — records locaux (`gtf:v1`), « Nouveau record », préchargement, question passable hors ligne |
| 5 — Qualité et accessibilité | Fait (contrôles automatisés) — reste à faire à la main : lecteur d’écran (NVDA ou Narrateur) et vrai téléphone |
| 6 — Build et déploiement | Prêt — lint, build et partie complète vérifiés sur le build de production ; `netlify.toml` et README rédigés. Reste : la mise en ligne (compte Vercel/Netlify du client) |

## Décisions techniques proposées (à valider)

Le plan de conception laisse ces points ouverts. Voici les choix retenus par défaut ; ils peuvent être modifiés avant le démarrage du lot concerné.

| Sujet | Proposition | Raison |
|---|---|---|
| Langue | Interface et noms de pays en **français** ; `lang="fr"` | Cohérent avec le ton et les exemples |
| Bonus de série | `bonus = min((série − 1) × 25, 100)` → 100, 125, 150, 175, puis 200 max par question | Simple, lisible, plafonné ; score max d’une partie : **1 750** |
| Passage à la question suivante | Bouton « Question suivante » (focus automatique, touche Entrée) plutôt qu’un passage automatique | Laisse le temps de lire la réplique et le résultat annoncé aux lecteurs d’écran |
| Jeu de pays | 193 États membres de l’ONU + 2 observateurs (Vatican, Palestine) : `code` ISO alpha-2, `name` FR, `region` | Couverture complète, données figées dans le projet |
| Choix des leurres | 3 pays tirés en priorité dans la **même région** que la bonne réponse | Rend les questions intéressantes sans être injustes |
| Drapeaux quasi identiques | Ne jamais réunir dans une même question Tchad/Roumanie ni Indonésie/Monaco | Évite les questions impossibles |
| Polices | Paquets `@fontsource` (servis avec l’app, sans CDN) : serif éditoriale pour les titres (ex. Fraunces), sans-serif pour l’interface, monospace pour les scores et détails « tampon de passeport » | Typographie éditoriale sans dépendance réseau |
| Fond | **Noir** (au lieu de l’ivoire prévu par la conception) ; surfaces bleu nuit, texte ivoire, accents corail et vert vif | Choix validé par le client |
| Avatar | Canard **original** : le **Capitaine Colvert**, vieux colvert cartographe, riche, ronchon et blasé (tête verte irisée, collier blanc, bec orange, casquette de capitaine bleu nuit à bandeau corail, écharpe corail, longue-vue en laiton, carte roulée serrée comme un trésor) | Personnage propre au jeu, sans reprise d’un personnage existant |
| Ton des messages | **Langage de cité, roast cruel et humour noir**, écrit pour une joueuse précise, **Fandresena** (études en commerce international et logistique, lunettes, en goumin), fan d’humour noir. Remplace la règle de la conception « on taquine le jeu, pas le joueur ». Limites : rien sur le suicide ou l’automutilation, rien sur l’origine, rien de sexuel. Prénom centralisé dans `PLAYER_NAME` (`src/game/quips.js`) | Choix validé par le client |
| Page d’accueil | Écran d’accueil : titre, Capitaine Colvert, règles en 4 points, records locaux, bouton « Lancer la partie » ; retour à l’accueil depuis l’écran de fin | Demande du client |
| Tests | **Pas de tests automatisés** ; vérification manuelle dans le navigateur | Choix validé par le client |
| Données sauvegardées | `localStorage` : meilleur score, meilleure série, dernier score | Exigence « score et meilleur score conservés » |
| Routage | Aucun routeur : un état local alterne entre jeu et fin de partie | Pas de réécriture d’URL à configurer au déploiement |

## Architecture cible

```
src/
  main.jsx                  point d’entrée, <MotionConfig reducedMotion="user">
  App.jsx                   bascule écran de jeu / écran de fin
  styles/
    tokens.css              couleurs, typographie, espacements, rayons, ombres
    global.css              reset, base, utilitaires (visually-hidden…)
  data/
    countries.js            liste figée { code, name, region }
  game/
    constants.js            QUESTIONS_PER_GAME = 10, BASE_POINTS = 100, règles du bonus
    random.js               shuffle / sample (avec générateur injectable pour les tests)
    questions.js            createGame(countries, rng) → 10 questions { answer, options[4] }
    scoring.js              pointsFor(streak)
    gameReducer.js          états et transitions de la partie
    quips.js                répliques par catégorie + tirage sans répétition
    storage.js              lecture/écriture localStorage protégées (try/catch)
  hooks/
    useGame.js              useReducer + actions (answer, next, restart)
    useBestScore.js         lecture/sauvegarde des records
    usePreloadFlag.js       précharge le drapeau suivant
  components/
    GameScreen.jsx
    TopBar.jsx              progression (n/10), score, série
    FlagCard.jsx            drapeau dans un cadre « fiche d’atlas »
    AnswerGrid.jsx / AnswerButton.jsx
    Feedback.jsx            réplique animée + révélation de la bonne réponse
    HostAvatar.jsx          SVG de l’animateur, 3 poses
    EndScreen.jsx
```

### Modèle d’état de la partie

```
status: 'playing' | 'answered' | 'finished'
questions, index, selectedCode,
score, streak, bestStreak, correctCount,
lastPoints, quip
```

Actions : `ANSWER { code, quip }`, `NEXT { quip? }`, `RESTART { questions }`.

Point d’attention : les reducers React doivent rester **purs** (React 19 en StrictMode les appelle deux fois). Tout tirage aléatoire — questions, répliques — se fait dans le gestionnaire d’événement ou dans l’initialisation paresseuse, puis est passé dans l’action.

## Lots de réalisation

Ordre recommandé : 0 → 1 et 2 en parallèle → 3 → 4 → 5 → 6.

### Lot 0 — Préparation du projet

Tâches
- Dépôt git : à faire plus tard, sur demande (utile pour le déploiement continu Vercel/Netlify).
- `npm install`, puis ajout de `motion`, `lucide-react` et des paquets `@fontsource` choisis.
- Supprimer le contenu du modèle Vite (assets, CSS, `App.jsx` de démonstration).
- `index.html` : `lang="fr"`, titre « Guess the Flag », meta description, nouveau favicon (tampon ou boussole en SVG).

Validation : `npm run dev` affiche une page vide propre, `npm run lint` passe.

### Lot 1 — Système visuel et structure de l’écran de jeu

Tâches
- `tokens.css` : palette (fond noir, surfaces bleu nuit, texte ivoire, accents corail et vert vif, neutres), échelle typographique, espacements, rayons, ombres, durées d’animation.
- Vérifier les contrastes : sur fond noir, l’ivoire, le corail et le vert vif sont lisibles ; sur un bouton corail ou vert, le texte passe en noir ou bleu nuit. Soigner le contour des drapeaux sombres (ex. drapeaux à bande noire) pour qu’ils ne se fondent pas dans le fond.
- Mise en page mobile d’abord. Sur ordinateur, le drapeau reste au centre, avec l’avatar et la réplique à côté ou au-dessus, et les quatre réponses en grille 2 × 2.
- Composants statiques alimentés par des données fictives : `TopBar`, `FlagCard`, `AnswerGrid`, `AnswerButton`, emplacement de l’avatar et du message.
- Détails d’atlas et de passeport : cadre de fiche, numéro de question façon tampon, filet pointillé, icônes Lucide (boussole, globe, trophée, flamme pour la série). Aucun emoji.

Validation : l’écran est lisible et équilibré à 360 px, 768 px et 1280 px ; le drapeau est l’élément dominant.

### Lot 2 — Données et logique de jeu (parallélisable avec le lot 1)

Tâches
- `data/countries.js` : liste figée, constituée une fois à partir de REST Countries (`cca2`, `translations.fra.common`, `region`/`subregion`) puis vérifiée à la main. Un script facultatif `scripts/build-countries.mjs` peut régénérer le fichier ; l’application, elle, ne l’appelle jamais.
- URL des drapeaux : `https://flagcdn.com/{code en minuscules}.svg`.
- `questions.js` : 10 bonnes réponses distinctes par partie, 3 leurres tirés de préférence dans la même région, exclusion des paires quasi identiques, options mélangées.
- `scoring.js` et `gameReducer.js` selon les règles : 100 points par bonne réponse plus le bonus de série, aucune pénalité en cas d’erreur, choix verrouillés après la réponse.
Validation : une partie complète peut être jouée avec l’interface du lot 1, sans avatar ; vérification manuelle des points (série, plafond, aucune pénalité), de l’unicité des questions et du verrouillage des choix.

### Lot 3 — Avatar animateur et retour de réponse

Tâches
- `HostAvatar.jsx` : le Capitaine Colvert en SVG original (vieux colvert cartographe : tête verte irisée, collier blanc, casquette de capitaine bleu nuit, écharpe corail, longue-vue, carte roulée), avec trois poses pilotées par une prop `pose` : `thinking` (réflexion blasée, pendant la question), `impressed` (victoire faussement impressionnée), `disappointed` (déception théâtrale). Animations Motion courtes : sourcil, bras, inclinaison, moins de 600 ms.
- `quips.js` : au moins 12 répliques par catégorie (`correct`, `wrong`, `streak` à partir de 3, `end` selon des tranches de score), sans répétition au sein d’une partie (tirage dans un « sac » mélangé). Le ton reste pince-sans-rire : on taquine le jeu et la situation, jamais le joueur.
- `Feedback.jsx` : réplique animée et points gagnés (« +150 ») ; en cas d’erreur, la bonne réponse est révélée par un état visuel du bouton correct et nommée dans le texte.
- Accessibilité du résultat : région `aria-live="polite"` contenant un texte explicite, par exemple « Correct, +150 points » ou « Raté, la bonne réponse était le Pérou ».
- Le texte alternatif du drapeau ne doit **pas** révéler le pays (« Drapeau à identifier, question 3 sur 10 »).
- `MotionConfig reducedMotion="user"` : avec la réduction des animations activée, on ne garde que des fondus.

Validation : les réactions ne retardent jamais le passage à la question suivante, et avec la réduction des animations activée le jeu reste complet.

### Lot 4 — Sauvegarde locale, écran de fin, rejouer

Tâches
- `storage.js` : clé versionnée (`gtf:v1`), lecture tolérante aux erreurs (navigation privée, JSON corrompu), écriture du meilleur score, de la meilleure série et du dernier score.
- `EndScreen.jsx` : score final, nombre de bonnes réponses sur 10, meilleure série de la partie, meilleur score enregistré, mention « Nouveau record » le cas échéant, réplique de fin et bouton « Rejouer » (focus automatique).
- Le meilleur score reste visible dans la `TopBar` pendant la partie.
- `usePreloadFlag` : précharger le drapeau suivant pour éviter un écran vide. Si un drapeau ne se charge pas (hors ligne), afficher un état de secours et permettre de passer la question.

Validation : après un rechargement de la page, le meilleur score est conservé, et « Rejouer » relance une partie avec de nouvelles questions.

### Lot 5 — Vérifications qualité et accessibilité

Liste de contrôle
- Clavier : Tab, Entrée et Espace suffisent à jouer une partie entière ; focus visible ; le focus est déplacé vers « Question suivante » après une réponse, puis vers le titre ou les réponses de la question suivante.
- Raccourcis facultatifs : touches 1 à 4 pour répondre.
- Contraste AA vérifié sur chaque combinaison texte/fond, ainsi que pour les états correct et incorrect, qui ne doivent pas reposer sur la couleur seule (ajouter une icône et un texte).
- Lecteur d’écran (NVDA ou Narrateur) : annonce de la question, des choix et du résultat.
- Mobile 360 px et 390 px, tablette, ordinateur ; orientation paysage sur téléphone.
- Partie complète jouée de bout en bout, rechargement en cours de partie, stockage bloqué.

Validation : aucun point bloquant ouvert.

### Lot 6 — Build, lint et déploiement

Tâches
- `npm run lint` et `npm run build` passent sans erreur ; `npm run preview` permet de jouer une partie complète.
- Vérifier le poids du bundle (polices limitées aux graisses utilisées).
- Déploiement : build `npm run build`, sortie `dist`, aucune variable d’environnement. Aucune réécriture n’est nécessaire puisqu’il n’y a pas de routes.
- Mettre à jour le `README.md` : lancement, scripts, règles, déploiement.

Validation : l’application est en ligne sur Vercel ou Netlify et jouable depuis un mobile.

## Définition de « terminé » pour chaque lot

1. Lint et build passent.
2. Le comportement a été vérifié dans le navigateur, et pas seulement dans le code.
3. Aucun texte du modèle Vite, aucun emoji, aucune clé ni URL de service autre que FlagCDN.
4. Revue par l’agent principal avant de passer au lot suivant.

## Risques et parades

| Risque | Parade |
|---|---|
| FlagCDN indisponible ou utilisateur hors ligne | Préchargement, état de secours ; intégrer plus tard les SVG dans `public/flags/` (piste déjà prévue par la conception) |
| Noms de pays FR imprécis ou datés | Relecture manuelle de `countries.js` (ex. « Eswatini », « Macédoine du Nord », « Tchéquie ») |
| Humour perçu comme blessant | Relecture des répliques avec la règle « on taquine le jeu, pas le joueur » |
| Animations qui ralentissent la partie | Durées courtes, animations non bloquantes, bouton « Suivant » toujours actif immédiatement |

## Prochaine étape

Valider les décisions du tableau ci-dessus, puis lancer le **lot 0**.
