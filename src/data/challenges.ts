export type Challenge = {
  slug: string;
  title: string;
  location: string;
  summary: string;
  description: string;
  learningFocus: string[];
  estimatedTime: string;
  accessibility: string;
};

export const challenges: Challenge[] = [
  {
    slug: 'place-de-la-comedie',
    title: 'Place de la Comedie',
    location: 'Centre historique',
    summary: 'Analyser l\'impact des evenements touristiques sur la vie locale.',
    description:
      'Collectez des temoignages audio et visuels pour proposer une charte d\'animation durable sur la place. Chaque indice vous donne des elements pour concilier attractivite et respect des habitants.',
    learningFocus: [
      'Comprendre les besoins des publics locaux et visiteurs',
      'Identifier des actions de tourisme responsable',
      'Argumenter des choix d\'amenagement urbain',
    ],
    estimatedTime: '25 minutes',
    accessibility: 'Tablette, poste fixe ou ordinateur portable',
  },
  {
    slug: 'musee-fabre',
    title: 'Musee Fabre',
    location: 'Quartier de l\'Esplanade',
    summary: 'Repenser le parcours museal pour un public international.',
    description:
      'Votre equipe devient mediatrice culturelle. Analysez les oeuvres phares et proposez un support numerique pour guider les visites en plusieurs langues.',
    learningFocus: [
      'Mobiliser des references artistiques montpellieraines',
      'Proposer des outils numeriques inclusifs',
      'Collaborer pour construire un argumentaire commun',
    ],
    estimatedTime: '30 minutes',
    accessibility: 'Compatible lecteur d\'ecran, contenus audio',
  },
  {
    slug: 'quartier-antigone',
    title: 'Quartier Antigone',
    location: 'Berges du Lez',
    summary: 'Imaginer une mise en valeur de l\'architecture post-moderne.',
    description:
      'Collectez les pieces du puzzle urbain pour concevoir un parcours autonome. Chaque enigme decrypte un element cle du quartier signe Ricardo Bofill.',
    learningFocus: [
      'Lire un paysage urbain et son histoire',
      'Traduire des informations techniques dans un langage accessible',
      'Organiser un mini plan de communication',
    ],
    estimatedTime: '20 minutes',
    accessibility: 'Fonctionne en mobilite sur smartphone',
  },
];

export const findChallengeBySlug = (slug: string) => {
  return challenges.find((challenge) => challenge.slug === slug);
};
