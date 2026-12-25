// Le Répertoire. Une entrée par chanson, dans l'ordre de sortie : la plus
// ancienne en premier. Ajoute donc les nouvelles à la fin du tableau.
// Le Répertoire les affiche de la plus récente à la plus ancienne, et
// l'accueil met la dernière du tableau en avant comme « dernière chanson ».
// Le numéro affiché (I, II, III…) est le rang de sortie.
//
// Champs :
//   id          identifiant unique, sans espace
//   titre
//   contexte    pourquoi et pour qui elle a été écrite (paragraphes séparés
//               par une ligne vide)
//   dedicataire facultatif
//   style       facultatif, genre musical
//   sunoId      identifiant Suno (le long code de l'adresse /song/…).
//               Sert au lecteur intégré.
//   lien        adresse de la chanson sur Suno
//   paroles     texte complet. Strophes séparées par une ligne vide.
//               Une ligne qui commence par « Refrain » ou entre crochets
//               ([Refrain], [Couplet 2]…) est affichée comme intertitre.

export default [
  {
    id: "pleurez-pauvres-petunias",
    titre: "Pleurez, pauvres pétunias",
    contexte: `Le 13 octobre, à midi, le Capitaine Sysson a tiré quatre ogives nucléaires sur Structural. La première a rasé une rue, la deuxième un champ de rien, la troisième s'est perdue en chemin, la quatrième a fauché un parterre de fleurs. Bilan humain : personne. Madame Karen Vanderbilt, bourgmestre de Structural, a crié au crime de guerre sur la place publique. J'ai fait remarquer que la population civile n'avait même pas renversé son thé. Elle m'a reproché mon manque d'humanité.

Je lui ai répondu en musique le jour même, debout sur une table du Rhum à ranger, un brassard de crêpe noir au bras. Les dons sont allés à Structural. Monsieur le Baron veillait sur le chapeau, un minuscule nœud noir autour du cou.`,
    dedicataire: "Les victimes de Structural, et Madame la Bourgmestre",
    style: "Troubadour, gigue baroque",
    sunoId: "a85c0c3d-8be4-432d-955f-c1e3dfbb59bd",
    lien: "https://suno.com/song/a85c0c3d-8be4-432d-955f-c1e3dfbb59bd",
    paroles: `À Structural, un mardi midi,
Quatre ogives tombèrent du paradis :
L'une rasa la rue, l'autre un champ de rien,
La troisième se perdit en chemin,
Et la dernière, d'un geste meurtrier,
Faucha les fleurs d'un parterre entier.

Pleurez, pleurez, pauvres pétunias,
Fauchés en fleur, sans un dernier éclat !
Pleurez la rue qui menait quelque part,
Et ce missile égaré dans le brouillard !

Depuis ce jour, la ville a bien changé :
On vit la nuit, on fuit le soleil d'été,
Et le matin, dans chaque basse-cour,
Les Confédérés pondent leurs œufs du jour.

Pleurez, pleurez, pauvres pétunias,
Le Baron, lui, ne vous pleurera pas !
Il garde l'étang, le bec et l'œil sévère :
Qu'aucun mutant ne ponde sur sa rivière !`,
  },
  {
    id: "port-magmor",
    titre: "Port Magmor",
    contexte: `Ma première chanson ici, écrite à l'auberge du Rhum à ranger pour la ville qui m'a accueilli. Un rocher, une taverne, des tables trop petites pour la foule, des pirates et des seigneurs qui boivent côte à côte jusqu'à l'aube.

On y perd tout, même son or. On y revient quand même.`,
    dedicataire: "Port Magmor et ses buveurs",
    style: "Chant de marins, gigue baroque",
    sunoId: "b2a1cbc2-c215-46cf-9b95-2142e3892eee",
    lien: "https://suno.com/s/CtcK59jI35YNw14o",
    paroles: `Sur son île de rochers gris,
Battue par les vents et les cris,
Port Magmor dormait sans bruit,
Le rhum pleurait toutes les nuits.

Mais voilà que les portes s'ouvrent,
Que les chopes se recouvrent,
Que les tables sont trop petites,
Et que les bouteilles se vident vite !

Port Magmor, Port Magmor,
On y perd tout, même son or !
Mais on y boit jusqu'à l'aurore,
Port Magmor, Port Magmor !

Qu'importe d'où vient le voyageur,
Qu'il soit pirate ou bien seigneur,
Ici, tant que la chope est pleine,
On oublie les rois et les reines !

Port Magmor, Port Magmor,
On y perd tout, même son or !
Mais on y boit jusqu'à l'aurore,
Port Magmor, Port Magmor !`,
  },
  {
    id: "vive-le-roy",
    titre: "Vive le Roy Emile",
    contexte: `Écrite pour le retour du Roy Émile sur le trône. Il gardait la couronne depuis feu Ranxerox ; on la lui a prise ; il l'a reprise, depuis le Valégro, poliment, sans une goutte de sang. Le trône est passé du cierge au bal en un seul jour.

Je l'ai chantée le jour de mon ralliement. J'y jure ma ceinture. Pardon : ma foi.`,
    dedicataire: "Sa Majesté le Roy Émile",
    style: "Chanson de taverne",
    sunoId: "8fbff897-4bf3-4669-96c1-d24c03e8566b",
    lien: "https://suno.com/s/PRNi7Hjd5lh0wGfV",
    paroles: `Pour le Roy… et pour tous ceux qui ont soif !

On priait matin et soir,
On votait à genoux,
La couronne, au fond d'un tiroir,
Prenait la poussière… et nous ?
Nous rêvions d'un roi qui danse,
D'un bal, d'un vin, d'un serment ;
Et du Valégro, en silence,
Est venu le changement.

Vive le Roy, vive Emile !
Le trône a retrouvé son roi !
Remplissez les coupes, la ville
Danse ce soir comme autrefois !

Il l'avait gardée, cette couronne,
Depuis feu Ranxerox, jalousement ;
On la lui prit, mais il pardonne :
Il l'a reprise… poliment.
Sans une goutte de sang versé,
Sans un canon, sans un tambour,
La Dame a vu le trône passer
Du cierge au bal en un seul jour.

Vive le Roy, vive Emile !
Le trône a retrouvé son roi !
Remplissez les coupes, la ville
Danse ce soir comme autrefois !

Que les Seeliens gardent leurs prières,
Leurs temples et leurs vieux secrets ;
Qu'ils conseillent, qu'ils soient nos frères…
Mais le trône est Ruthvène, à jamais.

Et s'il faut, pour la Chevalerie,
Un premier chevalier sous votre loi,
Il est déjà là, plume au vent, qui rit,
Et jure sa ceinture… pardon, sa foi !

Vive le Roy, vive Emile !
Le trône a retrouvé son roi !
Remplissez les coupes, la ville
Danse ce soir comme autrefois !
Vive le Roy, vive Emile !
Que sonnent cors et hautbois !`,
  },
  {
    id: "la-termitiere",
    titre: "La Termitière",
    contexte: `Écrite au retour de la Grande Termitière, pour Thalassa, Celle qui guide, et Felony, générale au poing solide : nous n'étions que trois à monter, plus Monsieur le Baron, mon sergent.

L'or d'Elmer Caps, traîné là-dedans par un intendant mal tourné, ne m'a jamais intéressé : je montais pour un ocarina. Je suis redescendu sans l'un ni l'autre, avec une chanson, une omelette aux champignons et une ceinture en moins.`,
    dedicataire: "Thalassa et Felony",
    style: "Ballade héroï-comique",
    sunoId: "8a083991-bfd4-480e-ba34-30a6345d2698",
    lien: "https://suno.com/song/8a083991-bfd4-480e-ba34-30a6345d2698",
    paroles: `Oyez ! Ce que je vais chanter, je l'ai vu de mes yeux.
Et j'en ai encore les côtes qui sifflent.

Sous les montagnes de Bananie
Dort un gouffre que nul n'oublie :
La Termitière et ses cent étages,
Cent fois la peur, cent fois le carnage.
L'or d'Elmer Caps y fut traîné
Par un intendant mal tourné ;
Mais l'or ne fut jamais mon appât :
Je montais pour un ocarina.

Cent étages ! Cent batailles !
Cent fois l'estoc, cent fois la taille !
Ni fuite, ni grâce, ni merci :
On monte, on monte, et l'on survit !
Plus haut ! Plus haut ! Jusqu'au sommet !
La Termitière ne nous aura jamais !

Nous n'étions que trois à monter,
Trois fous que rien n'a arrêtés :
Thalassa fut Celle qui guide,
Felony, générale au poing solide,
Et moi, bardé de mon velours,
Sans casque, sans plaque et sans secours.
Sur mon épaule, blanc et méchant,
Monsieur le Baron, mon sergent.

Cent étages ! Cent batailles !
Cent fois l'estoc, cent fois la taille !
Ni fuite, ni grâce, ni merci :
On monte, on monte, et l'on survit !
Plus haut ! Plus haut ! Jusqu'au sommet !
La Termitière ne nous aura jamais !

Au dixième étage, les araignées
Tendaient leurs toiles par milliers ;
Au cinquantième, les fourmis,
Hautes comme un homme, et sans merci.
Et tout là-haut, dans la fumée,
Rôde une Salamandre affamée :
D'un homme, de sa lame et de son fer,
Elle ne laisserait qu'un squelette clair.

Cent étages ! Cent batailles !
Cent fois l'estoc, cent fois la taille !
Ni fuite, ni grâce, ni merci :
On monte, on monte, et l'on survit !
Plus haut ! Plus haut ! Jusqu'au sommet !
La Termitière ne nous aura jamais !

J'ai compté jusqu'à quarante,
Après, la mémoire est flottante :
On ne compte plus ses ennemis
Quand on se bat pour rester en vie.
Ma Korsaire a chanté bien haut,
Mon pourpoint a trois trous de trop ;
J'ai perdu ma plume au combat,
Et les trois quarts de mon sang-froid.

Cent étages ! Cent batailles !
Cent fois l'estoc, cent fois la taille !
Ni fuite, ni grâce, ni merci :
On monte, on monte, et l'on survit !
Plus haut ! Plus haut ! Jusqu'au sommet !
La Termitière ne nous aura jamais !

Au centième, j'ai plié le genou,
Non par respect, juste à bout ;
J'ai détaché là ma ceinture,
Et l'ai clouée dans une pierre dure.
Qui veut la reprendre, qu'il monte :
Cent étages, et qu'il les compte.

Puis il a fallu redescendre.
Cent étages, messieurs. En tenant mes chausses.
Le ridicule se mérite. Celui-là, je l'avais bien gagné.

Cent étages ! Cent batailles !
Cent fois l'estoc, cent fois la taille !
Gloire à Thalassa qui nous mène,
Gloire à Felony, lame sereine,
Et gloire au kanard sans pitié
Qui en a mordu la moitié !
Plus haut ! Plus haut ! Jusqu'au sommet !
La Termitière ne nous aura jamais !

Le trésor elmérien ? Improbable...
L'ocarina ? Tout aussi Introuvable.
Mais j'ai rapporté mieux : une chanson.
Et une omelette aux champignons.`,
  },
  {
    id: "guerre-des-deux-mats",
    titre: "La Guerre des Deux Mâts",
    contexte: `Au sommet de la Capitale, le Roy Emile et le Président Golgoth se sont disputé un mât. L'un hissait le lys, l'autre l'arrachait, et ainsi de suite pendant des heures, devant deux armées qui n'ont pas eu à dégainer. Le Roy a fini par glisser sous la main de son adversaire le drapeau d'une autre nation. Golgoth l'a hissé sans regarder. Ses propres officiers l'ont déshabillé sur place.

Je précise, parce qu'on finira par me le reprocher, que j'avais moi-même changé un drapeau de support quelques jours plus tôt, à Fort Émouchet, pour des raisons strictement décoratives. Je n'ai renversé aucun chef d'État. J'ai reçu une lettre fort courtoise du Ministre de l'Économie kralandais. L'échelle fait tout.

Je l'ai chantée au pied du mât, qui était encore en réparation. Les deux charpentiers ont posé leurs outils et repris le refrain sans le connaître. Et si l'on ne devait retenir qu'une chose de cette journée, ce ne sont pas les mâts : pendant la farce, Sir Sysson et Sœur Felony reprenaient le Duché de la Capitale. C'est pour eux qu'il y a un dernier couplet.`,
    dedicataire: "Les charpentiers de la Capitale, seuls vainqueurs de cette guerre",
    style: "Chanson à boire, gigue de taverne",
    sunoId: "aae148d7-aa47-4d47-aafd-2165dd602e32",
    lien: "https://suno.com/s/njjuw07Xm9sdk9J8",
    paroles: `[Refrain]
Hisse le mât ! Baisse le mât !
Hisse ta chope, ne la baisse pas !
Deux grands poteaux, deux grands nigauds,
Deux beaux drapeaux, pas un couteau,
Et la Ruthvénie boit à nouveau !

Golgoth montait son étendard,
Emile arrivait en retard.
L'un a dit : cette terre est à moi !
L'autre a dit : n'y compte pas, ma foi !

[Refrain]
Hisse le mât ! Baisse le mât !
Hisse ta chope, ne la baisse pas !
Deux grands poteaux, deux grands nigauds,
Deux beaux drapeaux, pas un couteau,
Ça promet un joli numéro !

Ils se sont battus tout un jour
Sans une lame, sans un tambour.
L'un qui montait, l'autre ôtait,
Et c'est le mât qui a saigné !

[Refrain]
Hisse le mât ! Baisse le mât !
Hisse ta chope, ne la baisse pas !
Deux grands poteaux, deux grands nigauds,
Deux beaux drapeaux, pas un couteau,
Un charpentier et un escabeau !

C'était un mât de cocagne
Sans jambon ni champagne.
En haut : ni prix, ni saucisson,
Rien qu'un drapeau comme seul pompon !

[Refrain]
Hisse le mât ! Baisse le mât !
Hisse ta chope, ne la baisse pas !
Deux grands poteaux, deux grands nigauds,
Deux beaux drapeaux, pas un couteau,
Et pas une miette à manger, là-haut !

Le Roy Emile, discret, lui glissa
Le drapeau rouge d'un autre État.
Golgoth l'a hissé trop vite, et voilà
Un président dans de beaux draps !

[Refrain]
Hisse le mât ! Baisse le mât !
Hisse ta chope, ne la baisse pas !
Deux grands poteaux, deux grands nigauds,
Deux beaux drapeaux, pas un couteau,
Deux hommes, deux mâts, un seul cerveau !

Son armée a levé le nez,
Son armée s'est vue trompée,
On l'a prié de s'en aller :
Il voulait planter, il s'est planté !

[Refrain]
Hisse le mât ! Baisse le mât !
Hisse ta chope, ne la baisse pas !
Deux grands poteaux, deux grands nigauds,
Deux beaux drapeaux, pas un couteau,
Président planté comme un poireau !

Il avait tant grimpé la hampe
Qu'il en gardera une crampe,
Et il redescendit du château
Sans présidence et sans drapeau.

[Refrain]
Hisse le mât ! Baisse le mât !
Hisse ta chope, ne la baisse pas !
Deux grands poteaux, deux grands nigauds,
Deux beaux drapeaux, pas un couteau,
Et les vrais héros n'étaient pas en haut !

Et pendant qu'on jouait du poteau,
Deux Chevaliers, loin du château,
Reprenaient un Duché entier :
Buvez pour eux, et sans compter !

[Refrain]
Hisse le mât ! Baisse le mât !
Hisse ta chope, ne la baisse pas !
Deux grands poteaux, deux grands nigauds,
Deux beaux drapeaux, pas un couteau,
Et la Ruthvénie boit à nouveau !`,
  },
  {
    id: "trois-noms",
    titre: "Trois Noms",
    contexte: `Le Roy m'a rendu ma charge et, pour premier ouvrage, m'a demandé de chanter trois de ses chevaliers. J'ai lu tout ce que le Royaume dit d'eux avant d'écrire une ligne, et j'ai trouvé peu de chose : nos récits de bataille ne nomment jamais personne, ils disent « nos vaillants Chevaliers » et passent au banquet. C'est précisément le défaut qu'un barde est là pour réparer.

Dame Mélisende a quitté sa maison pour qu'on raconte sa saga ; elle a rendu l'épée un jour, blessée, et l'a reprise le lendemain. Messire Uther a juré croisade, a servi longtemps comme sergent sans que personne le remarque, et a connu la cellule avant les honneurs. Dame Felony a porté la couronne, mené l'armée, grimpé la Termitière jusqu'au sommet, repris la Capitale, et sert encore aujourd'hui sans rien réclamer.

Ce n'est pas une chanson à boire. Je l'ai écrite pour qu'on puisse la chanter en marchant, et je l'ai donnée pour la première fois à Fort Émouchet, devant des hommes de la levée qui mangeaient sans se parler. Au premier refrain, deux cuillères se sont arrêtées. À la fin, ils étaient debout. Aucun des trois n'était dans la salle, et c'était mieux ainsi : ce soir-là, ce n'étaient pas eux qui avaient besoin de l'entendre.`,
    dedicataire: "Mélisende de Clairval, Uther de la Valette, Felony",
    style: "Ballade de marche, chant de soldats",
    sunoId: "53439177-9096-460d-9d7c-458a765063bf",
    lien: "https://suno.com/s/JoS2hLR7EzID4Vm3",
    paroles: `[Refrain]
Sonnez trompettes, sonnez tocsin !
Trois noms portés jusqu'au matin !
Mélisende ! Uther ! Felony !
Debout, Ruthvènes, la nuit finit !

Elle a quitté maison et nom
Pour qu'on lui fasse une chanson.
Devant elle, des rangs serrés
De visages tous répétés.
Elle a hurlé sur ses soldats
Jusqu'à les redresser d'un pas.
Blessée, elle entrait en légende ;

Au matin, debout ! MÉLISENDE !

[Refrain]
Sonnez trompettes, sonnez tocsin !
Trois noms portés jusqu'au matin !
Mélisende ! Uther ! Felony !
Debout, Ruthvènes, la nuit finit !

Adoubé jeune par un baron,
Il a juré sans condition
De poursuivre le mal en tout lieu,
Dans les caves comme dans les cieux.
Sergent longtemps, jamais pressé,
Il servait sans être annoncé.
Il a connu la paille et le fer ;

Il en ressort debout ! UTHER !

[Refrain]
Sonnez trompettes, sonnez tocsin !
Trois noms portés jusqu'au matin !
Mélisende ! Uther ! Felony !
Debout, Ruthvènes, la nuit finit !

Elle a porté couronne un temps,
Elle a mené l'armée longtemps.
Elle a grimpé la Termitière
Jusqu'au sommet, où l'air se resserre.
Elle a repris la Capitale,
Debout jusqu'à l'heure finale.
Les rois s'en vont, les reines aussi ;

Celle-là sert encore ! FELONY !

[Pont]
Ils avaient le nombre et l'acier,
Nous n'avions que trois noms à crier.
Criez-les fort, et c'est fini :
MÉLISENDE ! UTHER ! FELONY !

[Refrain]
Sonnez trompettes, sonnez tocsin !
Trois noms portés jusqu'au matin !
Mélisende ! Uther ! Felony !
Debout, Ruthvènes, la nuit finit !`,
  },
  {
    id: "precieuse",
    titre: "Précieuse",
    contexte: `La Confédération Libre élit son président. J'y suis étranger, je n'y vote pas, et personne ne m'avait rien demandé ; mais j'ai écouté ce que les candidats promettaient, et j'ai écrit sur la seule qui ne promette pas d'incendie.

Il faut avoir vu ce pays ces dernières semaines pour comprendre la chanson. Un président y a perdu sa charge pour avoir hissé le mauvais drapeau. On y a donné une province comme on offre un bouquet, et repris une ville le lendemain. Chaque saison apporte un nouveau maître, et le peuple finit par ne plus savoir chez qui il habite. Dame Précieuse Liarr parle de justice, de droit, et d'un peuple qui choisit sa voie. C'est peu de chose, et c'est exactement ce qui leur manque.

Je l'ai chantée chez moi, à La Boucle qui Chante de Tribunal Cybermondial, le lendemain de l'ouverture : je ne chante pas sur la place publique d'un pays qui n'est pas le mien. Dans mes propres murs, en revanche, je chante ce que je veux. La salle a repris le refrain sans qu'on le lui demande, ce qui est le seul sondage auquel j'accorde du crédit. Il avait raison : elle a été élue haut la main.`,
    dedicataire: "Précieuse Liarr, candidate à la présidence de la Confédération Libre",
    style: "Chant de campagne, marche de rue",
    sunoId: "a9480623-d66a-4e2d-8e0b-d3a189b9e56b",
    lien: "https://suno.com/s/71WgcPiHMNl7Kovd",
    paroles: `[Refrain]
Précieuse, Précieuse !
Une main ferme et sérieuse !
Des lois, des toits, des murs certains,
Et le même drapeau demain !

On a vu là-bas des présidents
Tomber pour un drapeau au vent.
On a vu donner des provinces
Comme on offre un bouquet de prince.
Chaque saison, un nouveau maître,
Chaque matin, une autre fenêtre.
Un peuple n'est pas un jouet :
Il veut savoir chez qui il est.

[Refrain]
Précieuse, Précieuse !
Une main ferme et sérieuse !
Des lois, des toits, des murs certains,
Et le même drapeau demain !

Elle ne promet pas la lune,
Ni la gloire, ni la fortune.
Elle parle de justice et de droit,
Et d'un peuple qui choisit sa voie.
Pas d'incendie, pas de vengeance :
Des urnes et de la patience.
Ce n'est pas un rêve, c'est vrai :
C'est seulement ce qu'on attendait.

[Refrain]
Précieuse, Précieuse !
Une main ferme et sérieuse !
Des lois, des toits, des murs certains,
Et le même drapeau demain !

Confédérés, voilà le jour :
On ne vote pas pour l'amour,
Ni pour le plus grand des discours —
On vote pour ce qui tient toujours.
Vous cherchez une main sérieuse,
Patiente, sobre et courageuse ?
Elle ne s'est jamais faite peureuse,
Et son nom le dit — Précieuse !

[Refrain]
Précieuse, Précieuse !
Une main ferme et sérieuse !
Des lois, des toits, des murs certains,
Et le même drapeau demain !`,
  },
  {
    id: "l-arbre-est-haut",
    titre: "L'Arbre est haut",
    contexte: `Écrite au retour du Dendromonde, pour une quête dont je n'ai pas tenu la lame jusqu'au bout. Nous étions dix ; j'ai monté tout l'Arbre et j'ai cessé de me battre bien avant le sommet.

Le couplet du milieu n'est pas de moi : il est dans les vieux textes. Des chasseurs ont enchaîné un canari géant au sommet du Dendromonde. Il a fini par rompre sa chaîne, et depuis il se venge des hommes. J'ai seulement mis cela en rimes, parce que personne ne le chantait.

Je ne l'ai pas vu. Je l'écris dans le dernier vers, et je ne le retirerai pas : un barde qui s'invente une victoire perd le droit de raconter celles des autres.`,
    dedicataire: "Les dix du Dendromonde",
    style: "Chant de montée, ballade de taverne",
    sunoId: "bd2c4390-cbeb-475d-af9a-9702c8795270",
    lien: "https://suno.com/s/jmxZmewxNqbjfn5m",
    paroles: `[Refrain]
Monte, monte, l'Arbre est haut !
Garde ta lame et ton chapeau !
Des lianes, des loups, des museaux,
Et tout en haut, il y a l'oiseau !

Au pied de l'Arbre, les troupeaux,
Des vaches, des moutons, des chevaux.
Plus haut, la liane qui t'enserre,
Et le gorille, et sa colère.
Puis l'araignée, puis la fourmi,
Puis le primitif endormi.
Et plus haut encore, on l'entend :
Quelque chose crie dans le vent.

[Refrain]
Monte, monte, l'Arbre est haut !
Garde ta lame et ton chapeau !
Des lianes, des loups, des museaux,
Et tout en haut, il y a l'oiseau !

Jadis, des chasseurs téméraires
L'ont enchaîné dans la lumière.
Il a tiré sur sa chaîne cent ans,
Et la chaîne a cédé pourtant.
Depuis, il ne chante plus jamais :
Il se venge de ce qu'on lui fait.
Ce n'est pas un monstre, mes amis :
C'est un prisonnier qu'on oublie.

Nous étions dix sous la ramure :
Thalassa menait, sans armure,
Korail, Samoh, et puis Koshka,
Armiño près de Luxianna,
Mélisende au plus dur du rang,
Et Felony marchait devant.
Panachey tenait le chemin,
Et moi, je tenais le refrain.

[Refrain]
Monte, monte, l'Arbre est haut !
Garde ta lame et ton chapeau !
Des lianes, des loups, des museaux,
Et tout en haut, il y a l'oiseau !

L'oiseau a pris Koshka d'un coup,
Felony l'a repris au cou.
Ils l'ont lié sans le tuer,
Et l'ont donné à faire dresser.
J'y étais, mais hors de combat :
Je n'avais plus de force au bras.
Et au sommet claque un drapeau ;
On l'a pris sans moi, cet oiseau.

[Refrain]
Monte, monte, l'Arbre est haut !
Monte, monte...
Et tout en haut, il y a l'oiseau !`,
  },
  {
    id: "celui-qui-se-croit-roy",
    titre: "Celui qui se croit Roy",
    contexte: `Écrite le jour où l'on m'a repris ma charge, et donnée le soir même au Domaine des Rois, à Fort Émouchet.

Elle ne nomme personne. C'est délibéré : on ne réclame pas réparation pour une chanson où l'on n'apparaît pas, et on ne peut pas exiger qu'elle cesse sans admettre devant tout le monde qu'elle vous concerne. J'ai seulement prévenu la salle que je ne répondais pas des coïncidences.

Il y avait une chaise vide sur la table, une chope sur ma tête en guise de couronne, et trois révérences adressées à une porte qui n'existait pas. La chaise est restée là jusqu'au matin ; personne n'a osé la descendre.`,
    dedicataire: "Personne. Chacun y mettra le nom qu'il voudra.",
    style: "Chanson à boire, guignolade de taverne",
    sunoId: "141ba4cb-c823-4594-b80a-016efc98a8ed",
    lien: "https://suno.com/s/Q2h46JfWvQB7iYXW",
    paroles: `[Refrain]
Il se croit Roy, il se croit grand,
Il se croit même intéressant !
Il n'y a qu'un homme pour y croire
Et c'est lui, devant son miroir !

Il débarque un beau jour de pluie,
Sans qu'on l'appelle, sans qu'on le prie.
Le Royaume va mal, dit-il.
Demandez-lui pourquoi : il file.
Il n'a ni preuve ni raison,
Mais il a repris la maison.
Et pour tout discours au palais :
Il s'assied, et puis il se tait.

[Refrain]
Il se croit Roy, il se croit grand,
Il se croit même intéressant !
Il n'y a qu'un homme pour y croire
Et c'est lui, devant son miroir !

Il a chassé tout son conseil :
Il n'écoutait que son oreille.
Il fait l'appel, seul, à voix haute ;
Personne ne répond ? C'est de leur faute.
La salle est vide, et c'est tant mieux :
Un contradicteur serait fâcheux.
Il siège seul, il ronfle un peu,
Et il trouve le Royaume heureux.

[Refrain]
Il se croit Roy, il se croit grand,
Il se croit même intéressant !
Il n'y a qu'un homme pour y croire
Et c'est lui, devant son miroir !

Aux Ruthvènes, jamais un mot,
Qu'un confédéré frappe au château,
Il ouvre, il sourit, il l'installe,
Il lui fait même visiter la salle.
L'étranger mange, l'étranger prend,
Et dit merci en repartant.
Chez nous, les gourmands font la fête,
Et le pantin fait la courbette.

[Refrain]
Il se croit Roy, il se croit grand,
Il se croit même intéressant !
Il n'y a qu'un homme pour y croire
Et c'est lui, devant son miroir !

Dans sa tête, il règne, il décide,
Il mène, il tranche, il intimide.
Dans la nôtre, il traîne un habit
Qui est hélas trop grand pour lui.

Puis un matin il disparaît,
Comme il était venu : muet.
Il reviendra dans quelque temps,
Reprendre le trône en passant.
On en rit déjà au comptoir,
Et l'on en rira jusqu'au soir.
Nul ne l'a encore raccourci :
Ce n'est pas peur, c'est par merci.

[Refrain]
Il se croit Roy, il se croit grand,
Il se croit même intéressant !
Il n'y a qu'un homme pour y croire
Et c'est lui, devant son miroir !

À la vôtre, Sire Wenceslas.
Un jour on ne rira plus. Hélas.`,
  },
  {
    id: "le-roy-des-coeurs",
    titre: "Le Roy des Cœurs",
    contexte: `Ma première chanson depuis que j'avais rendu ma voix. J'avais juré de ne plus rien chanter tant que l'usurpateur ne serait pas usurpé ; Bohé d'Umont a réglé la question, et je lui devais donc un refrain.

C'est la plus longue pièce de mon répertoire, et la seule où je chante un confrère. Avant d'être Roy, il chantait à la porte d'une taverne contre quelques pièces, et son art, de son propre aveu, ne valait pas grand-chose. Le mien vaut mieux et m'a mené en cellule. Les dames ont tranché.

Je l'ai donnée chez Alice, Malcom et Katniss, c'est-à-dire dans l'auberge qui porte le nom de deux des compagnons avec lesquels il avait quitté la Capitale au deuxième couplet. Je n'avais pas choisi le lieu. Je n'ai pas prétendu le contraire non plus.`,
    dedicataire: "Sa Majesté le Roy Bohé d'Umont",
    style: "Chanson de geste, ballade de taverne",
    sunoId: "ff1e50d1-ede2-4a0f-a833-582d89e859fa",
    lien: "https://suno.com/s/7zgcJ5GE9nXJsXKA",
    paroles: `Il est arrivé en Ruthvénie sans chaussette,
Sans un sou, sans un nom, sans la moindre conquête.
Il règne aujourd'hui, la couronne sur la tête,
Sur le cœur de nos dames, sans la moindre défaite !

À la Techno choppe, le soir,
Bohé chantait pour pouvoir boire.
Les seigneurs payaient par pitié,
Les dames payaient par amitié.
Chez les sans-chaussettes, un matin,
Wenceslas, Kraland en sous-main,
Brûla les urnes, la furie :
Les voix furent à l'ennemi.

Bohé partit sans un discours,
Alice, Malcom, Cyphia autour.
En mer, Magmor en fit sa proie,
Le séducteur séduit, ma foi.
Nicolavitch le mit au mât,
Et ne desserra pas les bras.
Géofront, Crab Key, puis enfin
Le Valégro, bout du chemin.

Il est arrivé en Ruthvénie sans chaussette,
Sans un sou, sans un nom, sans la moindre conquête.
Il règne aujourd'hui, la couronne sur la tête,
Sur le cœur de nos dames, sans la moindre défaite !

Il se dressa contre Emile Liarr,
Le duc, le gourou, le criard.
Battu, moqué, mais pas noyé :
Landrael en fit son officier.
Aux Karaïbes, par la mer,
Il y mata les sanguinaires.
Le palais pris, le port en paix :
Premier Duc, lui qui mendiait.

Landrael lui apprit à parler,
C'est tout ce qu'il faut pour régner.
Il enchaîna fêtes et discours,
Et fit à Elune la cour.
L'arbre arraché le perdit,
La Culotte Sacrée s'assit.
Corsaire, et jamais de repos :
On le fit Duc du Valégro.

Il est arrivé en Ruthvénie sans chaussette,
Sans un sou, sans un nom, sans la moindre conquête.
Il règne aujourd'hui, la couronne sur la tête,
Sur le cœur de nos dames, sans la moindre défaite !

Il céda son duché à Liarr.
Il prit Ranxerox, bien plus tard.
La guerre s'arrêta d'un coup.
Le Royaume en sortit debout.
Il courtisa Korail en secret.
Landrael, son mari, l'ignorait.
Celui-ci mourut un matin.
Et Korail l'épousa enfin.

Il chantait faux, on le payait ;
Je chantais bien, on m'arrêtait.
Les dames ont tranché, c'est tout :
Il règne assis. Je chante debout.

Puis en Sibéria, Barde Royal,
Il chanta, séduisit fort mal.
Il pesa les rois un à un.
Et aucun ne tenait, pas un.
Thalassa lui rendit l'envie.
Et le voilà Roi aujourd'hui.
Wenceslas, traître d'autrefois,
Bohé l'a chassé, cette fois.

Il est arrivé en Ruthvénie sans chaussette,
Sans un sou, sans un nom, sans la moindre conquête.
Il règne aujourd'hui, la couronne sur la tête,
Sur le cœur de nos dames, sans la moindre défaite !

J'ai juré fidèle au métal,
Jamais à l'homme : c'est égal.
Pour la première fois ici,
Les deux se tiennent : donc me voici.
Il m'a fait Seigneur d'un seul mot.
Ce refrain-là, c'est mon cadeau.

Il est arrivé en Ruthvénie sans chaussette,
Sans un sou, sans un nom, sans la moindre conquête.
Il règne aujourd'hui, la couronne sur la tête,
Sur le cœur de nos dames, sans la moindre défaite !`,
  },  {
    id: "ronronniversaire",
    titre: "Ronronniversaire",
    contexte: `Anniversaire d'Alice Ravenloft, à l'Hôtel « Chez Alice, Malcom et Katniss », le 10 décembre. Personne ne m'avait rien demandé : je suis venu de moi-même célébrer une consœur de scène, qui chante bien, ce que je ne dis pas souvent et jamais deux fois.

Pour une fois, il n'y avait personne à abattre. Rosalia, Alicia Tared et Koshka ont joué ; moi, j'avais un refrain où la salle crie Miaou, et c'est la première fois qu'on me reprend mieux que je ne chante. Quelques jours plus tard, j'ai naturalisé ruthvènes Alice et son mari, entre deux choppes. Je n'ai moqué personne ce soir-là. Une fois l'an, ça ne me tuera pas.`,
    dedicataire: "Alice Ravenloft, la Dalaï-LaMiaou",
    style: "Chanson à boire d'anniversaire, guitare seule puis rythme entraînant, refrain intégralement repris par la salle",
    sunoId: "be6fdb97-bff9-4ca5-8c18-5553176a0363",
    lien: "https://suno.com/song/be6fdb97-bff9-4ca5-8c18-5553176a0363",
    paroles: `Qui fait ronronner les cœurs ?
Alice ! Alice !
Qui apporte le bonheur ?
Alice ! Alice !
Tavernier, ressers-nous !
Miaou ! Miaou !
Tous bourrés, tous debout !
Miaou ! Miaou !
Allez, levons tous nos verres !
Bon anniversaire !
Ce soir, c'est Alice qu'on sert !
Bon anniversaire !

Elle a ouvert sa maison,
On y entre sans façon,
Sans fortune, sans blason,
Sans rien d'autre qu'un prénom.
Alice ! Alice !
Les parias, les sans-abri,
Ont tous une place ici,
Et celui qui n'a plus rien
Repart le ventre bien plein.

Qui fait ronronner les cœurs ?
Alice ! Alice !
Qui apporte le bonheur ?
Alice ! Alice !
Tavernier, ressers-nous !
Miaou ! Miaou !
Tous bourrés, tous debout !
Miaou ! Miaou !
Allez, levons tous nos verres !
Bon anniversaire !
Ce soir, c'est Alice qu'on sert !
Bon anniversaire !

Elle a souri aux puissants,
Elle a servi les mendiants.
Pour elle, c'est toujours pareil :
Un verre, un bon conseil.
Miaou ! Miaou !
Elle n'a pas sorti ses crocs,
Elle garde ça pour plus gros.
Mais le jour où il viendra,
On ne le reverra pas.

Qui fait ronronner les cœurs ?
Alice ! Alice !
Qui apporte le bonheur ?
Alice ! Alice !
Tavernier, ressers-nous !
Miaou ! Miaou !
Tous bourrés, tous debout !
Miaou ! Miaou !
Allez, levons tous nos verres !
Bon anniversaire !
Ce soir, c'est Alice qu'on sert !
Bon anniversaire !`,
  },
];
