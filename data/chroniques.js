// Chroniques de la carrière de Fulbert, dans l'ordre chronologique.
// L'ordre du tableau fait foi : la première entrée est la plus ancienne.
// Pour ajouter un épisode, ajoute un objet à la fin.
//
// Ce n'est pas un résumé des chansons ni des posts du forum : Fulbert écrit
// son autobiographie en direct, au présent ou au passé proche, depuis
// l'endroit où il se trouve. Deux ou trois paragraphes courts au plus, au
// moins un détail que lui seul pouvait raconter, jamais de citation de ses
// propres chansons ou discours (le champ « chanson » fait le lien). Il se
// contredit d'une entrée à l'autre et ne le corrige jamais. On ne garde que
// ce qui a changé sa vie. Écrire comme un barde : pas d'heures précises,
// pas de tirets cadratins.
//
// Champs :
//   id      identifiant unique, sans espace
//   date    date de l'épisode, texte libre (« 3 frimaire », « 13/10 »…),
//           affichée en tête de l'entrée. Laisser "" tant qu'elle n'est pas
//           connue : rien ne s'affiche à la place.
//   titre   court
//   recit   un ou plusieurs paragraphes (séparés par une ligne vide)
//   enCours facultatif, true pour un épisode qui n'est pas terminé
//           (affiché avec la mention « En cours »).
//   chanson facultatif, identifiant (id) d'une chanson de data/chansons.js :
//           crée un lien vers elle, et la chanson renvoie ici en retour.
//   image   facultatif, URL
//   legende facultatif, légende de l'image

export default [
  {
    id: "arrivee-port-magmor",
    date: "",
    titre: "Arrivée à Port Magmor",
    recit: `J'écris sur le comptoir du Rhum à ranger, parce que la table qu'on m'a donnée est trop petite pour un homme et sa plume. Le tavernier me regarde de travers. Il a ses raisons : Monsieur le Baron vient de lui mordre la main, parce qu'il a servi la bière avant le vin.

Je croyais qu'on allait nous jeter dehors. On nous a donné une chambre. Je ne comprends rien à cette ville, et elle me plaît déjà.

Le hareng fumé de la maison a un goût de goudron. J'en ai repris deux fois. Le Baron, pas une : il a des principes.`,
  },
  {
    id: "ruban-bicolore",
    date: "",
    titre: "Le Ruban Bicolore",
    recit: `Je sors de l'Université avec le Ruban Bicolore épinglé sur le cœur, un peu à gauche, là où il se voit le mieux. L'examinateur m'a demandé si c'était bien ma deuxième tentative. J'ai répondu que la première était un échauffement. Il a écrit quelque chose dans la marge.

L'épingle me gratte à travers le pourpoint depuis midi. Je ne l'enlèverai pas. Monsieur le Baron a essayé de la manger pendant la remise ; l'assistance a cru qu'il saluait.`,
    image: "assets/img/ruban-bicolore.jpg",
    legende: "Le Ruban Bicolore, dans son écrin, avec le parchemin de l'examen.",
  },
  {
    id: "castel-bretelle",
    date: "",
    titre: "Le Castel Bretelle",
    recit: `Ce soir, je dors chez moi. Le Castel Bretelle tient debout, juste à côté de la fontaine, avec une tour, parce qu'un homme sans tour n'est qu'un locataire. Les maçons sont partis avec mes trois derniers fromages ; je suppose que c'était compris dans le prix.

Monsieur le Baron a fait le tour des pièces et il a choisi la mienne. Je me suis replié dans la tour. Elle est froide, elle a des courants d'air, et j'y entends la fontaine toute la nuit. Je n'ai jamais été aussi heureux.`,
    image: "https://i.ibb.co/kg1hv3GW/Le-Castel-Bretelle-au-coucher-du-soleil.png",
    legende: "Le Castel Bretelle au coucher du soleil, vu depuis la fontaine.",
  },
  {
    id: "la-korsaire",
    date: "",
    titre: "La Korsaire, et le pavillon de Dame Korail",
    recit: `Dame Korail m'a mis La Korsaire dans les mains ce matin, encore tiède de la forge. Je l'ai tenue longtemps sans rien dire, et elle a cru qu'elle ne me plaisait pas. Je cherchais seulement un mot à sa hauteur. Pour une fois, je n'en avais pas.

Dans la foulée, je suis entré au Royaume Pirate de Ruthvénie. Je ne sais plus si c'est moi qui ai demandé ou elle qui a proposé : j'ai dit oui avant la fin de la phrase, comme on attrape une corde.

Je lui dois l'épée et le pavillon, et j'ignore encore comment on rembourse ce genre de dette. Monsieur le Baron s'est endormi sur le fourreau, ce qui, chez lui, vaut un serment.`,
    image: "assets/img/korsaire-realiste.jpg",
    legende: "La Korsaire, sur velours.",
  },
  {
    id: "coup-d-etat-liarr",
    date: "",
    chanson: "vive-le-roy",
    titre: "Le coup d'État d'Émile Liarr",
    recit: `Ce matin, le Royaume avait deux rois, ou aucun, selon la personne qu'on interrogeait. À midi, Émile Liarr avait repris la couronne depuis le Valégro, sans un coup de feu. Je n'ai rien vu : j'étais au fond d'une taverne, à attendre qu'on vienne me dire qui avait gagné.

Autour de moi, chacun regardait son voisin. Moi, je regardais mon assiette de pieds de cochon, et j'ai compris qu'un homme ne reste pas neutre devant des pieds de cochon. Je me suis rallié par écrit, devant tout le Royaume. C'est fait. Je ne jure qu'une fois.

Monsieur le Baron a marché dans l'encrier et il a signé à côté de moi.`,
    image: "https://i.ibb.co/6cDjRdkL/Le-Retour-du-Roy-en-Fresque.png",
    legende: "Le Retour du Roy, fresque.",
  },
  {
    id: "ministre-information",
    date: "",
    titre: "Ministre de l'Information",
    recit: `Me voici Ministre de l'Information, à la tête de la Commanderie de la Musique et des Esgourdes. On m'a donné un bureau, une tribune et un tabouret qui boite. J'ai gardé le tabouret : un homme d'État doit rester en mouvement.

Je n'ai jamais eu besoin de repasser un examen de ma vie, et cela se voit dans ma façon de tenir une plume. Mon premier communiqué tient en une page, le deuxième en onze. Je commence à comprendre le métier.

Monsieur le Baron a pris la tribune. Je parle depuis le tabouret.`,
    image: "https://i.ibb.co/7xZLYhWz/fulbert-ministre-250x400.jpg",
    legende: "Au pupitre du Ministère, dans l'exercice de mes fonctions.",
  },
  {
    id: "grande-termitiere",
    date: "",
    chanson: "la-termitiere",
    titre: "Les cent étages de la Grande Termitière",
    recit: `J'écris dans l'escalier de la descente, vers le soixantième étage, une main sur la plume et l'autre sur mes chausses. Ma ceinture est restée là-haut, clouée dans la pierre. Je l'ai déposée, je ne l'ai pas perdue, et je refuse qu'on en discute.

En montant, des araignées sont reparties sans leurs chausses ; j'ignorais qu'elles en portaient. Puis un Gorille Géant, qui n'en portait pas du tout : je lui ai taillé une ceinture dans sa propre peau, pour la lui retirer dans les règles. Je crois que je viens d'inventer une technique. Je lui trouverai un nom quand j'aurai les deux mains libres.

J'étais venu dans la région pour trouver un ocarina. Je n'en ai pas vu l'ombre d'un, ni en bas, ni en haut. Thalassa recompte nos fioles, Felony recompte ses phalanges, et Monsieur le Baron a mangé un œuf de termite sans m'en proposer.`,
  },
  {
    id: "chute-du-roy",
    date: "",
    titre: "La chute du Roy",
    recit: `J'écris couché, le bras droit en écharpe, de la main gauche, d'où l'écriture. Des voleurs de bétail m'ont attaqué ; je les ai occis, puis déculottés, comme il se doit. Le troupeau n'y a pas vu un sauvetage : un cheval m'a renversé, une vache m'a piétiné, et deux moutons ont achevé le travail. Je n'ai jamais eu peur des bêtes.

Pendant ce temps, Wenceslas a pris le trône à Émile, et l'on m'a demandé de jurer fidélité au nouveau maître. J'ai juré il y a quatre jours, par écrit, devant tout le Royaume : je ne jure pas deux fois dans la même semaine. J'ai remis ma charge. J'attends une décision, et personne ne m'en donne, ce qui est presque plus vexant qu'une destitution.

Monsieur le Baron monte la garde sur mon oreiller et siffle dès qu'on approche. Le médecin m'ausculte depuis le couloir. Ma soupe arrive froide, glissée sous la porte.`,
  },
  {
    id: "la-destitution",
    date: "",
    titre: "« L'autre ne savait pas conter »",
    recit: `Il se disait pieds et poings liés, et jurait qu'il ne pourrait rien tant qu'on ne lui aurait pas prêté allégeance. Je la lui ai donc prêtée. À la Couronne, pas à l'homme, et je l'ai proclamé assez haut pour que nul dans la salle ne s'y trompe. Je voulais voir ce qu'il ferait de ses mains, une fois déliées.

Il s'en est servi le soir même, pour me destituer. Ce fut son premier geste de roi. Tout le Royaume a vu ce qu'il valait, et c'est moi qui tenais la chandelle : à ce prix, ma charge n'était pas chère.

Son décret, en revanche, je ne l'ai pas digéré. L'un, disait-il, ne savait pas compter, et l'autre ne savait pas conter. Qu'on me reprenne un ministère, soit : on me l'avait prêté, je le savais. Ma voix, jamais. J'ai dû gratter ma signature moi-même, ligne après ligne, et effacer le mot Ministre de ma propre main. Aucune ballade ne vous prévient que c'est ce moment-là, le plus long.`,
  },
  {
    id: "ordre-de-la-ceinture",
    date: "",
    titre: "L'Ordre de la Ceinture, enfin fondé",
    recit: `Cette nuit, je n'ai pas fermé l'œil. Je suis rentré au Castel Bretelle, qui n'est plus une cabane mais une maisonnette, car la brique a fini par servir. J'ai étalé mes papiers sur la table, et avant que le coq ne se doute de rien, l'Ordre était fondé. Ses statuts tiennent au dos de l'annonce de ma destitution. Il restait de la place, et je n'aime pas le gâchis.

Trois articles, pas un de plus. On ne vise que ceux qui portent un titre ou une charge. On ne vise jamais deux fois le même adversaire dans la même journée. On ne tue pas son public. L'Ordre a aussi son musée : trois vitrines, toutes vides. À côté, une salle annexe bien garnie, où dorment les prises refusées, c'est-à-dire presque toutes les miennes.

L'Ordre a un blason, un Code, un registre et un kanard. Personne ne le reconnaît. Je le précise à qui me le demande, et j'ajoute toujours les deux mots qui l'accompagnent comme un refrain : pour l'instant.`,
  },
  {
    id: "retour-a-la-commanderie",
    date: "",
    titre: "Retour à la Commanderie",
    recit: `Wenceslas est tombé dans la nuit. Je n'ai rien fait d'héroïque : j'ai raconté ce que j'entendais, et il s'est trouvé que cela suffisait. Émile Liarr a repris sa couronne et a nommé son prédécesseur Arbitre des Élégances, le seul titre que celui-ci s'attribuait sans l'avoir. Devant un ouvrage pareil, je me découvre, plume comprise.

La nuit n'était pas finie qu'il m'écrivait pour me reprendre comme barde. Trois minutes plus tard, j'avais rendu l'intendance de Crab Key. Deux jours plus tôt, j'avais juré à ma Reine pirate de ne plus partir pour une charge de passage. Je ne lui ai pas fait de nouvelle promesse, les anciennes avaient assez servi. Je lui ai laissé Monsieur le Baron, qui refusait de quitter l'étang. C'était ce que j'avais de meilleur.

Dans l'après-midi, j'ai repris ma charge à la Commanderie de la Musique et des Esgourdes. Me revoici Ministre de l'Information. On m'avait expliqué devant tout le Royaume que je ne savais pas conter. Je n'attendais qu'une chose : qu'on me redemande de le faire.`,
  },
  {
    id: "les-deux-mats",
    date: "",
    titre: "Quatre pieds de mât",
    chanson: "guerre-des-deux-mats",
    recit: `J'ai décroché un drapeau à Fort Émouchet. Il était rouge, le nôtre aussi, et les deux se tenaient à six pas dans la même rue : cela ne se fait pas, voilà tout. J'ai reçu dans l'heure une lettre du Ministre de l'Économie kralandais, courtoise, qui me priait de remettre l'étendard sur son support. Je me suis excusé. J'ai proposé de repeindre le mât.

Le lendemain, le Roy a fait exactement la même chose à la Capitale, et un Président y a laissé sa charge. Je ne suis donc pas fautif : j'étais en avance sur la doctrine, et seule l'échelle me séparait du génie. Je compte vivre longtemps de cette consolation.

J'ai chanté la chose au pied du mât, qui était encore en réparation ; les deux charpentiers ont posé leurs outils et repris le refrain sans le connaître. Et c'est seulement en saluant que je m'en suis aperçu : Monsieur le Baron était resté dans son étang, à Crab Key. Je n'avais jamais chanté sans lui. Personne ne l'a remarqué. Moi, si.`,
  },
  {
    id: "voyage-avorte",
    date: "",
    titre: "Le voyage avorté",
    recit: `On annonçait une quête au Dendromonde. J'avais prévu d'y aller sans armure, puisque c'est ma manière, et avec de quoi écrire le récit sur place. La politique en a décidé autrement : la quête a été repoussée, puis oubliée, comme tout ce qui n'explose pas dans l'heure.

Je n'en ai rien su à temps, parce que j'étais déjà en chemin. À Milieu, il y avait une tente ; il y avait aussi mes pieds. C'est la tente qui a cédé. La police y a vu un crime politique, et j'ai jugé plus élégant de me livrer moi-même en arrivant plutôt que d'attendre qu'on vienne me chercher. J'ai donc fait de la prison pour une toile et trois piquets, et j'y ai perdu ma charge de ministre. Cela me faisait deux ministères perdus : le premier parce qu'un roi estimait que je ne savais pas conter, le second à cause d'un piquet. Je préfère de loin le second : au moins, c'est vrai.

Sorti de cellule et n'ayant plus rien à faire d'un donjon annulé, j'ai poussé jusqu'en Mystisie. J'y ai bu de l'alcool de cactus, rencontré des musiciens qui n'ont pas nos manières, et subi une tentative de conversion dont je suis revenu très vite et avec une mèche roussie : l'Esprit Boulet a son mot à dire sur ces choses-là, et il le dit par en haut. Je suis rentré quelques jours plus tard. Le Roy m'a rendu ma charge sans que j'aie rien demandé, ce qui est la manière habituelle dont ces choses m'arrivent.

Du Dendromonde, je n'ai vu que la route.`,
  },
  {
    id: "la-boucle-qui-chante",
    date: "",
    titre: "La Boucle qui Chante",
    chanson: "precieuse",
    recit: `J'ai ouvert un bar. Pas un castel, pas un musée : un bar, avec des tables, des tonneaux et une porte qui bat. Il s'appelle La Boucle qui Chante, et celui-ci est à Tribunal Cybermondial, dans Acropole, c'est-à-dire chez les autres. Ce n'est pas le dernier : j'en ouvrirai d'autres, sous le même nom et la même enseigne, dans toutes les villes où l'on me supporte une nuit entière, et cela fera une chaîne de Boucles d'un bout à l'autre du monde. Un ordre qu'on ne reconnaît pas, un musée qui ne contient rien : il me manquait un endroit où les gens viennent d'eux-mêmes.

L'enseigne est un panneau de bois craquelé où l'on a peint une ceinture bouclée en cercle parfait, tendue de cordes comme une lyre. La devise n'y figure pas : la boucle lâche, le refrain tient. Une devise qu'on lit s'oublie ; une devise qu'on répète reste. Les gens de passage croient d'abord à une boutique de cuir. Ils entrent pour demander, et ils restent, ce qui était exactement le calcul.

Le lendemain de l'ouverture, j'y ai chanté pour Dame Précieuse Liarr, candidate aux présidentielles confédérées. Elle a été élue haut la main. Je ne prétends pas y être pour quelque chose ; je ne prétends pas non plus le contraire.`,
    image: "assets/img/boucle-qui-chante.jpg",
    legende: "L'enseigne de La Boucle qui Chante, à Tribunal Cybermondial.",
  },
  {
    id: "le-dendromonde",
    date: "",
    titre: "Le Dendromonde",
    chanson: "l-arbre-est-haut",
    recit: `Nous étions dix au pied de l'Arbre. Thalassa menait, sans armure, ce qui est une façon de dire aux autres qu'ils en portent trop. On monte le Dendromonde comme on monte une tour : la faune change à chaque étage. En bas, des troupeaux qui ne demandent rien à personne. Plus haut, les lianes qui prennent par la cheville, les gorilles, les araignées, les fourmis. Plus haut encore, des hommes qui vivent là depuis toujours et qui n'avaient pas prévu de visite.

J'ai fait ma part dans les premières branches, et j'ai cessé de la faire bien avant le sommet. Mon bras ne valait plus rien. J'ai monté le reste sans frapper un coup, ce qui, pour un escrimeur, est une humiliation, et pour un barde, un poste d'observation.

Au sommet, il y avait l'oiseau. On m'a raconté la suite au comptoir, trois heures plus tard : un canari géant, pris vivant, lié, et confié à quelqu'un qui sait dresser ces bêtes-là. Ce qu'on ne m'a pas raconté, je l'ai lu ailleurs, et c'est la seule chose de cette journée qui m'ait empêché de dormir. Des chasseurs l'avaient enchaîné là, autrefois. Il a tiré sur cette chaîne jusqu'à la rompre, et depuis il se venge des hommes. Le monstre du sommet avait été fabriqué en bas, par des gens comme nous.

Je n'ai pas vu l'oiseau. J'étais plus bas, dans les fourmis. J'en ai quand même fait une chanson : c'est mon métier, et personne d'autre n'allait le faire.`,
  },
  {
    id: "le-roy-pour-rire",
    date: "",
    titre: "Le Roy pour rire",
    chanson: "celui-qui-se-croit-roy",
    recit: `Wenceslas a repris le trône par la force, et m'a retiré ma charge dans la foulée. Je ne compte plus les fois où cet homme m'ôte un ministère ; ce que je retiens, c'est qu'il ne m'a jamais expliqué pourquoi, ni la première fois, ni celle-ci. Un gouvernement en place, dont j'étais fier de faire partie, renvoyé sur le caprice d'un seul. Celui-là avait nos allégeances : il ne les avait jamais demandées, il les avait méritées.

Puis il s'est plaint. Publiquement, longuement, devant tout le Royaume : on ne lui prête plus allégeance, on lui lie les mains, on compte ses jours. Un homme qui a pris le trône sans rien demander à personne réclamait qu'on lui donne le reste sans rien demander non plus. Il ne demandait pas qu'on le juge sur pièce. Il demandait à être payé d'avance, pour un ouvrage que nul ne lui avait commandé.

Je lui ai répondu ce qu'il fallait, et j'ai fait mieux : j'ai écrit une chanson. Je l'ai donnée au Domaine des Rois, à Fort Émouchet, ce qui est le seul lieu du Royaume dont le nom valait le déplacement. J'ai posé une chaise vide sur la table, j'ai demandé à la salle de se lever pour Sa Majesté, et personne ne s'est levé. Je me suis coiffé d'une chope pour faire l'appel d'un conseil qui n'existe plus, et je me suis incliné trois fois devant une porte qui n'existait pas.

La chaise est restée sur la table jusqu'au matin. Le tavernier n'a pas osé la descendre. On chantait encore le refrain dans la rue après la fermeture, et un garçon de la levée m'a demandé qu'on lui écrive les paroles pour les emporter à la caserne. Je les lui ai données. Une chanson qu'on recopie ne m'appartient plus, et c'est précisément à cela qu'elle sert.`,
  },
  {
    id: "medaille-bonnes-manieres",
    date: "",
    titre: "La Médaille des Bonnes Manières",
    recit: `Je n'ai jamais rien demandé à la Couronne, sinon qu'elle reconnaisse mon Ordre, et elle m'a toujours répondu la même chose : rien. Elle vient pourtant de me décorer. Pas pour mes ceintures, pas pour ma lame. Pour ma façon de parler.

Dame Korail, Arbitre des Élégances, a décidé que l'arbitrage s'étendrait désormais à l'art du discours et de la chanson, et m'a remis la Médaille des Bonnes Manières pour la qualité de mes prises de parole, celles de l'ancien ministre comme celles du chanteur. Je me permets de faire observer que ces prises de parole, dans leur immense majorité, visaient le trône. On me décore donc pour la politesse avec laquelle je dis ce qu'on ne souhaite pas entendre. J'accepte sans rougir : c'est très exactement mon métier.

L'Ordre n'est toujours pas reconnu. Le barde, lui, est médaillé par la Couronne. J'accroche la médaille au mur du bar, à côté de la vitrine vide : les deux racontent la même histoire, chacune à sa façon.`,
    image: "assets/img/medaille-bonnes-manieres.jpg",
    legende: "La Médaille des Bonnes Manières, décernée par Dame Korail, Arbitre des Élégances.",
  },  {
    id: "outrage-a-la-personne",
    date: "",
    titre: "Outrage à la personne",
    recit: `J'ai fini par cesser de parler en l'air. On ne reproche pas indéfiniment à un homme de ne rien faire si l'on ne fait rien soi-même, et je commençais à ressembler à ce que je dénonçais. J'ai donc déclaré publiquement que je ne chanterais plus rien de neuf tant que l'usurpateur n'aurait pas été usurpé à son tour. C'était mon unique bien, et je l'ai retiré de la circulation.

Restait la soirée à occuper. Je l'ai passée au comptoir, à côté du Roy, qui s'y trouvait aussi et qui n'y était pas davantage. Je lui ai payé une chope : il ne l'a pas vue. Je lui ai parlé : il ne m'a pas entendu. J'ai donc sorti mes pinceaux, par acquit de conscience et pour la science, et je lui ai peint sur la figure une couronne, deux moustaches et quelques fioritures. J'ai reculé d'un pas pour juger de l'effet, et j'y suis revenu pour la couronne. Il n'a pas bronché.

La maréchaussée est entrée au moment où j'ajoutais une étoile au sommet du crâne. On m'a expliqué que le visage du Roy n'est pas un espace d'expression, ce que j'ai contesté avec les arguments d'un homme ayant bu, c'est-à-dire mal. On m'a prié de le nettoyer avant de m'emmener. Je l'ai fait à genoux, avec un linge, un bon quart d'heure. Il n'a toujours rien dit.

Le carrosse, lui, a parlé. Il s'est moqué de moi pendant que je m'exécutais, deux fois, la seconde avec insistance. J'ai réglé cette affaire-là sur-le-champ, et j'ai terminé la nuit à dégriser en cellule. Le morceau de cercle de fer que j'en ai rapporté a été refusé à l'homologation, et je ne discute pas la parole du Juge d'Armes.

On m'a arrêté pour outrage à la personne. Il aurait fallu, pour cela, qu'il y en eût une.`,
  },
  {
    id: "chasse-pour-une-boucle",
    date: "",
    titre: "La boucle fait le Seigneur",
    chanson: "le-roy-des-coeurs",
    recit: `Bohé d'Umont a pris le trône à Wenceslas, et m'a rendu l'Information dans la foulée. J'avais dit devant tout le Royaume à quelle condition je prêterais allégeance : le jour où la Couronne et celui qui la porte cesseraient d'être deux choses différentes. Il a réglé la question sans rien me demander. J'ai donc plié le genou, ce que je n'avais plus fait depuis longtemps, et cela m'a coûté moins cher que je ne le craignais. Je lui devais un refrain. Je le lui ai donné le soir même, chez Alice, Malcom et Katniss.

Le lendemain, une déclaration royale. L'Ordre de la Ceinture devient l'Ordre Royal de la Ceinture. Son fondateur est fait Seigneur et Grand Maître, à vie, et transmet son titre à qui lui succédera. Il reçoit en outre le pouvoir d'adouber des Chevaliers au nom du Roi, au terme d'un noviciat dont il fixe seul la durée et le contenu, à la seule condition qu'il serve la Couronne. J'ai relu le parchemin trois fois pour m'assurer que je n'y avais pas ajouté de lignes moi-même.

Il faut maintenant que je dise une chose que peu de gens savent. On m'a renvoyé de mon école d'escrime le matin de l'examen, devant les autres, pour avoir eu l'audace de dégrafer la ceinture de mon professeur. C'est de là que vient l'Ordre tout entier, et c'est pour cela que son premier rang s'appelle Recalé : il fallait bien que quelqu'un accueille ceux qu'on avait refusés ailleurs. On m'a chassé pour une boucle. On m'anoblit pour la même.

Pendant des mois, mon blason, ma signature et les murs de ce lieu ont porté la même mention : toujours pas reconnu par la Couronne, pour l'instant. Ce n'était pas une coquetterie, c'était une demande. Elle a reçu sa réponse, et je l'ai effacée partout. L'Ordre est royal, son Grand Maître est noble, et la vitrine est toujours vide.`,
  },
  {
    id: "noblesse-approximative",
    date: "",
    titre: "Noblesse sous bénéfice d'un doute raisonnable",
    image: "assets/img/certificat-noblesse-approximative.jpg",
    legende: "Certificat de Noblesse Approximative. Décerné par la Duchesse Keera. À honorer approximativement.",
    recit: `Le lendemain de mon anoblissement, la Duchesse Keera m'a remis un Certificat de Noblesse Approximative. Elle me recommande d'en être approximativement fier et de l'honorer avec ma brillance coutumière. Je n'ai pas discuté. On ne négocie pas une distinction : on la prend, et on s'incline.

Elle complète une collection que j'ai mis des mois à constituer. Un Ordre royal dont la vitrine est vide. Un Conservatoire dont la salle des pièces refusées est mieux fournie que la grande. Et désormais une noblesse approximative reconnue. Je ne possède que des choses qui y sont presque, et je m'en accommode mieux que de la plupart des certitudes qu'on m'a proposées.

Je l'ai accroché au Conservatoire, entre une vitrine vide et la première pièce refusée. C'est l'endroit du Royaume où il est le plus chez lui. Quant à l'honorer approximativement, la Duchesse peut compter sur moi : l'approximation est la seule chose que je fasse avec une précision parfaite.`,
  },  {
    id: "ronronniversaire",
    date: "",
    titre: "La seule chanson sans victime",
    chanson: "ronronniversaire",
    image: "assets/img/chronique-ronronniversaire.jpg",
    recit: `Personne ne m'avait rien demandé. C'est bien ce qui m'a surpris.

Depuis des mois je chante contre. Contre un Roy qui se croyait Roy, contre un portier devenu monarque, contre ceux qui confondent la Couronne et la tête qui la porte. Ce soir-là, à l'Hôtel Chez Alice, Malcom et Katniss, je suis venu de moi-même, et il n'y avait personne à abattre. Alice fêtait son anniversaire. Elle chante, elle aussi, et elle chante bien, ce que je ne dis pas souvent et jamais deux fois.

J'ai prolongé l'Ambiance de Fête. Rosalia a joué, Alicia Tared a joué, Koshka a joué. On lui a offert un coffre-fort, un disque, une toile de jute. Moi j'avais une chanson et un refrain où la salle crie Miaou. C'est la première fois de ma carrière qu'on me reprend mieux que je ne chante.

Quelques jours plus tard, je les ai naturalisés tous les deux entre deux choppes, elle et son mari. Une taxe, un coup de tampon, et les voilà ruthvènes. J'ai dit à Alice que ça valait second cadeau. Elle a trouvé que le premier était mieux.

Je n'ai moqué personne ce soir-là. Une fois l'an, ça ne me tuera pas.`,
  },
];
