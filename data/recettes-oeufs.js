window.RECETTES = window.RECETTES || [];
window.RECETTES.push(
  {
    id: 'oeuf-tajarin-beurre-sauge',
    titre: 'Tajarin au beurre et à la sauge',
    categorie: 'oeufs',
    resume: 'La spécialité piémontaise aux jaunes d’œufs : des tagliatelle fines et dorées, juste nappées de beurre noisette à la sauge.',
    disques: ['tagliatelle', 'capellini'],
    pate: 'jaunes',
    farine: 400,
    portions: 4,
    temps: { prep: 10, cuisson: 5 },
    difficulte: 2,
    oeufsGarniture: 0,
    tags: ['rapide', 'vegetarien'],
    ingredients: [
      { q: 100, u: 'g', n: 'beurre doux de bonne qualité' },
      { q: 16, u: '', n: 'feuilles de sauge fraîche' },
      { q: 60, u: 'g', n: 'parmesan (Parmigiano Reggiano) râpé' },
      { q: null, u: '', n: 'sel fin et poivre noir du moulin' },
      { q: null, u: '', n: 'muscade (facultatif)' }
    ],
    etapes: [
      'Préparez la pâte "jaunes" avec le disque tagliatelle (voir onglet Machine) ; coupez les rubans à environ 25 cm et farinez-les légèrement en petits nids.',
      'Portez à ébullition une grande casserole d’eau salée (10 g de sel par litre).',
      'Dans une grande poêle, faites fondre le beurre à feu moyen jusqu’à ce qu’il mousse puis prenne une couleur noisette et une odeur de biscuit.',
      'Ajoutez les feuilles de sauge et laissez-les grésiller 30 secondes : elles deviennent croustillantes. Retirez la poêle du feu.',
      'Plongez les tajarin dans l’eau bouillante et comptez 2 minutes à peine (1 minute 30 avec le disque capellini).',
      'Égouttez-les en gardant une louche d’eau de cuisson, puis versez-les dans la poêle avec 3 à 4 cuillerées de cette eau.',
      'Remuez vivement hors du feu en ajoutant la moitié du parmesan pour obtenir une sauce brillante qui enrobe chaque ruban.',
      'Servez aussitôt avec le reste du parmesan, un tour de poivre et, si vous aimez, une râpée de muscade.'
    ],
    astuces: [
      'Les blancs restants de la pâte se gardent 3 jours au frais (ou 3 mois au congélateur) : utilisez-les à la place de l’eau dans votre prochaine pâte "classique", ou montez-les en meringues (2 fois leur poids en sucre, 1 h 30 à 100 °C).',
      'Avec des jaunes de vos poules bien orange, les tajarin prennent une couleur spectaculaire : ne les noyez pas sous une sauce lourde.',
      'En automne, une poignée de truffe ou de cèpes poêlés transforme ce plat simple en repas de fête.'
    ]
  },
  {
    id: 'oeuf-cacio-e-ova',
    titre: 'Pasta cacio e ova à la napolitaine',
    categorie: 'oeufs',
    resume: 'Le plat du sud de l’Italie aux œufs battus et au fromage, crémeux sans crème, prêt en dix minutes.',
    disques: ['spaghetti', 'tagliatelle'],
    pate: 'riche',
    farine: 400,
    portions: 4,
    temps: { prep: 5, cuisson: 8 },
    difficulte: 1,
    oeufsGarniture: 4,
    tags: ['rapide', 'vegetarien'],
    ingredients: [
      { q: 4, u: '', n: 'œufs entiers très frais' },
      { q: 50, u: 'g', n: 'pecorino romano râpé' },
      { q: 40, u: 'g', n: 'parmesan râpé' },
      { q: 2, u: 'c. à s.', n: 'huile d’olive (ou 25 g de saindoux, à la mode napolitaine)' },
      { q: 1, u: 'gousse(s)', n: 'ail en chemise, écrasée' },
      { q: null, u: '', n: 'persil plat ciselé' },
      { q: null, u: '', n: 'poivre noir du moulin' }
    ],
    etapes: [
      'Préparez la pâte "riche" avec le disque spaghetti (voir onglet Machine) et portez à ébullition une grande casserole d’eau salée.',
      'Dans un saladier, battez les œufs avec les deux fromages, beaucoup de poivre et une pincée de persil.',
      'Dans une grande poêle, faites dorer doucement la gousse d’ail dans l’huile, puis retirez-la.',
      'Faites cuire les spaghetti 2 à 3 minutes, égouttez-les en réservant une tasse d’eau de cuisson et versez-les dans la poêle.',
      'Coupez le feu, attendez 30 secondes, puis versez les œufs battus en remuant sans arrêt.',
      'Ajoutez l’eau de cuisson cuillère par cuillère : les œufs doivent épaissir en crème souple, pas en œufs brouillés. Si la sauce reste trop liquide, remettez 10 secondes sur feu très doux en remuant.',
      'Servez immédiatement avec un peu de fromage et de persil.'
    ],
    astuces: [
      'Les œufs restent peu cuits : utilisez des œufs de moins de 7 jours conservés au frais, et évitez ce plat pour les femmes enceintes et les très jeunes enfants (faites alors cuire la sauce jusqu’à ce qu’elle nappe franchement).',
      'Version printanière : ajoutez 200 g de petits pois cuits ou des courgettes poêlées avant les œufs.'
    ]
  },
  {
    id: 'oeuf-frittata-di-pasta',
    titre: 'Frittata di pasta',
    categorie: 'oeufs',
    resume: 'La galette napolitaine de pâtes et d’œufs, dorée dehors, fondante dedans : parfaite pour les restes et le pique-nique.',
    disques: ['spaghetti', 'tagliatelle', 'spaghettoni'],
    pate: 'classique',
    farine: 300,
    portions: 4,
    temps: { prep: 10, cuisson: 20 },
    difficulte: 2,
    oeufsGarniture: 6,
    tags: ['enfants', 'prepa-avance'],
    ingredients: [
      { q: 6, u: '', n: 'œufs' },
      { q: 80, u: 'g', n: 'parmesan râpé' },
      { q: 120, u: 'g', n: 'jambon blanc ou salami en dés' },
      { q: 125, u: 'g', n: 'mozzarella (ou scamorza) en petits dés' },
      { q: 3, u: 'c. à s.', n: 'huile d’olive' },
      { q: null, u: '', n: 'sel, poivre, persil' }
    ],
    etapes: [
      'Préparez la pâte "classique" avec le disque spaghetti (voir onglet Machine), ou utilisez environ 450 g de pâtes fraîches déjà cuites de la veille.',
      'Si les pâtes sont crues, faites-les cuire 2 minutes seulement dans l’eau salée, égouttez-les et laissez-les tiédir avec un filet d’huile.',
      'Dans un grand saladier, battez les œufs avec le parmesan, le poivre et une petite pincée de sel (le fromage et le jambon sont déjà salés).',
      'Ajoutez les pâtes, le jambon, la mozzarella et le persil ; mélangez bien pour que tout soit enrobé.',
      'Chauffez l’huile dans une poêle antiadhésive de 26 cm, versez le mélange, tassez et faites cuire 8 à 10 minutes à feu moyen-doux, à couvert, jusqu’à ce que le dessous soit bien doré.',
      'Faites glisser la frittata sur une assiette, retournez-la dans la poêle et poursuivez 6 à 8 minutes : le centre doit être ferme au toucher.',
      'Laissez reposer 5 minutes, puis coupez en parts. Servez chaude, tiède ou froide.'
    ],
    astuces: [
      'Elle se garde 2 jours au réfrigérateur et se transporte très bien en boîte : idéale pour les goûters et les pique-niques.',
      'Pour une version végétarienne, remplacez le jambon par des légumes grillés ou des épinards bien essorés.'
    ]
  },
  {
    id: 'oeuf-stracciatella-capellini',
    titre: 'Capellini en bouillon façon stracciatella',
    categorie: 'oeufs',
    resume: 'Un bouillon chaud où les œufs battus au parmesan forment de délicats filaments, avec des cheveux d’ange maison.',
    disques: ['capellini', 'spaghetti'],
    pate: 'classique',
    farine: 250,
    portions: 4,
    temps: { prep: 5, cuisson: 10 },
    difficulte: 1,
    oeufsGarniture: 3,
    tags: ['rapide'],
    ingredients: [
      { q: 1.5, u: 'l', n: 'bouillon de volaille maison (ou de légumes)' },
      { q: 3, u: '', n: 'œufs' },
      { q: 50, u: 'g', n: 'parmesan râpé' },
      { q: 1, u: 'c. à s.', n: 'semoule fine ou chapelure (facultatif, pour des filaments plus épais)' },
      { q: null, u: '', n: 'muscade, zeste de citron, persil ou ciboulette' },
      { q: null, u: '', n: 'sel et poivre' }
    ],
    etapes: [
      'Préparez la pâte "classique" avec le disque capellini (voir onglet Machine) ; coupez les fils en tronçons de 8 à 10 cm pour qu’ils se mangent à la cuillère.',
      'Dans un bol, battez les œufs avec le parmesan, la semoule, une pincée de muscade et un peu de zeste de citron.',
      'Portez le bouillon à ébullition et rectifiez l’assaisonnement.',
      'Plongez les capellini dans le bouillon et faites-les cuire 1 à 2 minutes.',
      'Baissez à petits frémissements, puis versez les œufs en filet en tournant doucement le bouillon avec une fourchette : ils coagulent en « petits chiffons ».',
      'Laissez frémir encore 1 minute pour que les œufs soient bien cuits, parsemez d’herbes et servez aussitôt.'
    ],
    astuces: [
      'Ne remuez pas trop fort après avoir versé les œufs, sinon les filaments deviennent une simple brouillade trouble.',
      'Les capellini crus se congèlent très bien en petits nids : vous aurez toujours de quoi faire cette soupe réconfortante en 10 minutes.'
    ]
  },
  {
    id: 'oeuf-tagliatelle-jaune-confit',
    titre: 'Tagliatelle au beurre et jaune d’œuf confit',
    categorie: 'oeufs',
    resume: 'Des jaunes mi-confits au sel et au sucre, posés entiers sur des tagliatelle au beurre : un coulant ambré et intense (à préparer la veille).',
    disques: ['tagliatelle', 'fettuccine'],
    pate: 'riche',
    farine: 400,
    portions: 4,
    temps: { prep: 20, cuisson: 5 },
    difficulte: 2,
    oeufsGarniture: 4,
    tags: ['prepa-avance', 'vegetarien'],
    ingredients: [
      { q: 4, u: '', n: 'jaunes d’œufs très frais (moins de 7 jours)' },
      { q: 200, u: 'g', n: 'gros sel (ou sel fin)' },
      { q: 200, u: 'g', n: 'sucre en poudre' },
      { q: 80, u: 'g', n: 'beurre doux' },
      { q: 50, u: 'g', n: 'parmesan râpé' },
      { q: null, u: '', n: 'ciboulette ciselée et poivre noir' }
    ],
    etapes: [
      'La veille, mélangez le sel et le sucre. Étalez-en la moitié dans un plat, creusez 4 petits nids avec le dos d’une cuillère et déposez délicatement un jaune dans chacun.',
      'Recouvrez les jaunes avec le reste du mélange, filmez et placez au réfrigérateur 12 à 18 heures : les jaunes deviennent fermes dehors et fondants dedans.',
      'Le jour même, préparez la pâte "riche" avec le disque tagliatelle (voir onglet Machine) et portez à ébullition une grande casserole d’eau salée.',
      'Sortez les jaunes avec précaution, rincez-les très délicatement sous un filet d’eau froide et épongez-les sur du papier absorbant.',
      'Faites cuire les tagliatelle 2 à 3 minutes. Pendant ce temps, faites fondre le beurre dans une grande poêle avec 2 louches d’eau de cuisson.',
      'Égouttez les pâtes, versez-les dans la poêle, ajoutez le parmesan et remuez hors du feu jusqu’à obtenir une sauce lisse.',
      'Dressez en nids, posez un jaune confit au centre de chaque assiette, parsemez de ciboulette et de poivre. Crevez le jaune à table et mélangez.'
    ],
    astuces: [
      'Le jaune confit est salé : ne salez pas la sauce et goûtez avant d’ajouter du parmesan.',
      'Les 4 blancs restants : une omelette blanche aux herbes pour le déjeuner, des financiers, ou ajoutez-les au liquide de votre prochaine pâte "classique".',
      'Pour des jaunes à râper (comme une poutargue), laissez-les 5 jours dans le mélange, puis séchez-les 2 h au four à 70 °C.'
    ]
  },
  {
    id: 'oeuf-pappardelle-mollet-poireaux',
    titre: 'Pappardelle aux poireaux fondants et œuf mollet',
    categorie: 'oeufs',
    resume: 'Larges rubans aux œufs, fondue de poireaux à la crème et un œuf mollet dont le jaune coulant fait la sauce ; asperges au printemps.',
    disques: ['pappardelle', 'tagliatelle'],
    pate: 'riche',
    farine: 400,
    portions: 4,
    temps: { prep: 15, cuisson: 20 },
    difficulte: 2,
    oeufsGarniture: 4,
    tags: ['vegetarien'],
    ingredients: [
      { q: 4, u: '', n: 'œufs (sortis du frigo 30 min avant)' },
      { q: 3, u: '', n: 'poireaux moyens (ou 1 botte d’asperges vertes au printemps)' },
      { q: 30, u: 'g', n: 'beurre' },
      { q: 15, u: 'cl', n: 'crème fraîche' },
      { q: 50, u: 'g', n: 'parmesan ou comté râpé' },
      { q: 1, u: '', n: 'citron non traité (zeste)' },
      { q: null, u: '', n: 'sel, poivre, fleur de sel' }
    ],
    etapes: [
      'Préparez la pâte "riche" avec le disque pappardelle (voir onglet Machine) ; farinez légèrement les rubans pour qu’ils ne collent pas.',
      'Émincez finement les poireaux (blanc et vert tendre), lavez-les. Faites-les fondre 15 minutes à feu doux dans le beurre avec une pincée de sel et 3 cuillerées d’eau, à couvert.',
      'Ajoutez la crème et le zeste de citron, laissez réduire 2 minutes et poivrez.',
      'Plongez les œufs dans de l’eau bouillante pendant 6 minutes exactement, puis dans de l’eau glacée. Écalez-les délicatement.',
      'Faites cuire les pappardelle 3 à 4 minutes dans l’eau salée, égouttez-les en gardant une louche d’eau de cuisson.',
      'Mélangez les pâtes à la fondue de poireaux avec le fromage et un peu d’eau de cuisson pour bien les enrober.',
      'Dressez, posez un œuf mollet sur chaque assiette, ouvrez-le en deux, et terminez par une pincée de fleur de sel et de poivre.'
    ],
    astuces: [
      'Pour écaler facilement, utilisez des œufs pondus depuis au moins 4 à 5 jours : les œufs du jour sont si frais que la coquille adhère au blanc.',
      'Version asperges : coupez-les en tronçons, faites-les sauter 4 minutes au beurre et remplacez la crème par le jus de cuisson et un peu d’eau des pâtes.',
      'L’œuf mollet peut être remplacé par un œuf parfait (45 min à 64 °C au bain-marie ou au four vapeur) si vous avez l’équipement.'
    ]
  },
  {
    id: 'oeuf-gratin-flan',
    titre: 'Gratin de penne aux œufs façon flan',
    categorie: 'oeufs',
    resume: 'Des penne prises dans un appareil œufs-lait-fromage qui gonfle et dore au four : entre le gratin et le flan, adoré des enfants.',
    disques: ['penne', 'conchiglie'],
    pate: 'semoule',
    farine: 400,
    portions: 4,
    temps: { prep: 15, cuisson: 35 },
    difficulte: 1,
    oeufsGarniture: 4,
    tags: ['four', 'enfants', 'vegetarien', 'prepa-avance'],
    ingredients: [
      { q: 4, u: '', n: 'œufs' },
      { q: 50, u: 'cl', n: 'lait entier' },
      { q: 20, u: 'cl', n: 'crème fraîche' },
      { q: 150, u: 'g', n: 'comté râpé' },
      { q: 30, u: 'g', n: 'parmesan râpé' },
      { q: 15, u: 'g', n: 'beurre pour le plat' },
      { q: null, u: '', n: 'sel, poivre, muscade' }
    ],
    etapes: [
      'Préparez la pâte "semoule" avec le disque penne (voir onglet Machine) ; coupez les penne à 4 cm environ.',
      'Préchauffez le four à 180 °C et beurrez un plat à gratin d’environ 25 × 20 cm.',
      'Faites cuire les penne 2 minutes seulement dans l’eau salée (elles finiront de cuire au four), égouttez-les et étalez-les dans le plat.',
      'Battez les œufs avec le lait, la crème, 100 g de comté, une pincée de sel, du poivre et de la muscade.',
      'Versez cet appareil sur les pâtes : il doit les recouvrir presque entièrement. Parsemez du reste de comté et du parmesan.',
      'Enfournez 30 à 35 minutes, jusqu’à ce que le flan soit pris (une lame plantée au centre ressort propre) et le dessus bien doré.',
      'Laissez reposer 5 minutes avant de servir avec une salade verte.'
    ],
    astuces: [
      'Ajoutez 150 g de dés de jambon, des brocolis précuits ou des restes de poulet pour en faire un plat complet.',
      'Le gratin se prépare le matin (pâtes + appareil dans le plat, au frais) et s’enfourne le soir : comptez alors 5 minutes de cuisson en plus.'
    ]
  },
  {
    id: 'oeuf-spaghetti-poche-chapelure',
    titre: 'Spaghetti à l’œuf poché et chapelure à l’ail',
    categorie: 'oeufs',
    resume: 'Spaghetti à l’huile, au citron et au persil, couronnés d’un œuf poché et d’une chapelure croustillante à l’ail.',
    disques: ['spaghetti', 'spaghettoni'],
    pate: 'mixte',
    farine: 400,
    portions: 4,
    temps: { prep: 10, cuisson: 15 },
    difficulte: 2,
    oeufsGarniture: 4,
    tags: ['rapide', 'vegetarien'],
    ingredients: [
      { q: 4, u: '', n: 'œufs extra-frais' },
      { q: 60, u: 'g', n: 'chapelure (pain rassis mixé)' },
      { q: 3, u: 'gousse(s)', n: 'ail finement haché' },
      { q: 6, u: 'c. à s.', n: 'huile d’olive' },
      { q: 1, u: '', n: 'citron non traité (zeste et un peu de jus)' },
      { q: 1, u: '', n: 'petit bouquet de persil plat' },
      { q: 1, u: 'pincée', n: 'piment d’Espelette ou flocons de piment' },
      { q: 2, u: 'c. à s.', n: 'vinaigre blanc pour le pochage' },
      { q: null, u: '', n: 'sel, poivre, parmesan (facultatif)' }
    ],
    etapes: [
      'Préparez la pâte "mixte" avec le disque spaghetti (voir onglet Machine).',
      'Dans une poêle, faites dorer la chapelure dans 2 cuillerées d’huile avec un tiers de l’ail et le piment, en remuant, 3 à 4 minutes. Salez et réservez dans un bol.',
      'Portez une casserole d’eau à frémissement avec le vinaigre (sans sel). Cassez chaque œuf dans une tasse, créez un léger tourbillon et glissez-y les œufs un par un ; pochez 3 minutes, puis réservez-les dans de l’eau tiède.',
      'Faites cuire les spaghetti 2 à 3 minutes dans une grande casserole d’eau salée.',
      'Pendant ce temps, faites revenir doucement le reste de l’ail dans 4 cuillerées d’huile, sans le colorer.',
      'Ajoutez les spaghetti égouttés, une louche d’eau de cuisson, le zeste de citron, un filet de jus et le persil haché ; mélangez vivement pour émulsionner.',
      'Dressez, posez un œuf poché sur chaque assiette, parsemez généreusement de chapelure et servez aussitôt.'
    ],
    astuces: [
      'Les œufs de vos poules, pondus il y a 1 à 3 jours, sont parfaits pour le pochage : leur blanc épais se tient sans s’effilocher.',
      'Pochez les œufs à l’avance et réchauffez-les 30 secondes dans l’eau chaude au moment de servir.'
    ]
  },
  {
    id: 'oeuf-creme-lardons-petits-pois',
    titre: 'Conchiglie à la crème d’œuf, lardons et petits pois',
    categorie: 'oeufs',
    resume: 'Des coquilles qui retiennent petits pois, lardons et une crème aux œufs onctueuse, cuite en douceur : un repas complet en 20 minutes.',
    disques: ['conchiglie', 'tagliatelle'],
    pate: 'classique',
    farine: 400,
    portions: 4,
    temps: { prep: 10, cuisson: 15 },
    difficulte: 1,
    oeufsGarniture: 3,
    tags: ['rapide', 'enfants'],
    ingredients: [
      { q: 2, u: '', n: 'jaunes d’œufs + 1 œuf entier' },
      { q: 20, u: 'cl', n: 'crème fraîche liquide' },
      { q: 200, u: 'g', n: 'lardons fumés' },
      { q: 250, u: 'g', n: 'petits pois (frais ou surgelés)' },
      { q: 1, u: '', n: 'échalote ciselée' },
      { q: 50, u: 'g', n: 'parmesan râpé' },
      { q: null, u: '', n: 'poivre, quelques feuilles de menthe ou de ciboulette' }
    ],
    etapes: [
      'Préparez la pâte "classique" avec le disque conchiglie (voir onglet Machine).',
      'Faites dorer les lardons à sec dans une grande poêle, ajoutez l’échalote et laissez fondre 2 minutes.',
      'Faites cuire les petits pois 4 minutes dans l’eau salée destinée aux pâtes, retirez-les avec une écumoire et ajoutez-les aux lardons.',
      'Dans un bol, fouettez les jaunes, l’œuf entier, la crème, le parmesan et du poivre.',
      'Faites cuire les conchiglie 4 à 5 minutes dans la même eau, égouttez-les en gardant une louche d’eau et versez-les dans la poêle.',
      'Baissez le feu au minimum, versez la crème d’œuf et remuez sans cesse 1 à 2 minutes : la sauce doit épaissir et napper la cuillère, sans grumeler. Détendez avec un peu d’eau de cuisson si besoin.',
      'Servez aussitôt avec la menthe ou la ciboulette ciselée.'
    ],
    astuces: [
      'Ici la sauce est cuite jusqu’à épaissir (environ 70 °C) : elle convient aux enfants, contrairement à une carbonara peu cuite.',
      'Les 2 blancs restants : ajoutez-les à l’omelette du lendemain, ou utilisez-les dans le liquide de votre prochaine pâte.'
    ]
  }
);
