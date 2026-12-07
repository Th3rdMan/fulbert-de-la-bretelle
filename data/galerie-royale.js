// La Galerie Royale du Conservatoire de la Ceinture (galerie-royale.html) :
// les représentations de l'Histoire de Ruthvénie par Fulbert, assumées
// comme partiales. Les œuvres s'affichent de la plus ancienne à la plus
// récente d'après « tri » ; les emplacements réservés suivent (nombre réglé
// dans data/site.js, musee.galerieRoyale.emplacementsLibres).
//
// Modèle :
// {
//   id: "wenceslas-le-contempteur",       // identifiant unique, sert d'ancre
//   titre: "Wenceslas le Contempteur",
//   technique: "Pierre de récupération",  // matériau ou procédé
//   date: "décembre",                     // texte libre, affiché sur le cartel
//   tri: "2026-12-07",                    // AAAA-MM-JJ, pour l'ordre
//   image: "https://…",                   // fichier dans assets/img/ ou URL
//   legende: `…`,                         // texte long : paragraphes séparés
//                                         // par une ligne vide
// }

export default [
  {
    id: "wenceslas-le-contempteur",
    titre: "Wenceslas le Contempteur",
    technique: "Pierre de récupération",
    date: "décembre",
    tri: "2026-12-07",
    image: "https://i.ibb.co/kgHwCpR6/Statue-de-Wenceslas-et-plaque-de-bronze.png",
    legende: `Le couronné est saisi en pleine action : le bras pointe l'invisible aux yeux des autres, le regard fixe l'horizon d'un air nostalgique, le manteau au vent prie pour être arraché à cette scène. Rien ne manque au monument, sinon le mouvement.

Le cheval, lui, a déjà renoncé. On ignore à quel moment exactement. Les témoins consultés situent la chose quelque part entre la première proclamation et la quatrième.

L'artiste précise que le modèle n'a posé qu'une seule fois, et que cette séance a suffi pour toutes les suivantes. L'oiseau, arrivé le deuxième jour d'exposition, s'est installé dans la crinière avec la confiance de celui qui a flairé un endroit tranquille. Il y a pondu. Les œufs sont éclos. Il a à nouveau pondu. Le bras pointait toujours.

L'herbe entre les sabots est d'origine.

Le Conservatoire tient à préciser qu'aucune intention satirique n'a présidé à cette œuvre, l'artiste s'étant borné à reproduire ce qu'il avait sous les yeux.`,
  },
];
