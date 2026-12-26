// Identité du personnage et réglages généraux.
// Tout ce qui est affiché « en dur » sur plusieurs pages vit ici.

export default {
  nom: "Fulbert de la Bretelle",
  devise: "Le ridicule se mérite.",
  qualite: "Noble ruthvène, escrimeur et barde",

  // Texte de présentation sous le nom, sur l'accueil (paragraphes séparés
  // par une ligne vide). Les charges et titres sont dans data/titres.js.
  presentation: `Je tiens ce site moi-même : on n'est jamais si bien raconté que par soi.

Monsieur le Baron, mon kanard, relit tout. Il n'approuve rien.`,

  // Sommaire de l'accueil : une ligne de description par page.
  sommaire: {
    repertoire: "Mes chansons, leurs raisons d'être, leurs paroles.",
    musee: "La collection de l'Ordre et la Galerie Royale. Visite libre.",
    ordre: "La charte, le code, et une place pour vous.",
    galerie: "Mon portrait, mes armes, ma demeure, mes biens.",
  },

  adresse: {
    demeure: "Castel Bretelle",
    precision: "juste à côté de la fontaine",
    ville: "Port Magmor",
    province: "Crab Key",
    royaume: "Royaume de Ruthvénie",
  },
  suno: "https://suno.com/@fulbertdelabretelle",

  // Adresse publique du site, utilisée pour les aperçus de partage
  // (Open Graph, Twitter Card). Terminer par une barre oblique.
  url: "https://th3rdman.github.io/fulbert-de-la-bretelle/",

  // Aperçus de partage, page par page. « image » est facultatif : sans lui,
  // c'est le portrait (images.portrait) qui s'affiche.
  partage: {
    accueil: { description: "Le site de Fulbert de la Bretelle, noble ruthvène, escrimeur et barde. Le ridicule se mérite." },
    repertoire: { description: "Mes chansons : pour qui, pourquoi, les paroles et de quoi les écouter." },
    musee: { description: "Le Conservatoire de la Ceinture. Entrée libre, coupole peinte, deux salles. La collection a commencé." },
    trophees: { description: "La Salle des Trophées du Conservatoire de la Ceinture : ceintures confisquées, vitrines réservées et prises refusées." },
    "galerie-royale": { description: "La Galerie Royale du Conservatoire de la Ceinture : l'Histoire de Ruthvénie vue par Fulbert de la Bretelle, sans la moindre impartialité.", image: "https://th3rdman.github.io/fulbert-de-la-bretelle/assets/img/statue-wenceslas.jpg" },
    ordre: { description: "L'Ordre Royal de la Ceinture : charte, blason, code et appel à candidatures.", image: "https://i.ibb.co/XZZqKWYY/blason-culotte-512.png" },
    galerie: { description: "Le Cabinet de Fulbert de la Bretelle : mon portrait, mes armes, ma demeure et mes biens." },
  },

  images: {
    portrait: "https://i.ibb.co/HTbyFLd8/fulbert-v2-large.jpg",
    portraitSerre: "https://i.ibb.co/0yDgfN9g/fulbert-v2-serre-150.jpg",
    pupitre: "https://i.ibb.co/7xZLYhWz/fulbert-ministre-250x400.jpg",
    baron: "https://i.ibb.co/jk1jXnQG/baron-avatar-150.png",
    blason: "https://i.ibb.co/XZZqKWYY/blason-culotte-512.png",
    // Blason de l'Ordre en petit, pour l'en-tête (1x, 2x et 3x).
    blasonMarque: ["assets/img/blason-40.png", "assets/img/blason-80.png", "assets/img/blason-120.png"],
    korsaire: "assets/img/korsaire-realiste.jpg",
    korsairePixel: "assets/img/korsaire-pixel.png",
    mordue: "assets/img/mordue-realiste.jpg",
    morduePixel: "assets/img/mordue-pixel.png",
    castel: "https://i.ibb.co/kg1hv3GW/Le-Castel-Bretelle-au-coucher-du-soleil.png",
    fresque: "https://i.ibb.co/6cDjRdkL/Le-Retour-du-Roy-en-Fresque.png",
  },

  objets: [
    { nom: "La Mordue", nature: "Guitare", note: "Elle doit son nom à Monsieur le Baron, qui l'a goûtée avant moi." },
    { nom: "La Korsaire", nature: "Épée longue", note: "Forgée par Dame Korail. Elle a plus de tenue que la plupart des gens que je croise." },
    { nom: "L'Habit de Gala", nature: "Tenue d'apparat", note: "Pour les occasions où le velours bleu ne suffit plus." },
  ],

  // Encart « État de service » de l'accueil : rubriques dans l'ordre
  // d'affichage. « categorie » renvoie au champ du même nom dans
  // data/titres.js.
  etatDeService: {
    titre: "État de service",
    rubriques: [
      { categorie: "charges", titre: "Charges" },
      { categorie: "exploits", titre: "Exploits" },
      { categorie: "distinctions", titre: "Distinctions" },
      { categorie: "appartenances", titre: "Appartenances" },
    ],
  },

  musee: {
    // Nombre de vitrines vides présentées après les pièces exposées. La
    // salle grandit d'elle-même : chaque ceinture (data/ceintures.js) ou
    // prise homologuée (data/prises.js) occupe une vitrine, et ces
    // emplacements libres restent toujours à la suite.
    emplacementsLibres: 2,

    surtitre: "Ruthvénie",
    titre: "Le Conservatoire de la Ceinture",

    // L'Entrée (musee.html) : vestibule, coupole, informations pratiques et
    // portes des deux salles. Le Conservatoire compte trois espaces, dans
    // l'ordre du plan : entree, trophees, galerieRoyale.
    entree: {
      nom: "L'Entrée",
      chapeau: "Le visiteur pénètre dans le vestibule du Conservatoire de la Ceinture. Qu'il lève d'abord les yeux, puis qu'il choisisse sa porte.",
      coupole: {
        surtitre: "Levez les yeux",
        image: "https://i.ibb.co/6cDjRdkL/Le-Retour-du-Roy-en-Fresque.png",
        alt: "Fresque de la coupole : le Roy Émile entouré de sa cour.",
        titre: "Le Retour du Roy.",
        cartel: "Fresque de la coupole, de la main de Fulbert de la Bretelle. Elle représente le Roy Émile, le premier à avoir confié une charge ministérielle à l'artiste. Un tableau reprenant cette même scène a été acquis par la Fondation pour les Arts et le Rayonnement Culturel pour trois mille couronnes. Celui-ci ne se vend pas : il est au plafond.",
      },
      portes: {
        titre: "Les salles",
        // Ligne sous le nom de chaque porte. {exposees}, {refusees} et
        // {oeuvres} sont calculés (data/ceintures.js, data/prises.js,
        // data/galerie-royale.js). \n : retour à la ligne.
        trophees: "Ceintures des puissants et salle annexe.\nPièces exposées : {exposees}. Prises refusées : {refusees}.",
        galerieRoyale: "L'Histoire du Royaume, telle que l'artiste l'a vue. Œuvres exposées : {oeuvres}.",
        entrer: "Entrer",
        // Ce qu'on aperçoit par chaque porte ouverte (image de fond de l'arche).
        fonds: {
          trophees: "assets/img/porte-trophees.jpg",
          galerieRoyale: "assets/img/porte-galerie-royale-statue.jpg",
        },
      },
      infos: {
        titre: "Informations pratiques",
        lignes: [
          { libelle: "Entrée", texte: "Libre. Le Conservatoire ne fait pas payer ce qu'il a pris sans payer." },
          { libelle: "Horaires", texte: "Tous les jours, de l'ouverture du Conservateur à sa fermeture. Fermé les jours de procès." },
          { libelle: "Adresse", texte: "Ruthvénie. L'adresse exacte est communiquée aux visiteurs qui insistent." },
          { libelle: "Vestiaire", texte: "Les ceintures des visiteurs y sont gardées. Le Conservatoire ne s'engage pas à les rendre." },
        ],
      },
      reglement: {
        titre: "Règlement intérieur",
        articles: [
          "Il est interdit de toucher les vitrines.",
          "Il est interdit de chanter dans les salles. Le Conservateur bénéficie d'une dérogation permanente.",
          "Le visiteur qui porte un titre ou une charge pénètre dans l'établissement à ses risques et périls.",
          "Il est interdit de nourrir le Gardien des Vitrines.",
          "Les réclamations sont reçues par le Conservateur, qui les expose.",
        ],
      },
      gardien: {
        titre: "Gardien des Vitrines",
        nom: "Monsieur le Baron",
        texte: "Monsieur le Baron surveille les lieux depuis le socle de la coupole. Il ne renseigne pas les visiteurs. Il les regarde.",
      },
    },

    // Plan du Conservatoire, présent dans chaque espace.
    plan: {
      titre: "Plan du Conservatoire",
      ici: "Vous êtes ici",
    },
    retour: "Revenir au vestibule",

    // La Salle des Trophées (salle-des-trophees.html) : la collection de
    // l'Ordre. Chapeau d'accueil. {n} est remplacé par le nombre de pièces exposées.
    chapeauVide: "Le Conservatoire de la Ceinture conserve et présente les ceintures confisquées par l'Ordre Royal de la Ceinture au terme d'un assaut loyal. Chaque vitrine attend sa pièce. La collection commence bientôt.",
    chapeau: "Le Conservatoire de la Ceinture conserve et présente les ceintures confisquées par l'Ordre Royal de la Ceinture au terme d'un assaut loyal. Pièces exposées à ce jour : {n}.",

    salle: {
      surtitre: "Salle I",
      titre: "Ceintures des puissants",
      chapeau: "Titres, charges et dignités du Royaume et d'ailleurs.",
      vitrineVide: "Emplacement réservé",
    },

    salleAnnexe: {
      surtitre: "Salle annexe · accès par l'escalier de service",
      titre: "Prises non homologuées",
      // {N} est remplacé par le nombre de prises non homologuées, calculé
      // depuis data/prises.js, en toutes lettres (« Trois », « Quatre »…).
      // chapeauSingulier sert quand il n'y en a qu'une.
      chapeau: "{N} prises sont tombées sous la lame de l'Ordre ; aucune ne satisfait l'article premier du Code, qui veut qu'on ne vise que ceux qui portent un titre ou une charge. Le Conservateur refuse l'exposition. Le Chevalier conteste. Le dossier est en instance.",
      chapeauSingulier: "{N} prise est tombée sous la lame de l'Ordre ; elle ne satisfait pas l'article premier du Code, qui veut qu'on ne vise que ceux qui portent un titre ou une charge. Le Conservateur refuse l'exposition. Le Chevalier conteste. Le dossier est en instance.",
      tampon: "Non homologuée",
      libelleMotif: "Motif du refus",
      libelleSoumission: "Soumise par",
      mention: "Les pièces de cette salle ne sont pas comptées dans la collection.",
    },

    avertissement: "Les pièces sont présentées dans l'ordre de leur acquisition. Il est interdit de toucher les vitrines. Monsieur le Baron assure la surveillance des salles.",

    trophees: {
      nom: "La Salle des Trophées",
    },

    // La Galerie Royale (galerie-royale.html). Les œuvres sont dans
    // data/galerie-royale.js.
    galerieRoyale: {
      nom: "La Galerie Royale",
      chapeau: "Où sont rassemblées les représentations de l'Histoire de Ruthvénie, de la main de Fulbert de la Bretelle.",
      avertissement: {
        titre: "Avertissement du Conservatoire",
        texte: "Les œuvres exposées dans cette salle rendent compte de l'Histoire du Royaume telle que l'artiste l'a vue. Aucune impartialité n'y a jamais été recherchée.",
      },
      // Emplacements vides présentés après les œuvres exposées.
      emplacementsLibres: 2,
      emplacementVide: "Emplacement réservé",
      emplacementNote: "Pour le prochain règne.",
    },
  },

  ordre: {
    nom: "L'Ordre Royal de la Ceinture",
    blason: "https://i.ibb.co/XZZqKWYY/blason-culotte-512.png",
    statut: "Fondé, enregistré, et reconnu par la Couronne de Ruthvénie",
    charte: `L'Ordre Royal de la Ceinture est reconnu par la Couronne de Ruthvénie. Son Grand Maître adoube au nom du Roi, au terme d'un noviciat dont il fixe seul la durée et le contenu, à la seule condition qu'il serve la Couronne.

C'est un ordre de chevalerie fondé par Fulbert de la Bretelle, à Port Magmor, en Crab Key.

Il a pour objet la confiscation des ceintures des puissants, par l'escrime et dans les règles. Une ceinture confisquée n'est ni vendue ni portée en public par un autre que son vainqueur : elle est exposée au Conservatoire de la Ceinture, avec le nom de son ancien propriétaire, afin que nul n'oublie qui l'a perdue.

L'Ordre ne prétend à aucune terre, aucune rente, aucun privilège. Il prétendait à la reconnaissance, et il l'a obtenue.`,
    // Section « Les Origines », entre la Charte et le Code (paragraphes
    // séparés par une ligne vide).
    origines: `On m'a renvoyé de mon école d'escrime le matin de l'examen, devant les autres, pour avoir eu l'audace de dégrafer la ceinture de mon professeur. L'Ordre tout entier vient de là.

Je l'ai fondé bien plus tard, en une nuit blanche au Castel Bretelle, peu après ma destitution. Ses statuts tiennent au dos de l'annonce qui me retirait ma charge : il restait de la place, et je n'aime pas le gâchis.

Son premier rang s'appelle Recalé, parce qu'il fallait bien que quelqu'un accueille ceux qu'on avait refusés ailleurs. On m'a chassé pour une boucle. Le Roy m'a anobli pour la même.`,
    // Bloc « Le noviciat », affiché sous les rangs.
    noviciat: `On entre Recalé. On devient Tient-ses-Chausses en se battant sans perdre la sienne. On est fait Chevalier au nom du Roi sur une prise homologuée, contre un adversaire défié en public. La durée du noviciat appartient au Grand Maître, qui n'a de comptes à rendre qu'à la Couronne.`,
    code: [
      { titre: "Article premier", texte: "On ne vise que ceux qui portent un titre ou une charge." },
      { titre: "Article deuxième", texte: "Jamais deux fois le même adversaire dans la journée." },
      { titre: "Article troisième", texte: "On ne tue pas son public." },
    ],
    // Moyen de candidater, affiché tel quel. Remplace par un lien si besoin.
    candidature: "Par missive adressée à Fulbert de la Bretelle, Conservatoire de la Ceinture, Ruthvénie. Monsieur le Baron lit le courrier en premier.",
    lienCandidature: "",
  },
};
