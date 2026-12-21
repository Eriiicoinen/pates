/* Données de référence : machine Philips Pasta Maker série 7000 (HR2665/96)
   Sources : mode d'emploi Philips HR2665 (tableau des rapports farine/liquide). */

window.DISQUES = {
  capellini:   { nom: 'Capellini', alias: "cheveux d'ange", cuisson: '1–2 min', usage: 'Bouillons, beurre-citron, sauces très légères' },
  spaghetti:   { nom: 'Spaghetti', alias: '1,6 mm', cuisson: '2–3 min', usage: "Aglio e olio, puttanesca, sauces tomate et à l'huile" },
  spaghettoni: { nom: 'Spaghettoni', alias: 'gros spaghetti', cuisson: '3–4 min', usage: 'Carbonara, cacio e pepe, amatriciana' },
  tagliatelle: { nom: 'Tagliatelle', alias: 'rubans fins', cuisson: '2–3 min', usage: 'Ragù, crème, beurre-sauge' },
  fettuccine:  { nom: 'Fettuccine', alias: 'rubans moyens', cuisson: '3 min', usage: 'Alfredo, crème, champignons' },
  pappardelle: { nom: 'Pappardelle', alias: 'larges rubans', cuisson: '3–4 min', usage: 'Ragù mijotés, champignons, gibier' },
  lasagne:     { nom: 'Lasagne', alias: 'bande à couper en feuilles', cuisson: 'au four directement', usage: 'Lasagnes, minestrone (en carrés)' },
  penne:       { nom: 'Penne', alias: 'tubes biseautés', cuisson: '4–5 min', usage: 'Arrabbiata, vodka, gratins' },
  conchiglie:  { nom: 'Conchiglie', alias: 'coquilles', cuisson: '4–5 min', usage: 'Sauces avec morceaux, farcies, gratins' },
  paccheri:    { nom: 'Paccheri', alias: 'gros tubes', cuisson: '5–6 min', usage: 'Sauces généreuses, farcis, au four' }
};

/* Reconnaître un disque : famille de trous + repère pour le distinguer de ses voisins.
   Les dessins de l'app sont des schémas (forme des trous), pas le nombre exact de trous. */
window.FAMILLES_DISQUES = {
  ronds:   { nom: 'Trous ronds', ico: '⚫', d: 'Pâtes longues et pleines. Il y a trois tailles de trous : mettez les trois disques côte à côte, du plus fin au plus gros.', disques: ['capellini', 'spaghetti', 'spaghettoni'] },
  fentes:  { nom: 'Fentes droites', ico: '➖', d: 'Pâtes en rubans. La longueur de la fente donne la largeur du ruban : plus la fente est longue, plus le ruban est large.', disques: ['tagliatelle', 'fettuccine', 'pappardelle', 'lasagne'] },
  anneaux: { nom: 'Anneaux avec une pastille au centre', ico: '⭕', d: 'Pâtes en tube : la pâte passe autour de la pastille, ce qui crée le trou du tube.', disques: ['penne', 'paccheri'] },
  arcs:    { nom: 'Fentes en arc (forme de C)', ico: '🐚', d: 'La pâte sort recourbée : c’est ce qui donne la coquille.', disques: ['conchiglie'] }
};
window.REPERES_DISQUES = {
  capellini:   'Les trous ronds les plus petits et les plus nombreux, très serrés.',
  spaghetti:   'Des trous ronds de taille moyenne : entre les capellini et les spaghettoni.',
  spaghettoni: 'Les plus gros trous ronds, et les moins nombreux.',
  tagliatelle: 'Les fentes les plus courtes.',
  fettuccine:  'Des fentes de longueur moyenne, un peu plus longues que celles des tagliatelle.',
  pappardelle: 'Des fentes longues, peu nombreuses.',
  lasagne:     'Une seule grande fente, qui fait presque toute la largeur du disque.',
  penne:       'Plusieurs petits anneaux. Le biseau des penne vient de votre coupe : coupez en biais au ras du disque.',
  paccheri:    'Peu d’anneaux, beaucoup plus gros que ceux des penne.',
  conchiglie:  'Des fentes courbées en forme de C.'
};

/* Rapport liquide/farine d'après le tableau Philips (pour 250 g) */
window.FARINES = {
  ble:      { nom: 'Farine de blé T45 / « 00 »', ratio: 95 / 250 },
  semoule:  { nom: 'Semoule fine de blé dur', ratio: 110 / 250 },
  mixte:    { nom: '½ farine T45 + ½ semoule fine', ratio: 102.5 / 250 },
  epeautre: { nom: "Farine d'épeautre", ratio: 87.5 / 250 },
  complete: { nom: 'Farine complète', ratio: 115 / 250 },
  /* Caputo « Pasta fresca e gnocchi » : « 00 » de blé tendre plus forte (≈ 12,5 % de protéines),
     elle boit un peu plus que la T45. Point de départ estimé : 100 ml pour 250 g, à ajuster de ± 5 g. */
  caputo:      { nom: 'Caputo « Pasta fresca e gnocchi » (00)', ratio: 100 / 250,
                 note: 'Avec la Caputo « Pasta fresca e gnocchi », plus riche en protéines que la T45, la pâte est plus élastique et les pâtes se tiennent mieux à la cuisson. Elle demande un peu plus de liquide ; l’app en tient compte. Si la pâte reste poudreuse après 3 min, ajoutez 5 g d’eau. Si elle fait des boules, retirez 5 g la fois suivante.' },
  mixteCaputo: { nom: '½ Caputo Pasta fresca + ½ semoule fine', ratio: 105 / 250,
                 note: 'Avec la Caputo, la pâte mixte est encore plus ferme : parfaite pour les penne et les spaghettoni.' }
};

/* Modes d'utilisation des œufs dans le liquide */
window.MODES_OEUFS = {
  philips: { nom: 'Standard', detail: '1 œuf pour 250 g de farine, le reste en eau (recette Philips).' },
  riche:   { nom: 'Riche', detail: "Le liquide est presque entièrement fait d'œufs entiers." },
  jaunes:  { nom: 'Aux jaunes', detail: "Environ 60 % de jaunes et un œuf entier. Il vous restera des blancs." }
};

window.PATES = {
  classique: {
    nom: 'Pâte aux œufs classique', farine: 'ble', mode: 'philips', couleur: '#F5D58A',
    resume: 'La recette de référence de Philips. Elle va avec tous les disques et ne rate jamais.',
    pourQuoi: ['spaghetti', 'tagliatelle', 'fettuccine', 'lasagne'],
    notes: ['Choisissez le programme « Pâtes aux œufs / aromatisées ».', "Fouettez bien l'œuf avec l'eau avant de verser."]
  },
  riche: {
    nom: 'Pâte riche 100 % œufs', farine: 'ble', mode: 'riche', couleur: '#F2B441',
    resume: 'Les œufs de vos poules remplacent toute l’eau. Couleur dorée, goût intense, texture soyeuse.',
    pourQuoi: ['tagliatelle', 'pappardelle', 'fettuccine', 'lasagne'],
    notes: ["Les œufs contiennent moins d'eau que l'eau pure : si la pâte reste poudreuse au bout de 3 min, ajoutez 5 à 10 g d'eau par l'ouverture du couvercle.",
            'Une pâte très riche colle un peu plus : farinez légèrement les pâtes dès leur sortie.']
  },
  jaunes: {
    nom: 'Pâte aux jaunes (façon tajarin)', farine: 'ble', mode: 'jaunes', couleur: '#EE9B1F',
    resume: 'La pâte piémontaise de fête : très jaune, fine et fondante.',
    pourQuoi: ['capellini', 'tagliatelle', 'fettuccine'],
    notes: ['Gardez les blancs : ils peuvent remplacer l’eau dans votre prochaine fournée de pâte classique, ou servir à des meringues.',
            'Les jaunes sont épais : fouettez-les longtemps avec l’œuf entier et l’eau pour obtenir un liquide homogène.']
  },
  semoule: {
    nom: 'Pâte à la semoule et aux œufs', farine: 'semoule', mode: 'philips', couleur: '#E9C46A',
    resume: 'Des pâtes fermes et rugueuses qui retiennent bien la sauce. Idéale pour les formes courtes.',
    pourQuoi: ['penne', 'paccheri', 'conchiglie', 'spaghettoni'],
    notes: ['Utilisez de la semoule FINE (rimacinata). La semoule moyenne pour couscous ne convient pas.',
            'Les formes courtes gagnent à sécher 20 à 30 min avant cuisson : elles se tiennent mieux.']
  },
  mixte: {
    nom: 'Pâte mixte farine et semoule', farine: 'mixte', mode: 'riche', couleur: '#F0C05A',
    resume: 'Le meilleur des deux : elle tient comme la semoule et reste tendre comme la pâte aux œufs.',
    pourQuoi: ['spaghetti', 'spaghettoni', 'lasagne', 'penne'],
    notes: ['Mélangez les deux farines avant de les verser dans la cuve.', 'Elle est très tolérante, idéale pour débuter avec la pâte riche.']
  }
};

/* Guide machine */
/* Montage d'un disque (détail de l'étape « Montage » du guide) */
window.MONTAGE = [
  'Machine débranchée, posez la cuve sur le bloc moteur et mettez la spatule de mélange en place.',
  'Fixez le porte-disque à l’avant de la cuve.',
  'Posez le disque dans le porte-disque, à plat, en emboîtant bien sa cavité : il ne doit pas avoir de jeu.',
  'Vissez la façade par-dessus jusqu’à ce qu’elle soit bien serrée. Le disque est alors bloqué.',
  'Mettez le couvercle et branchez la machine. Si elle affiche E1, un élément est mal fixé : démontez et remontez.'
];
window.DEMONTAGE = 'Pour changer de disque ou nettoyer : débranchez, dévissez la façade et sortez le disque. Laissez-le sécher 2 à 4 h avant de pousser la pâte durcie hors des trous avec l’outil fourni.';

window.GUIDE = {
  etapes: [
    { t: 'Montage', d: "Insérez la cuve puis la spatule, fixez le porte-disque, posez le disque choisi en emboîtant bien sa cavité, puis vissez la façade. Si la façade ou le disque sont mal montés, la sécurité bloque la machine." },
    { t: 'Programme', d: "Allumez la machine et choisissez « Pâtes aux œufs / aromatisées » avec le bouton de sélection. Le programme « nature » sert aux pâtes farine + eau." },
    { t: 'Pesée de la farine', d: "Retirez le couvercle et attendez que l’écran affiche 0:00. Versez la farine, entre 200 et 600 g. Ne touchez ni la machine ni le cordon pendant la pesée." },
    { t: 'Lecture du liquide', d: "Fermez le couvercle : l’écran affiche la quantité totale de liquide en ml, œufs compris. Entrez ce chiffre dans le calculateur de l’app : il le convertit en grammes et indique combien d’œufs mettre." },
    { t: 'Préparation du liquide à la balance', d: "Pas besoin du verre doseur. Posez un bol sur une balance de cuisine et faites la tare. Cassez les œufs dans le bol, puis ajoutez de l’eau jusqu’au poids indiqué par l’app : pour l’eau, 1 ml = 1 g, et l’app tient compte du fait que l’œuf est un peu plus lourd. Fouettez jusqu’à obtenir un mélange homogène. Philips conseille d’ailleurs la balance, plus précise que le verre." },
    { t: 'Mélange', d: "Appuyez sur marche/pause. Une fois que la spatule tourne, versez le liquide LENTEMENT tout le long de la fente du couvercle. N’ajoutez plus rien ensuite. Ne versez jamais le liquide avant le démarrage, sinon il fuit." },
    { t: 'Contrôle de la texture', d: "La pâte doit ressembler à un crumble humide, avec des grains de la taille d’un petit pois. Si elle forme une boule collante, elle est trop humide ; si elle ressemble à de la farine, elle est trop sèche." },
    { t: 'Extrusion', d: "Après le bip, les pâtes sortent. Coupez-les avec le coupe-pâtes à la longueur voulue et farinez-les légèrement à la semoule. S’il reste de la pâte, appuyez sur « extrusion seule » puis sur marche/pause pour 3 min de plus." },
    { t: 'Nettoyage', d: "Débranchez et démontez. Laissez sécher le disque 2 à 4 h à l’air libre, puis faites sortir la pâte durcie des trous avec l’outil fourni avant de le rincer. Essuyez le bloc moteur avec un chiffon sec." }
  ],
  depannage: [
    { p: 'Les pâtes ne sortent pas ou se cassent', s: "Le rapport farine/liquide n’est pas bon. Pâte poudreuse : ajoutez 5 à 10 g d’eau. Pâte en boule collante : ajoutez une cuillère à soupe de farine. Pensez aussi au programme : choisissez « aux œufs »." },
    { p: 'Pâtes collantes à la sortie', s: "Il y a un peu trop de liquide : retirez 5 g d’eau la prochaine fois. Farinez à la semoule dès la sortie et étalez les pâtes sans les tasser." },
    { p: 'Pâtes rugueuses et craquelées', s: "La pâte est un peu sèche. Ajoutez 5 g de liquide la prochaine fois. Les très gros œufs frais ont un blanc épais : fouettez davantage." },
    { p: 'Le poids affiché varie sans arrêt', s: "Ne touchez ni la machine ni le cordon pendant la pesée, et posez-la sur un plan de travail stable." },
    { p: 'De l’eau fuit de la machine', s: "Le liquide a été versé avant le démarrage du programme. Versez-le toujours après avoir appuyé sur marche/pause." },
    { p: 'E1 à l’écran', s: "Le disque, le porte-disque, la façade ou le couvercle est mal fixé. Remontez l’ensemble." },
    { p: 'E2, voyants qui clignotent et alarme', s: "La spatule est bloquée, par un corps étranger ou par une pâte trop sèche. Vous avez peut-être aussi choisi le mauvais programme. Débranchez, nettoyez et recommencez." },
    { p: 'E3 pendant l’étalonnage', s: "Retirez le couvercle de la cuve, éteignez la machine, débranchez-la, puis rebranchez-la." },
    { p: 'E4, ou E3/E4 permanent', s: "La machine a un dysfonctionnement. Débranchez puis rebranchez. Si l’erreur persiste, contactez le service Philips." },
    { p: 'La machine s’arrête sans bruit', s: "Elle a surchauffé. Laissez-la reposer 15 min. Ne la faites pas tourner plus de 45 min d’affilée, par exemple si vous enchaînez les fournées." },
    { p: 'Le calcul du liquide n’est pas adapté (sans gluten, biscuits…)', s: "Maintenez marche/pause 5 s : la machine saute la pesée et mélange directement." }
  ],
  conservation: [
    { t: 'Tout de suite', d: "Les pâtes fraîches cuisent en 1 à 6 min selon le disque, dans 1 l d’eau bouillante salée (10 g de sel) par 100 g. Goûtez dès 1 min." },
    { t: 'Au frigo : 2 jours', d: "Farinez à la semoule, formez des nids, puis rangez-les dans une boîte hermétique tapissée de papier absorbant. Les pâtes aux œufs crus restent fragiles : ne dépassez pas 48 h." },
    { t: 'Au congélateur : 2 mois', d: "Faites sécher 15 à 30 min. Étalez en nids sur une plaque farinée, congelez 1 h, puis mettez en sachet. Faites cuire directement sans décongeler, en ajoutant 1 à 2 min de cuisson. C’est la meilleure solution pour écouler un surplus d’œufs !" },
    { t: 'Séchées : 2 à 3 semaines', d: "Suspendez les pâtes longues sur un séchoir, ou étalez les formes courtes en une couche. Laissez sécher 12 à 24 h dans une pièce sèche et aérée, jusqu’à ce qu’elles cassent net. Conservez au sec dans un bocal. Les pâtes riches en œufs se conservent moins longtemps séchées que congelées." },
    { t: 'Avant cuisson', d: "Les formes courtes (penne, paccheri, conchiglie) tiennent mieux si elles sèchent 20 à 30 min à l’air." }
  ],
  poules: [
    { t: 'Pesez vos œufs', d: "Les œufs de la maison n’ont pas de calibre. Pesez-en quelques-uns et entrez leur poids moyen dans les Réglages : le calculateur s’en sert pour estimer le dosage (coquille ≈ 12 % du poids). Et le jour J, pesez simplement vos œufs cassés dans le calculateur (« Mesure exacte ») pour doser l’eau au gramme près." },
    { t: 'Fraîcheur', d: "Plongez l’œuf dans un verre d’eau. À plat au fond, il est extra-frais, parfait pour la carbonara et les préparations crues. Incliné, il convient très bien pour les pâtes. S’il flotte, jetez-le." },
    { t: 'Ne lavez pas les œufs à l’avance', d: "La cuticule protège l’œuf. Brossez à sec les œufs sales et lavez-les juste avant de les casser. Conservez-les à température stable ; au frigo après lavage." },
    { t: 'Pâtes bien jaunes', d: "La couleur de la pâte dépend de l’alimentation des poules : herbe, maïs et luzerne donnent des jaunes orangés. En hiver, les jaunes pâlissent : passez à la pâte aux jaunes." },
    { t: 'Œufs crus ou peu cuits', d: "Pour la carbonara et les jaunes coulants, utilisez des œufs de moins de 7 jours, sans fêlure, issus de poules en bonne santé. Évitez ces préparations pour les femmes enceintes, les jeunes enfants et les personnes fragiles." },
    { t: 'Surplus de printemps', d: "Faites des fournées de pâte riche (600 g de farine = environ 4 à 5 œufs) et congelez les nids. Une fournée par semaine absorbe une bonne partie de la ponte d’un petit poulailler." },
    { t: 'Blancs restants', d: "Ils peuvent remplacer une partie de l’eau de la pâte (environ 30 g par blanc). Ils se congèlent aussi très bien, en sachet ou en bac à glaçons." }
  ]
};
