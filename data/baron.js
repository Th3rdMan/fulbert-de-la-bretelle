// Monsieur le Baron : son portrait et ses avis.
//
// avis : une entrée par page. La clé doit correspondre au nom de la page
// (accueil, chroniques, repertoire, trophees, ordre, galerie). Le texte
// apparaît en encart au pied de la page concernée. L'Entrée du
// Conservatoire n'a pas d'avis : le Gardien des Vitrines ne parle pas, il
// surveille.

export default {
  image: "https://i.ibb.co/jk1jXnQG/baron-avatar-150.png",

  avis: {
    accueil: {
      section: "L'Accueil",
      texte: "Un grand zéro au milieu de la page. Au moins, c'est honnête.",
    },
    chroniques: {
      section: "Les Chroniques",
      texte: "Il a oublié de dire qui portait la lanterne dans la Termitière.",
    },
    repertoire: {
      section: "Le Répertoire",
      texte: "Je les ai toutes entendues depuis son épaule, à deux pouces de sa bouche. Je n'ai rien demandé.",
    },
    trophees: {
      section: "La Salle des Trophées",
      // {N} : nombre de prises non homologuées, calculé (« Cinq »).
      texte: "{N} fois il a fait tomber des chausses, et pas une ne compte. Moi, je mords, et ça compte toujours.",
    },
    ordre: {
      section: "L'Ordre de la Ceinture",
      texte: "Je ne suis pas membre. J'ai des principes.",
    },
    galerie: {
      section: "Le Cabinet",
      texte: "On m'a proposé d'y figurer. J'ai refusé. On ne met pas un kanard au mur.",
    },
  },
};
