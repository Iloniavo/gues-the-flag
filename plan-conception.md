# Plan de conception — Guess the Flag

## Contexte du projet

Le projet repose sur React 19 et Vite. L’interface actuelle est encore celle du modèle de démarrage ; l’objectif est de la remplacer par un jeu de devinettes de drapeaux soigné, responsive et immédiatement jouable.

## Direction artistique

Créer l’ambiance d’un **club d’exploration moderne** : fond ivoire, surfaces bleu nuit, accents corail ou vert vif, typographie éditoriale et détails inspirés des atlas et des passeports.

Le drapeau doit rester au centre de l’écran et être reconnaissable au premier coup d’œil. L’interface doit respirer, avec une hiérarchie visuelle claire entre le drapeau, les réponses, la progression et le score.

Le ton général est **sarcastique, pince-sans-rire et bon enfant**. L’humour taquine la situation et le jeu, pas la valeur ou l’intelligence du joueur : les piques restent légères, sans humiliation ni agressivité.

## Écrans et éléments de l’interface

- **Écran de jeu** : drapeau, quatre réponses, progression de la partie et score.
- **Avatar animateur** : illustration SVG avec une personnalité sarcastique et des poses « réflexion blasée », « victoire faussement impressionnée » et « déception théâtrale ».
- **Retour de réponse** : message animé, sarcastique et adapté au résultat ; la bonne réponse est révélée en cas d’erreur.
- **Écran de fin** : score final, série de bonnes réponses et option pour rejouer.

### Exemples de ton

- Bonne réponse : « Impressionnant. La carte du monde peut rester accrochée. »
- Mauvaise réponse : « Pas tout à fait. Ce drapeau a pourtant fait de son mieux. »
- Fin de partie : « Voilà votre score. Les atlas ne commenteront pas. »

Les textes doivent varier pour éviter les répétitions, tout en gardant la même voix sarcastique. Les animations de l’avatar renforcent la blague sans gêner la lecture ni ralentir la partie.

## Parcours et règles du jeu

1. Une partie comporte **10 questions**.
2. Chaque question présente un drapeau et quatre pays possibles.
3. Après la réponse, les choix sont verrouillés et un message animé affiche le résultat.
4. Chaque bonne réponse rapporte **100 points**, avec un bonus de série.
5. Une erreur ne retire pas de points.
6. Le score et le meilleur score sont conservés dans le navigateur, sans compte utilisateur.

## Librairies et données

- **React + Vite** : déjà présents dans le projet ; utilisés pour l’application et le développement local.
- **Motion** (`motion/react`) : transitions, feedback animé et réactions de l’avatar. Les animations doivent respecter le réglage de réduction des animations du système.
- **Lucide React** : icônes réelles et cohérentes, sans emojis.
- **Données locales des pays** : petit jeu de données préparé à l’avance pour que le jeu puisse démarrer sans dépendre d’un appel réseau.
- **REST Countries** : source possible pour constituer les données des pays et leurs codes.
- **FlagCDN** : source des drapeaux SVG, chargés par code pays.

### Dépendances réseau

Aucun backend, compte utilisateur ou clé API n’est nécessaire pour cette première version. Les drapeaux hébergés sur un CDN nécessitent une connexion internet.

## Déploiement gratuit de l’application React

Le produit attendu est une **application React interactive**, avec son interface et sa logique de jeu exécutées dans le navigateur. Elle doit pouvoir être publiée simplement sur les offres gratuites de Vercel, Netlify ou d’un hébergeur équivalent. Vite génère les fichiers de production de l’application React ; cela ne change pas sa nature de jeu interactif.

Pour éviter d’imposer des services payants à la première version, les questions, le calcul du score et la sauvegarde du meilleur score restent gérés par l’application, sans serveur ni base de données. Aucun compte, secret ou variable d’environnement ne doit être nécessaire au déploiement.

Configuration de déploiement prévue :

- **Commande de build** : `npm run build`
- **Dossier de sortie Vite** : `dist`
- **Mise en ligne** : connexion facultative au dépôt Git pour déclencher automatiquement un nouveau déploiement à chaque mise à jour.
- **Navigation** : si des routes React sont ajoutées, configurer la réécriture nécessaire pour que l’application s’ouvre aussi lors d’un accès direct ou d’un rafraîchissement de route.

Les drapeaux chargés depuis FlagCDN nécessitent une connexion internet. Les données de pays restent disponibles dans l’application ; les SVG des drapeaux pourront également être intégrés au projet pour supprimer cette dépendance au CDN.

Un classement partagé ou des comptes utilisateurs nécessiteraient un service backend ou serverless. Ces fonctionnalités ne font pas partie de la première version ; elles pourront être étudiées séparément en fonction des limites des offres gratuites.

## Étapes de réalisation

1. Remplacer l’écran Vite par la structure de jeu et définir le système visuel.
2. Ajouter les données de pays, la sélection des questions et le calcul des points.
3. Construire l’avatar et les animations de réponse.
4. Ajouter la sauvegarde locale, l’écran de fin et la fonction pour rejouer.
5. Vérifier les tailles d’écran, la navigation clavier, le contraste et le déroulement d’une partie.
6. Vérifier le build de production et le lint, puis confirmer que l’application React compilée se déploie sur Vercel, Netlify ou un hébergeur équivalent.

## Accessibilité et qualité

- Rendre les choix accessibles au clavier.
- Veiller à la lisibilité et au contraste des textes et des contrôles.
- Annoncer le résultat d’une réponse aux technologies d’assistance.
- Respecter la préférence système de réduction des animations.
- Vérifier l’affichage sur mobile et sur ordinateur.

## Organisation du développement

Le rôle de l’agent principal est de guider la conception, préciser les tâches et vérifier le résultat. Les tâches d’implémentation peuvent être confiées à Claude Code si celui-ci est disponible dans l’environnement de développement ; l’agent principal reste responsable de la revue et de la validation.
