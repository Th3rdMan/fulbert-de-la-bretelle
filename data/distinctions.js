// Distinctions décernées à Fulbert, affichées sur l'accueil dans la rubrique
// « Distinctions » de l'État de service, à la suite des entrées de cette
// rubrique dans data/titres.js. L'ordre du tableau est l'ordre d'affichage.
//
// Champs :
//   id            identifiant court en minuscules, sans espace
//   nom           le nom de la distinction
//   decernee_par  qui l'a accordée, avec sa charge
//   date          laisser vide pour l'instant
//   motif         pourquoi elle a été accordée, en une ou deux phrases
//   commentaire   ce que Fulbert en dit (facultatif)
//   image         icône pixel à gauche du nom (facultatif, 54 px au plus)
//
// Le nom et l'auteur s'affichent toujours ; le motif et le commentaire
// apparaissent dans un repli sous l'entrée.

export default [
  {
    id: "medaille-bonnes-manieres",
    nom: "Médaille des Bonnes Manières",
    decernee_par: "Korail, Arbitre des Élégances",
    date: "",
    motif: `L'Arbitrage des Élégances s'est ouvert à l'Art, et son Arbitre a choisi d'y comprendre l'art du discours et de la chanson. La médaille récompense la qualité de mes prises de parole, comme ancien ministre et comme chanteur.`,
    image: "assets/img/distinction-medaille-bonnes-manieres.png",
    commentaire: `Une charge de la Couronne me décore pour la qualité de mes prises de parole. On notera que je n'ai pas changé de ton entre-temps.`,
  },
  {
    id: "anoblissement",
    nom: "Anoblissement royal",
    decernee_par: "Bohé d'Umont, Roi de Ruthvénie",
    date: "",
    image: "assets/img/distinction-anoblissement-royal.png",
    motif: `Reconnaissance de l'Ordre de la Ceinture, élevé au rang d'Ordre Royal. Son fondateur est fait Seigneur et Grand Maître, avec pouvoir d'adouber des Chevaliers au nom du Roi.`,
    commentaire: `On m'a chassé de mon école d'escrime pour avoir dégrafé la ceinture de mon professeur. On m'anoblit pour la même chose.`,
  },
  {
    id: "noblesse-approximative",
    nom: "Certificat de Noblesse Approximative",
    decernee_par: "Keera, Duchesse de Ruthvénie",
    date: "",
    image: "assets/img/icone-noblesse-approximative.gif",
    motif: `Remis au lendemain de l'anoblissement royal, pour une contribution passée, présente et future à la culture, au commerce de ceintures et au rayonnement du Royaume.`,
    commentaire: `À honorer approximativement. C'est la seule chose que je fasse avec une précision parfaite.`,
  },  {
    id: "pastille-du-bonheur",
    nom: "Pastille du Bonheur",
    decernee_par: "Alice Ravenloft, Commissaire du Bonheur",
    date: "",
    motif: `Pour le rire et la joie apportés autour de lui par sa musique. La récompense n'avait presque jamais quitté les Kralandais avant cette remise.`,
    commentaire: `Je ne l'avais pas demandée. Je l'ai acceptée très vite. C'est la première fois qu'on me donne quelque chose au lieu que j'aille le prendre.`,
    image: "assets/img/pastille-du-bonheur-icone.gif",
  },
];
