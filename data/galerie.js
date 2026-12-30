// Le Cabinet (page galerie.html) : portrait, armes, demeure et biens de
// Fulbert. Une entrée par image, dans l'ordre d'affichage. Les œuvres de sa
// main n'y vont pas : elles sont au Conservatoire (data/galerie-royale.js,
// et la fresque de la coupole dans data/site.js, musee.entree.coupole).
// alt : description de l'image pour les lecteurs d'écran (obligatoire).
// lien : facultatif, { url, texte } ; lien affiché sur sa propre ligne sous la légende.
// devise : facultatif, tableau de vers ; affichée sous le titre, centrée, en italique.
// entiere : facultatif ; true montre l'image entière dans sa vignette, sans recadrage.
// categorie : facultatif. Les images sans catégorie s'affichent en premier ;
// chaque catégorie forme ensuite une section titrée, dans l'ordre où elle
// apparaît pour la première fois dans ce tableau.
// Catégories affichées en carrousel, sur une seule ligne (export « carrousels »).
// Badges affichés sous une section (export « badges ») : clé = nom exact de la
// catégorie ; lien, image (hébergée ailleurs) et alt obligatoires.

export const carrousels = ["Mes lieux"];

export const badges = {
  "Mes lieux": [
    {
      lien: "https://metord.tech/naar-advisor/annuaire/b/ruthvenville-4-2",
      image: "https://metord.tech/d/si.png",
      alt: "Fiche Naar Advisor de mes établissements à Ruthvenville",
    },
  ],
};

export default [
  {
    id: "portrait",
    src: "https://i.ibb.co/HTbyFLd8/fulbert-v2-large.jpg",
    titre: "Portrait officiel",
    legende: "Feutre de travers, plume rose, moustache en croc. La ceinture n'est pas à moi.",
    alt: "Portrait de Fulbert de la Bretelle en manteau de velours bleu, feutre noir à plume rose.",
  },
  {
    id: "carte-paninaar",
    src: "assets/img/carte-paninaar.webp",
    titre: "Ma carte Paninaar",
    legende: "Je ne sais pas qui a tenu le crayon, mais il a mis au bout de ma lame exactement ce qu'il fallait : quelque chose qui grimace.",
    lien: { url: "https://metord.tech/paninaar/", texte: "Voir Paninaar" },
    alt: "Carte de collection gravée et colorée : Fulbert de la Bretelle, chapeau à large bord et plume rose, pourpoint bleu fleurdelisé, brandissant une rapière à la pointe de laquelle est embrochée une créature ronde et grimaçante, au milieu de roses rose vif et de mains tendues vers lui.",
  },
  {
    id: "blason",
    src: "https://i.ibb.co/XZZqKWYY/blason-culotte-512.png",
    titre: "Blason de l'Ordre Royal de la Ceinture",
    legende: "Les armes de l'Ordre Royal de la Ceinture, reconnues par la Couronne de Ruthvénie.",
    alt: "Blason de l'Ordre Royal de la Ceinture.",
  },
  {
    id: "noblesse-approximative",
    src: "assets/img/certificat-noblesse-approximative.jpg",
    titre: "Certificat de Noblesse Approximative",
    legende: "Décerné par la Duchesse Keera. À honorer approximativement.",
    alt: "Certificat de Noblesse Approximative dans un cadre doré : portrait de Fulbert, arbre généalogique d'ancêtres incertains, signature de Keera, Duchesse de Ruthvénie, et sceau de cire rouge.",
  },
  {
    id: "mordue",
    src: "assets/img/mordue-realiste.jpg",
    titre: "La Mordue",
    legende: "Ma guitare. Le nom n'est pas une métaphore.",
    alt: "Guitare baroque à rosace ouvragée, rubans et plume rose, posée sur du velours devant une bannière à fleur de lys.",
  },
  {
    id: "korsaire",
    src: "assets/img/korsaire-realiste.jpg",
    titre: "La Korsaire",
    legende: "Épée longue forgée par Dame Korail, présentée sur velours.",
    alt: "Épée longue à garde dorée ouvragée et poignée rouge, posée sur un velours cramoisi près d'un chandelier.",
  },
  {
    id: "ruban-bicolore",
    src: "assets/img/ruban-bicolore.jpg",
    titre: "Le Ruban Bicolore",
    legende: "Obtenu à l'Université, au terme d'un examen que j'ai repassé. Je le porte avec la modestie qui me caractérise, c'est-à-dire bien en vue.",
    alt: "Barrette de décoration à ruban vert et rouge dans un cadre de laiton, posée sur un velours cramoisi.",
  },
  {
    id: "medaille-bonnes-manieres",
    src: "assets/img/medaille-bonnes-manieres.jpg",
    titre: "La Médaille des Bonnes Manières",
    legende: "Décernée par Korail, Arbitre des Élégances, pour la qualité de mes prises de parole. Je n'ai pas changé de ton entre-temps.",
    alt: "Médaille de bronze doré frappée d'une poignée de mains sous une fleur de lys, dans une couronne de laurier, suspendue à un ruban vert et rouge sur un velours cramoisi.",
  },
  {
    id: "pastille-du-bonheur",
    src: "assets/img/pastille-du-bonheur.jpg",
    titre: "La Pastille du Bonheur",
    legende: "Décernée par Alice Ravenloft, Commissaire du Bonheur, pour le rire apporté par mes chansons. Je la porte comme preuve que l'inutile finit par servir.",
    alt: "Médaille ronde en émail bleu représentant un visage souriant aux yeux plissés, cerclée d'un simple anneau d'or usé, posée sur un velours cramoisi.",
  },
  {
    id: "conservatoire",
    src: "assets/img/conservatoire.jpg",
    titre: "Le Conservatoire de la Ceinture",
    legende: "Entrée libre. Monsieur le Baron garde la porte, ce qui revient au même.",
    categorie: "Mes lieux",
    alt: "Le Conservatoire de la Ceinture au coucher du soleil : fronton à l'écusson de la ceinture entre deux kanards dorés, coupole, vitrines de part et d'autre de la porte ouverte, et un kanard blanc couronné assis sur les marches.",
  },
  {
    id: "castel",
    src: "https://i.ibb.co/kg1hv3GW/Le-Castel-Bretelle-au-coucher-du-soleil.png",
    titre: "Le Castel Bretelle",
    legende: "Au coucher du soleil, juste à côté de la fontaine.",
    categorie: "Mes lieux",
    alt: "Le Castel Bretelle, demeure à tour, éclairé par un coucher de soleil.",
  },
  {
    id: "or-et-la-maniere",
    src: "assets/img/or-et-la-maniere.jpg",
    titre: "L'Or et la Manière",
    devise: [
      "Ici, l'on entre roturier",
      "Et l'on ressort parfumé !",
      "Pour le titre, voyez ailleurs",
      "Pour l'odeur, voyez Fulbert.",
    ],
    legende: "Parfumerie et bijouterie, à mon nom. L'or s'y achète ; la manière, je la donne par-dessus le marché.",
    categorie: "Mes lieux",
    entiere: true,
    alt: "Boutique ronde de style Renaissance sous une coupole d'ardoise à fleurons dorés, au coucher du soleil : grande enseigne noire et or « L'Or et la Manière » à fleur de lys, vitrines sous auvents de velours cramoisi garnies de flacons de parfum, d'un collier de rubis et d'une rose sous cloche, porte ouverte sur un intérieur aux lustres, tapis rouge sur les marches, vasques dorées d'hortensias roses et petite enseigne à flacon et diamant.",
  },
  {
    id: "boucle-qui-chante",
    src: "assets/img/boucle-qui-chante.jpg",
    titre: "La Boucle qui Chante",
    legende: "Deux bars à ce jour : à Tribunal Cybermondial, et à Ruthvenville, à côté du Conservatoire. J'en veux un dans chaque ville ; il ne me reste plus qu'à ouvrir toutes les autres.",
    categorie: "Mes lieux",
    alt: "Enseigne de bois suspendue à une potence de fer forgé : une ceinture de cuir à boucle dorée tendue de cordes comme une lyre, entourée de notes de musique, au-dessus du nom « La Boucle qui Chante » et d'une fleur de lys.",
  },
];
