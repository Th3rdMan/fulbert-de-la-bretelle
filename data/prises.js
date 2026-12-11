// Prises de l'Ordre Royal de la Ceinture qui ne satisfont pas (encore) le Code.
// Elles sont présentées dans la Salle annexe du Musée et ne comptent pas
// dans la collection.
//
// Le jour où une prise devient recevable, passe « homologuee » à true :
// elle quitte la Salle annexe, entre dans la Salle I et s'ajoute au
// compteur des pièces exposées. Rien d'autre à toucher.
//
// Modèle :
// {
//   id: "gorille-geant",            // unique, sans espace
//   numero: "Pièce refusée",         // libellé du cartel ; le chiffre romain
//                                    // (I, II…) est ajouté à l'affichage
//                                    // d'après le rang dans l'ordre de « tri »
//   nom: "Gorille Géant",            // le porteur
//   lieu: "Grande Termitière",
//   date: "21 octobre",              // texte libre, affiché sur le cartel
//   tri: "2026-10-21",               // AAAA-MM-JJ : ordre d'affichage de la
//                                    // Salle annexe, de la plus ancienne à la
//                                    // plus récente (même date : ordre du fichier)
//   motif: "…",                      // raison du refus, affichée sous le cartel
//   soumisPar: "Fulbert de la Bretelle", // chevalier qui a soumis la prise,
//                                    // affiché sur le cartel (« Soumise par … »)
//   image: "assets/img/….jpg",       // visuel de la pièce, carré (adresse
//                                    // relative au site ou https://…)
//   homologuee: false,               // false : Salle annexe ; true : Salle I
// }

export default [
  {
    id: "gorille-geant",
    numero: "Pièce refusée",
    nom: "Gorille Géant",
    lieu: "Grande Termitière",
    date: "21 octobre",
    tri: "2026-10-21",
    motif: "Ne portait pas de ceinture. Le Chevalier en a taillé une dans sa peau. Le Conservateur refuse de considérer cela comme une confiscation.",
    soumisPar: "Fulbert de la Bretelle",
    image: "assets/img/prise-gorille-geant.jpg",
    homologuee: false,
  },
  {
    id: "voleur-de-betail",
    numero: "Pièce refusée",
    nom: "Voleur de Bétail",
    lieu: "Valégro",
    date: "24 octobre",
    tri: "2026-10-24",
    motif: "Le vol de bétail n'est pas une fonction officielle.",
    soumisPar: "Fulbert de la Bretelle",
    image: "assets/img/prise-voleur-de-betail.jpg",
    homologuee: false,
  },
  {
    id: "paysanne-effarouchee",
    numero: "Pièce refusée",
    nom: "Paysanne Effarouchée",
    lieu: "Valégro",
    date: "24 octobre",
    tri: "2026-10-24",
    motif: "Article premier bafoué. Le Chevalier présente ses excuses, et a remboursé la lanière.",
    soumisPar: "Fulbert de la Bretelle",
    image: "assets/img/prise-paysanne-effarouchee.jpg",
    homologuee: false,
  },
  {
    id: "carrosse-royal",
    numero: "Pièce refusée",
    nom: "Carrosse de Sa Majesté",
    lieu: "Ruthvenville",
    date: "5 décembre",
    tri: "2026-12-05",
    motif: "Un carrosse ne porte ni titre, ni charge, ni pantalon. Le Juge d'Armes demande qu'on cesse de lui soumettre ce genre de dossier.",
    soumisPar: "Fulbert de la Bretelle",
    image: "assets/img/prise-carrosse-royal.jpg",
    homologuee: false,
  },
  {
    id: "wb",
    numero: "Pièce refusée",
    nom: "WB",
    lieu: "Accalmie",
    date: "25 novembre",
    tri: "2026-11-25",
    motif: "Querelle de bistrot. La cible n'avait ni titre, ni charge, ni bon goût.",
    soumisPar: "Fulbert de la Bretelle",
    image: "assets/img/prise-wb.jpg",
    homologuee: false,
  },
  {
    id: "professeur-henrick",
    numero: "Pièce refusée",
    nom: "Professeur Henrick",
    lieu: "Warriorland",
    date: "11 décembre",
    tri: "2026-12-11",
    motif: "Inspecteur Écologique jusqu'à la veille au soir, démis avant la prise. Manquée d'un jour. Boucle d'une laideur administrative, que le Conservatoire expose néanmoins.",
    soumisPar: "Fulbert de la Bretelle",
    image: "assets/img/prise-henrick.jpg",
    homologuee: false,
  },
];
