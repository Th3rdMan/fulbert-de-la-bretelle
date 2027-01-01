// Ceintures confisquées par l'Ordre Royal de la Ceinture.
// Le compteur de l'accueil, la page de l'Ordre et les vitrines du musée
// se calculent à partir de ce tableau. Pour exposer une prise, ajoute un
// objet ; rien d'autre à toucher.
//
// Modèle :
// {
//   id: "ceinture-du-capitaine-x",      // unique, sans espace
//   date: "14 brumaire",                // texte libre, affiché tel quel
//   porteur: "Capitaine X",             // l'ancien propriétaire
//   titre: "Capitaine du port de Y",    // le titre ou la charge qui le rendait éligible
//   lieu: "Quai de Port Magmor",
//   confisqueePar: "Fulbert de la Bretelle", // facultatif : chevalier vainqueur,
//                                    // affiché sur le cartel (« ⚔ Confisquée par … »)
//   description: "Cuir fauve, boucle de laiton ciselée.",
//   recit: "Trois passes, une feinte, il n'a rien vu venir.",  // facultatif
//   image: "https://…",                 // facultatif
// }

export default [
  {
    id: "ceinture-de-keera-r",
    date: "26 décembre",
    porteur: "Keera R.",
    titre: "Duchesse de Ruthvénie",
    lieu: "Ruthvénie",
    confisqueePar: "Fulbert de la Bretelle",
    description: "Cuir sombre à coutures d'orange, plaque de laiton brossé, deux veines de lumière bleue qui n'ont pas cessé de battre une fois la boucle ôtée.",
    recit: "Elle a tenu toute la soirée. Je l'ai fait marcher, son souffle s'est cassé avant sa garde, et la mesure s'est refermée. J'ai pris mon temps pour la défaire. Première pièce de la vitrine d'honneur, et je ne suis toujours pas certain d'avoir gagné.",
    image: "assets/img/ceinture-keera-r.jpg",
  },
  {
    id: "ceinture-de-michel-drukra",
    date: "1er janvier",
    porteur: "Michel DruKra",
    titre: "Ministre du Travail Kralandais",
    lieu: "Capsulie",
    confisqueePar: "Fulbert de la Bretelle",
    description: "Cuir brun sombre à double liséré rouge et coutures orange, rivets d'acier, plaque frappée d'une étoile rouge dans un engrenage entre deux palmes.",
    recit: "Le motif ne m'honore pas : sa moustache faisait de l'ombre à la mienne. Appel public, motif annoncé, témoins, salut avant et après. Je n'avais pas prévu qu'une fois la boucle ôtée, les chausses descendent et les chevilles se prennent dedans. Je lui ai porté les premiers secours et je réglerai ses soins. La moustache, elle, est intacte.",
    image: "assets/img/ceinture-michel-drukra.jpg",
  },
];
