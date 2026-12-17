import { shuffle } from './random.js'

// Répliques du Capitaine Colvert, en langage de cité cru, écrites pour Fandresena :
// études en commerce international et logistique, lunettes, en goumin, fan d'humour noir.
// Ton : roast ultra vulgaire et sans pitié, gros mots assumés. Limites : rien sur le suicide ou l'automutilation,
// rien sur l'origine, rien de sexuel, pas d'insulte sexiste.

export const PLAYER_NAME = 'Fandresena'

export const OPENING_QUIP = `Première question et j’ai déjà la honte pour toi, ${PLAYER_NAME}. Remonte tes culs de bouteille, abrutie, et essaie de pas tout foirer d’entrée.`

export const QUIPS = {
  // Pendant la question (pose « réflexion blasée »)
  idle: [
    `Allez ${PLAYER_NAME}, branche ton cerveau. Il est en mode avion depuis ta naissance.`,
    'Remonte tes lunettes. Ça va rien changer, mais au moins t’auras l’air de quelqu’un qui réfléchit.',
    'Des études en commerce international et tu bloques devant un putain de rectangle. Tes parents se sont fait arnaquer.',
    'Prends ton temps. Personne t’attend, t’as l’habitude.',
    'Quatre choix, abrutie. Un poisson rouge mort aurait une chance sur quatre. Toi, on parie pas un centime.',
    'Essuie tes verres, ils sont plus sales que ton historique de messages à ton ex.',
    'Tu fais de la logistique et tu sais pas où sont les pays. Les colis tu les envoies comment ? Au feeling ?',
    'Je te vois galérer d’ici, espèce de cassos. Même ma longue-vue a envie de gerber.',
    'Arrête de checker si il a vu ta story et regarde le drapeau. Il l’a vue. Il s’en bat les couilles.',
    'Tu cherches un indice dans mes yeux ? T’es aussi paumée que dans ta vie sentimentale, c’est dire.',
    'Fais pas la bouffonne qui sait. On sait tous que tu captes que dalle, bordel.',
    `Respire, ${PLAYER_NAME}. C’est un drapeau, pas ton ex. Lui au moins il va pas te laisser en vu.`,
  ],

  // Bonne réponse (pose « victoire faussement impressionnée »)
  correct: [
    'Validé. Même une horloge pétée a l’heure juste deux fois par jour. Bravo, t’es une horloge pétée.',
    `Bien vu, ${PLAYER_NAME}. Tes culs de bouteille servent enfin à quelque chose.`,
    'C’est bon ?! Wallah j’suis plus choqué que toi. Qui t’a soufflé, sérieux ?',
    'Bonne réponse. Ton diplôme vient de prendre deux centimes. Il en valait un.',
    'Propre. T’as eu de la chatte ou t’as triché ? Dis la vérité, je jugerai quand même.',
    'Juste. Quelque part, ton prof de commerce international vient de sortir du coma juste pour pleurer.',
    'Validé. Tu vois que quand tu veux, tu peux. Le problème c’est que tu veux jamais, grosse feignasse.',
    'Bien joué. Le hasard il t’aime bien. C’est bien le seul, profite.',
    'C’est ça. Calme-toi, c’est qu’une question, pas une demande en mariage. Ça, t’en verras pas de sitôt.',
    'Bonne réponse. T’emballe pas, la dernière fois que t’as eu de l’espoir, t’as pleuré trois semaines.',
    'Validé. J’le note, parce que ça risque pas de se reproduire avant la fin du monde.',
    'C’est ça. Ça te change de tes choix de merde, hein ?',
  ],

  // Bonne réponse à partir de 3 d'affilée
  streak: [
    'Encore ?! T’as un atlas scotché derrière tes verres, avoue, sale tricheuse.',
    `Trois d’affilée. Qui t’es, et où t’as enterré le cadavre de la vraie ${PLAYER_NAME} ?`,
    'Une série. Enfin une relation qui dure plus de trois jours. Note la date, ça arrivera plus.',
    'Encore juste. Tu te prends pour un GPS ? Lui au moins il sait où il va dans la vie.',
    'La série continue. Profite, tu sais mieux que personne que tout ce qui est beau finit à la poubelle.',
    'Encore une. Tu révises entre deux crises de larmes ou quoi ?',
    'Toujours juste. Arrête, tu vas foutre en l’air ta réputation de cas désespéré.',
    'Encore. Tu vas me faire sourire, et la dernière fois que j’ai souri, un pays a été rayé de la carte.',
    'Série en cours. Ton diplôme sert enfin à un truc. Il était temps, il servait de cale-porte.',
    'Encore bon. Ma casquette tremble. Tes ex aussi, mais de peur que tu les recontactes.',
    'Sans faute pour l’instant. J’attends le crash. Comme tout le monde, comme d’hab.',
    'Imperturbable. C’est chelou. J’vais fouiller les branches de tes lunettes, tricheuse.',
  ],

  // Mauvaise réponse (pose « déception théâtrale »)
  wrong: [
    'Raté. T’as répondu avec tes lunettes dans le sac ou t’es vraiment aussi teubée que ça, putain ?',
    `Non, ${PLAYER_NAME}. Même mon perroquet mort et enterré l’avait.`,
    'Raté. Des années de commerce international pour ça. Va demander un remboursement, t’as été volée.',
    'Faux. Heureusement que tu livres pas les colis toi-même, y’aurait des conteneurs jusqu’au fond de la fosse des Mariannes.',
    'Eh non. Tu cliques vite et tu cliques de la merde. Comme en amour.',
    'Perdu. Fallait réviser au lieu de stalker son profil à 3 h du mat.',
    'Non, bordel de merde. J’ai la honte pour toi. Pour ta famille. Pour ton école. Pour la planète entière.',
    'Raté. T’es en goumin même avec les drapeaux maintenant ? Ils veulent pas de toi non plus.',
    'Pas celui-là. T’as raté le continent, abrutie. Même un pigeon voyageur bourré à la vodka fait mieux.',
    'Faux, débile. Change de lunettes. Ou de cerveau, mais le tien il est hors garantie depuis longtemps.',
    'Raté. Ta chaîne logistique vient de perdre un conteneur, trois cargos, deux ports et toute sa dignité.',
    'Non. T’inquiète, ça arrive à tout le monde. Mais toi t’as l’abonnement premium.',
  ],

  // Question passée faute de drapeau (hors ligne)
  skip: [
    'Le drapeau il est pas venu. Il t’a ghostée, comme l’autre. T’as un don.',
    'Pas de drapeau, pas de question. Sauvée par le wifi, pour une fois que quelqu’un te sauve.',
    'Drapeau introuvable. Il a vu qui jouait et il a pris la fuite. Il a eu raison.',
    'Zappé. Profite, c’est la seule question où t’as pas pu te foirer.',
  ],

  // Fin de partie, par tranche de bonnes réponses
  endLow: [
    `Voilà ton score, ${PLAYER_NAME}. Ton diplôme vient de demander le divorce. Encore un qui se barre.`,
    'Fin de partie. On va dire que tes lunettes étaient sales. On va le dire, mais personne va y croire, même pas toi.',
    'Score de merde, mort et enterré. Je dirais bien « repose en paix », mais t’as même pas vécu, bouffonne.',
    'C’est plié. La logistique internationale est entre les pires mains possibles. Les tiennes. On est tous foutus.',
  ],
  endMid: [
    'La moitié. Pas mal pour quelqu’un qui répond au pif depuis le CP.',
    'Honorable. J’en dis pas plus, tu prendrais ça pour de l’affection et on sait comment ça finit chez toi.',
    'Score moyen. Comme ton sens de l’orientation. Et tes goûts en mecs, surtout tes goûts en mecs.',
    'Correct. Ton prof de commerce international dirait « peut mieux faire ». Il le dit depuis des années, il est fatigué.',
  ],
  endHigh: [
    'Dinguerie. T’as triché, avoue. Je dirai rien. Je le dirai à tout le monde.',
    'Gros score. Le diplôme est enfin rentabilisé. Il aura fallu un jeu de drapeaux, quelle tristesse.',
    'Presque parfait. Le « presque », c’est un peu le résumé de ta vie, non ?',
    'Impressionnant. Kiffe bien, c’est sûrement le sommet de ta carrière. Après, c’est la descente.',
  ],
  endPerfect: [
    'Dix sur dix. T’as dormi avec un atlas ? C’est toujours mieux que dormir seule, hein.',
    'Sans faute. Tes lunettes méritent une augmentation. Toi, toujours pas.',
    'Parfait. Putain, je pensais crever avant de voir ça.',
    'Un sans-faute. Même ton ex serait impressionné. Enfin, s’il se rappelait de ton prénom.',
  ],
}

export function endCategory(correctCount, total) {
  if (correctCount === total) return 'endPerfect'
  if (correctCount >= 7) return 'endHigh'
  if (correctCount >= 4) return 'endMid'
  return 'endLow'
}

// Pioche « sac mélangé » : chaque réplique sort une fois avant que le sac soit remélangé,
// et la première du nouveau sac n'est jamais la dernière du précédent.
export function createQuipDeck(quips = QUIPS, rng = Math.random) {
  const bags = {}
  const last = {}

  return {
    draw(category) {
      const pool = quips[category]
      if (!bags[category]?.length) {
        let bag = shuffle(pool, rng)
        if (bag.length > 1 && bag[bag.length - 1] === last[category]) {
          bag = [bag[bag.length - 1], ...bag.slice(0, -1)]
        }
        bags[category] = bag
      }
      const quip = bags[category].pop()
      last[category] = quip
      return quip
    },
  }
}
