// État de service de Fulbert, affiché sur l'accueil.
// Chaque entrée appartient à une rubrique (champ « categorie ») ; les
// rubriques s'affichent dans l'ordre et sous le titre définis dans
// data/site.js (etatDeService.rubriques). Une rubrique vide ne s'affiche
// pas. Dans une rubrique, l'ordre du tableau est l'ordre d'affichage.
//
// Rubriques :
//   "charges"       postes officiels, obtenus par nomination
//   "distinctions"  ce que d'autres lui ont décerné (voir aussi
//                   data/distinctions.js, affiché dans la même rubrique)
//   "exploits"      ce qu'il a fait de ses mains
//   "appartenances" ce à quoi il appartient, ou ce qu'il a fondé lui-même
//
// Modèle :
// {
//   categorie: "charges",
//   titre: "Ministre de l'Information",
//   precision: "Commanderie de la Musique et des Esgourdes",  // facultatif
//   actuel: true,   // false : charge passée, affichée comme révolue
//   image: "assets/img/….png",  // facultatif : icône pixel (54 px au plus,
//                                // taille d'origine) à gauche du libellé
// }

export default [
  {
    categorie: "charges",
    titre: "Seigneur de Ruthvénie, Grand Maître de l'Ordre Royal de la Ceinture",
    actuel: true,
  },
  {
    categorie: "charges",
    titre: "Ministre de l'Information du Royaume de Ruthvénie",
    image: "assets/img/charge-ministre-information.png",
    precision: "Commanderie de la Musique et des Esgourdes",
    actuel: true,
  },
  {
    categorie: "charges",
    titre: "Intendant de Crab Key",
    image: "assets/img/charge-intendant-crab-key.png",
    precision: "Charge rendue de mon plein gré, et plus vite que nommée.",
    actuel: false,
  },
  {
    categorie: "distinctions",
    titre: "Ruban Bicolore",
    image: "assets/img/distinction-ruban-bicolore.png",
    precision: "Université, examen repassé",
    actuel: true,
  },
  {
    categorie: "exploits",
    titre: "Grande Termitière, étage 100",
    image: "assets/img/exploit-grande-termitiere.png",
    actuel: true,
  },
  {
    categorie: "exploits",
    titre: "Dendromonde, étage 100",
    image: "assets/img/exploit-dendromonde.png",
    actuel: true,
  },
  {
    categorie: "exploits",
    titre: "{deculottages}",  // calculé depuis data/prises.js (« Cinq déculottages, aucun homologué »)
    actuel: true,
  },
  {
    categorie: "appartenances",
    titre: "Second du Royaume Pirate de Ruthvénie",
    actuel: true,
  },
  {
    categorie: "appartenances",
    titre: "Fondateur et Grand Maître de l'Ordre Royal de la Ceinture",
    actuel: true,
  },
  {
    categorie: "appartenances",
    titre: "Adepte de l'Esprit Boulet",
    actuel: true,
  },
];
