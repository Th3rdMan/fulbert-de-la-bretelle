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
    image: "assets/img/statue-wenceslas.jpg",
    legende: `Le couronné est saisi en pleine action : le bras pointe l'invisible aux yeux des autres, le regard fixe l'horizon d'un air nostalgique, le manteau au vent prie pour être arraché à cette scène. Rien ne manque au monument, sinon le mouvement.

Le cheval, lui, a déjà renoncé. On ignore à quel moment exactement. Les témoins consultés situent la chose quelque part entre la première proclamation et la quatrième.

L'artiste précise que le modèle n'a posé qu'une seule fois, et que cette séance a suffi pour toutes les suivantes. L'oiseau, arrivé le deuxième jour d'exposition, s'est installé dans la crinière avec la confiance de celui qui a flairé un endroit tranquille. Il y a pondu. Les œufs sont éclos. Il a à nouveau pondu. Le bras pointait toujours.

L'herbe entre les sabots est d'origine.

Le Conservatoire tient à préciser qu'aucune intention satirique n'a présidé à cette œuvre, l'artiste s'étant borné à reproduire ce qu'il avait sous les yeux.`,
  },
  {
    id: "bohe-le-roi-des-coeurs",
    titre: "Bohé d'Umont le Roi des Cœurs",
    technique: "Bronze",
    date: "décembre",
    tri: "2026-12-26",
    image: "assets/img/statue-bohe.jpg",
    legende: `Du bronze, coulé d'un seul jet. La pierre se reprend, se ponce, se corrige jusqu'au dernier jour. Le bronze non. On décide une fois et l'on vit avec. Il m'a semblé que le sujet appelait cette contrainte.

Le Roi est assis, ce qui constitue déjà une rupture avec l'usage du genre, où l'on représente les souverains debout, à cheval, ou désignant une direction que personne ne prendra. Celui-ci ne désigne rien. Il ne regarde ni l'horizon, ni le visiteur, ni la postérité. Il regarde ses cordes. J'ai d'abord cru à une faute de composition, puis j'ai compris que c'était le portrait : un homme qui s'occupe de ce qu'il tient plutôt que de ce qu'on dira de lui.

J'ai passé le plus clair de mon temps sur les mains, et je les tiens pour la seule réussite de l'ouvrage. Elles viennent de la mer avant de venir du trône, et cela se voit encore à la largeur des phalanges. Ce sont des mains de corsaire qui ont appris le luth, dans cet ordre, ce qui est autrement plus difficile que l'inverse. On prend une ville avec de la poudre. On ne prend un cœur qu'en se faisant écouter. Celui-là a pris les deux.

Les crânes du trône ne sont ni un ornement ni un avertissement. Ce sont ses couleurs. Il les portait au mât bien avant de les porter au dossier, et je n'ai fait que les remonter d'un étage. On change de siège, on ne change pas de pavillon.

Le modèle a posé trois fois, ce qui est deux fois plus que la plupart des hommes et à peine assez pour celui-ci. Il a joué pendant les trois séances. J'ai dû reprendre la main droite deux fois, et j'ai fini par la sculpter en mouvement, faute de l'avoir jamais vue s'arrêter. Les cordes sont au nombre exact. Je les ai comptées, ce qui ne m'arrive pas souvent.

Le Conservatoire tient à préciser que cette œuvre n'a été ni commandée ni rétribuée, l'artiste ayant exigé qu'on ne pût le soupçonner de courtisanerie.`,
  },
];
