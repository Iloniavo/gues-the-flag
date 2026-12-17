# Guess the Flag

Jeu de devinettes de drapeaux en React. Dix drapeaux, quatre réponses, et un animateur, le Capitaine Colvert, qui commente chaque réponse sans grand enthousiasme.

## Règles

- Une partie compte 10 questions. Chaque question montre un drapeau et propose quatre pays.
- Une bonne réponse rapporte 100 points, plus un bonus de série : 100, 125, 150, 175, puis 200 au maximum. Le score maximal d'une partie est de 1 750 points.
- Une erreur ne retire aucun point, mais remet la série à zéro.
- Les trois mauvaises réponses proposées sont tirées de préférence dans la même région que la bonne. Les drapeaux presque identiques (Tchad et Roumanie, Indonésie et Monaco) ne sont jamais proposés dans la même question.
- Le meilleur score, la meilleure série, le dernier score et le nombre de parties jouées sont conservés dans le navigateur (`localStorage`, clé `gtf:v1`). Aucun compte n'est nécessaire.
- Si un drapeau ne se charge pas, par exemple hors ligne, la question peut être passée, sans point ni perte de série.

Commandes au clavier : les touches 1 à 4 choisissent une réponse, Entrée passe à la question suivante.

## Démarrer

Il faut Node.js 22.12 ou plus récent.

```bash
npm install
npm run dev       # serveur de développement
npm run lint      # ESLint
npm run build     # build de production dans dist/
npm run preview   # sert dist/ en local pour vérifier le build
```

## Structure

```
src/
  data/countries.js     195 pays (193 membres de l'ONU, plus le Vatican et la Palestine), noms en français
  game/                 logique sans interface : questions, score, état de la partie, répliques, sauvegarde
  hooks/                useGame, useRecords, usePreloadFlag
  components/           écrans et composants (HostAvatar = le Capitaine Colvert en SVG)
  styles/               variables de design (tokens.css) et styles globaux
```

## Données et dépendances

- **Pays** : liste figée dans le projet, sans appel réseau au démarrage.
- **Drapeaux** : SVG chargés depuis [FlagCDN](https://flagcdn.com) (`https://flagcdn.com/{code}.svg`). Ils nécessitent une connexion internet.
- **Bibliothèques** : [Motion](https://motion.dev) pour les animations, [Lucide](https://lucide.dev) pour les icônes, et les polices Fraunces, Inter et JetBrains Mono via Fontsource (servies avec l'application, sans CDN).
- **Pas de backend** : aucune clé API, aucune variable d'environnement, aucune base de données.

## Accessibilité

- On peut jouer entièrement au clavier, et le focus suit la partie.
- Le résultat de chaque réponse, avec la réplique de l'animateur, est annoncé aux lecteurs d'écran.
- Le texte alternatif du drapeau ne révèle pas le pays.
- Les contrastes atteignent le niveau AA. Les bonnes et mauvaises réponses se distinguent aussi par une icône et un texte, pas seulement par la couleur.
- Le réglage système de réduction des animations est respecté.

## Déploiement

L'application est un site statique : n'importe quel hébergeur de fichiers statiques convient.

| Réglage | Valeur |
|---|---|
| Commande de build | `npm run build` |
| Dossier publié | `dist` |
| Variables d'environnement | aucune |
| Réécriture d'URL | aucune (pas de routes) |

- **Netlify** : `netlify.toml` contient déjà ces réglages. Importez le dépôt Git dans Netlify, ou faites glisser le dossier `dist` sur [app.netlify.com/drop](https://app.netlify.com/drop) après un `npm run build`.
- **Vercel** : importez le dépôt Git ; le préréglage « Vite » est détecté automatiquement. Vous pouvez aussi lancer `npx vercel` depuis le projet.

Une fois le dépôt Git connecté, chaque push déclenche un nouveau déploiement.
