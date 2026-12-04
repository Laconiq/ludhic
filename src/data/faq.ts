export interface FaqItem {
  question: string;
  /** Texte brut : il part tel quel dans la page et dans le JSON-LD FAQPage. */
  answer: string;
}

// Source unique de la FAQ : FAQ.astro l'affiche et SEOSchema.astro en tire le
// balisage FAQPage. Google exige que ce balisage reflète ce qui est visible,
// d'où une seule liste pour les deux.
//
// Rester intemporel : pas de nombre de jeux ni d'année, qui périmeraient à
// chaque nouvelle promotion.
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Qu'est-ce que Ludhic ?",
    answer:
      "Ludhic est une association qui regroupe les étudiants et anciens étudiants du Master Humanités et Industries Créatives (HIC). Elle répertorie et met en avant leurs travaux : ce site est le portfolio des jeux vidéo créés au fil des promotions.",
  },
  {
    question: "Qu'est-ce que le Master HIC ?",
    answer:
      "Le Master Humanités et Industries Créatives (HIC) forme à la création, la production et la commercialisation de contenus créatifs pour de nouveaux usages numériques. C'est une formation de l'Université Côte d'Azur : le lien « Master MAJIC Officiel », en pied de page, mène à sa présentation complète.",
  },
  {
    question: 'Quels types de jeux sont présentés ?',
    answer:
      "Des jeux de tous horizons : narratifs, d'action, de puzzle, de plateforme ou d'aventure, en 2D comme en 3D, mais aussi de la réalité virtuelle, du deckbuilding ou du rogue-like. Chacun est un projet étudiant. Sur la page « Tous les jeux », vous pouvez filtrer par genre et par année, ou rechercher un titre ou une personne.",
  },
  {
    question: 'Peut-on jouer aux jeux présentés ?',
    answer:
      "Cela dépend du jeu. Quand il est disponible en ligne, sa fiche propose un bouton vers sa page (itch.io, Steam ou un site dédié), où vous pouvez le télécharger ou y jouer. Sinon, la fiche le présente par ses captures d'écran, sa vidéo lorsqu'il y en a une, et son équipe.",
  },
  {
    question: "Qui peut rejoindre l'association Ludhic ?",
    answer:
      "Tous les étudiants et anciens étudiants du Master HIC (anciennement MAJE) peuvent rejoindre l'association en contactant les membres du bureau à l'adresse email suivante : ludhic.association@gmail.com.",
  },
  {
    question: 'Comment ajouter ou modifier un jeu présent sur le site ?',
    answer:
      "Pour ajouter ou modifier un jeu, il suffit de contacter par email, ludhic.association@gmail.com, ou par Discord un des membres du bureau de l'association. Après cela, elle vous mettra en lien avec une personne s'occupant de l'administration du site. Préparez de quoi remplir la fiche : le titre et une description, le logo, des captures d'écran, une vidéo si vous en avez une, les genres, l'année, les crédits de l'équipe et, le cas échéant, le lien vers la page du jeu.",
  },
  {
    question: "Mon nom apparaît dans les crédits d'un jeu : comment le modifier ou le retirer ?",
    answer:
      "Écrivez à ludhic.association@gmail.com en indiquant le jeu concerné. Vous pouvez demander la correction de votre nom ou de vos rôles, ou leur retrait : ce sont vos droits de rectification et d'effacement, détaillés dans la politique de confidentialité accessible en pied de page.",
  },
];
