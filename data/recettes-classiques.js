window.RECETTES = window.RECETTES || [];
window.RECETTES.push(
  {
    id: "carbonara",
    titre: "Spaghettoni alla carbonara",
    categorie: "classiques",
    resume: "La vraie carbonara romaine, sans crème : jaunes d'œufs du poulailler, guanciale croustillant et pecorino.",
    disques: ["spaghettoni", "spaghetti"],
    pate: "classique",
    farine: 400,
    portions: 4,
    temps: { prep: 15, cuisson: 12 },
    difficulte: 2,
    oeufsGarniture: 5,
    tags: ["rapide"],
    ingredients: [
      { q: 150, u: "g", n: "guanciale (ou pancetta en tranche épaisse)" },
      { q: 4, u: "", n: "jaunes d'œufs très frais" },
      { q: 1, u: "", n: "œuf entier très frais" },
      { q: 80, u: "g", n: "pecorino romano finement râpé" },
      { q: 20, u: "g", n: "parmigiano reggiano râpé (facultatif)" },
      { q: null, u: "", n: "poivre noir du moulin" }
    ],
    etapes: [
      "Préparez la pâte \"classique\" avec le disque spaghettoni (voir onglet Machine) ; farinez légèrement les spaghettoni et étalez-les en nids sur un plateau.",
      "Portez à ébullition une grande casserole d'eau salée (10 g de sel par litre, un peu moins car le pecorino et le guanciale sont salés).",
      "Retirez la couenne du guanciale et coupez-le en bâtonnets de 1 cm. Faites-le revenir à feu moyen, sans matière grasse, 8 à 10 minutes jusqu'à ce qu'il soit doré et croustillant. Coupez le feu.",
      "Dans un saladier, fouettez les 4 jaunes, l'œuf entier, le pecorino, le parmesan et beaucoup de poivre fraîchement moulu jusqu'à obtenir une crème épaisse.",
      "Plongez les spaghettoni dans l'eau bouillante et faites-les cuire 3 à 4 minutes. Prélevez une louche d'eau de cuisson.",
      "Égouttez les pâtes et versez-les dans la poêle du guanciale hors du feu. Mélangez 30 secondes pour les enrober de gras.",
      "Laissez tiédir une minute, puis versez la crème d'œufs en remuant vivement et en ajoutant de l'eau de cuisson, cuillère par cuillère, jusqu'à obtenir une sauce nappante et brillante.",
      "Servez aussitôt avec un tour de poivre et un peu de pecorino."
    ],
    astuces: [
      "La sauce ne doit jamais retourner sur le feu : au-delà de 65-70 °C, les œufs coagulent et la carbonara devient granuleuse.",
      "Les œufs étant à peine cuits, utilisez des œufs pondus depuis moins de 7 jours et conservés au réfrigérateur.",
      "Si la sauce est trop liquide, mélangez encore 30 secondes : la chaleur résiduelle des pâtes la fera épaissir."
    ]
  },
  {
    id: "cacio-e-pepe",
    titre: "Spaghettoni cacio e pepe",
    categorie: "classiques",
    resume: "Trois ingrédients, une crème de pecorino au poivre torréfié : l'essentiel de la cuisine romaine.",
    disques: ["spaghettoni", "spaghetti"],
    pate: "semoule",
    farine: 400,
    portions: 4,
    temps: { prep: 10, cuisson: 8 },
    difficulte: 2,
    oeufsGarniture: 0,
    tags: ["rapide", "vegetarien"],
    ingredients: [
      { q: 160, u: "g", n: "pecorino romano très finement râpé" },
      { q: 2, u: "c. à c.", n: "poivre noir en grains" }
    ],
    etapes: [
      "Préparez la pâte \"semoule\" avec le disque spaghettoni (voir onglet Machine) ; ne farinez pas trop, l'amidon de surface aidera la sauce.",
      "Portez à ébullition une casserole d'eau légèrement salée (6 g de sel par litre) avec une quantité d'eau plus faible que d'habitude (3 litres) : l'eau sera plus riche en amidon.",
      "Concassez grossièrement le poivre au mortier, puis torréfiez-le à sec 1 minute dans une grande poêle jusqu'à ce qu'il embaume.",
      "Dans un bol, mélangez le pecorino avec 3 à 4 cuillères à soupe d'eau tiède pour former une pâte épaisse et lisse.",
      "Faites cuire les spaghettoni 3 minutes (une minute de moins que leur cuisson complète). Ajoutez une louche d'eau de cuisson dans la poêle du poivre.",
      "Transférez les pâtes dans la poêle avec une pince et finissez la cuisson 1 minute en remuant, puis retirez du feu.",
      "Laissez reposer 30 secondes, ajoutez la pâte de pecorino et mélangez énergiquement en ajoutant un peu d'eau de cuisson jusqu'à obtenir une sauce crémeuse qui enrobe chaque spaghetto.",
      "Servez immédiatement dans des assiettes chaudes."
    ],
    astuces: [
      "Le pecorino doit être râpé avec une râpe très fine (type Microplane) : trop gros, il fait des grumeaux.",
      "Le secret, c'est la température : hors du feu, jamais au-dessus de 70 °C, sinon le fromage file et se sépare.",
      "La pâte semoule libère beaucoup d'amidon, idéal pour émulsionner sans crème ni beurre."
    ]
  },
  {
    id: "aglio-olio-peperoncino",
    titre: "Spaghetti aglio, olio e peperoncino",
    categorie: "classiques",
    resume: "Le plat de minuit des Italiens : ail doré, huile d'olive, piment et persil.",
    disques: ["spaghetti", "spaghettoni"],
    pate: "mixte",
    farine: 400,
    portions: 4,
    temps: { prep: 10, cuisson: 8 },
    difficulte: 1,
    oeufsGarniture: 0,
    tags: ["rapide", "vegetarien"],
    ingredients: [
      { q: 100, u: "ml", n: "huile d'olive extra vierge" },
      { q: 4, u: "gousse(s)", n: "ail coupées en fines lamelles" },
      { q: 1, u: "", n: "piment rouge frais (ou 1/2 c. à c. de piment séché)" },
      { q: 1, u: "", n: "petit bouquet de persil plat ciselé" },
      { q: null, u: "", n: "sel" }
    ],
    etapes: [
      "Préparez la pâte \"mixte\" avec le disque spaghetti (voir onglet Machine).",
      "Portez à ébullition une grande casserole d'eau salée (10 g de sel par litre).",
      "Versez l'huile dans une grande poêle froide avec l'ail et le piment émincé. Chauffez à feu doux 3 à 4 minutes, jusqu'à ce que l'ail soit à peine blond.",
      "Plongez les spaghetti dans l'eau bouillante et faites-les cuire 2 à 3 minutes.",
      "Ajoutez une petite louche d'eau de cuisson dans la poêle pour stopper la cuisson de l'ail.",
      "Transférez les spaghetti égouttés dans la poêle, ajoutez le persil et faites sauter 1 minute à feu vif en remuant, jusqu'à ce que l'huile et l'eau forment une sauce légèrement liée.",
      "Goûtez, rectifiez le sel et servez aussitôt."
    ],
    astuces: [
      "L'ail ne doit jamais brunir : il deviendrait amer. Partez d'une huile froide pour garder le contrôle.",
      "Traditionnellement, on ne met pas de fromage ; une chapelure grillée à l'huile (« parmigiano dei poveri ») apporte du croquant."
    ]
  },
  {
    id: "amatriciana",
    titre: "Spaghetti all'amatriciana",
    categorie: "classiques",
    resume: "Guanciale, tomate et pecorino : la sauce emblématique d'Amatrice, ronde et légèrement pimentée.",
    disques: ["spaghetti", "spaghettoni"],
    pate: "mixte",
    farine: 400,
    portions: 4,
    temps: { prep: 10, cuisson: 25 },
    difficulte: 1,
    oeufsGarniture: 0,
    tags: [],
    ingredients: [
      { q: 150, u: "g", n: "guanciale (ou pancetta)" },
      { q: 400, u: "g", n: "tomates pelées entières (ou pulpe de tomate de qualité)" },
      { q: 1, u: "c. à s.", n: "huile d'olive" },
      { q: 1, u: "", n: "petit piment séché émietté" },
      { q: 60, u: "ml", n: "vin blanc sec" },
      { q: 70, u: "g", n: "pecorino romano râpé" },
      { q: null, u: "", n: "sel, poivre" }
    ],
    etapes: [
      "Préparez la pâte \"mixte\" avec le disque spaghetti (voir onglet Machine).",
      "Coupez le guanciale en lardons épais. Faites-le revenir dans l'huile à feu moyen 6 à 8 minutes jusqu'à ce qu'il soit doré et ait rendu son gras.",
      "Ajoutez le piment, puis déglacez au vin blanc et laissez évaporer 1 minute. Retirez la moitié du guanciale et réservez-la.",
      "Ajoutez les tomates écrasées à la main, salez légèrement et laissez mijoter 15 minutes à feu doux, jusqu'à ce que la sauce épaississe.",
      "Pendant ce temps, portez à ébullition une grande casserole d'eau salée (10 g de sel par litre). Faites cuire les spaghetti 2 à 3 minutes.",
      "Égouttez les pâtes en gardant une louche d'eau, versez-les dans la sauce avec le guanciale réservé et faites sauter 1 minute.",
      "Hors du feu, ajoutez les deux tiers du pecorino et un peu d'eau de cuisson si nécessaire, mélangez et servez avec le reste du fromage."
    ],
    astuces: [
      "Réserver une partie du guanciale permet de garder des morceaux croustillants dans l'assiette.",
      "À Amatrice, on n'utilise ni ail ni oignon : le goût repose entièrement sur le guanciale et la tomate."
    ]
  },
  {
    id: "tagliatelle-ragu-bolognese",
    titre: "Tagliatelle al ragù alla bolognese",
    categorie: "classiques",
    resume: "Le vrai ragù de Bologne mijoté trois heures, sur des tagliatelle dorées aux œufs de la maison.",
    disques: ["tagliatelle", "fettuccine", "pappardelle"],
    pate: "riche",
    farine: 400,
    portions: 4,
    temps: { prep: 30, cuisson: 180 },
    difficulte: 2,
    oeufsGarniture: 0,
    tags: ["mijote", "prepa-avance"],
    ingredients: [
      { q: 300, u: "g", n: "bœuf haché (paleron ou macreuse)" },
      { q: 150, u: "g", n: "chair à saucisse ou porc haché" },
      { q: 80, u: "g", n: "pancetta finement hachée" },
      { q: 1, u: "", n: "carotte" },
      { q: 1, u: "", n: "branche de céleri" },
      { q: 1, u: "", n: "oignon jaune" },
      { q: 30, u: "g", n: "beurre" },
      { q: 2, u: "c. à s.", n: "huile d'olive" },
      { q: 150, u: "ml", n: "vin blanc sec" },
      { q: 300, u: "g", n: "passata (coulis de tomate)" },
      { q: 2, u: "c. à s.", n: "concentré de tomate" },
      { q: 150, u: "ml", n: "lait entier" },
      { q: 250, u: "ml", n: "bouillon de bœuf ou de volaille" },
      { q: 60, u: "g", n: "parmigiano reggiano râpé pour servir" },
      { q: null, u: "", n: "sel, poivre, noix de muscade" }
    ],
    etapes: [
      "Commencez par le ragù, qui peut être préparé la veille. Hachez très finement la carotte, le céleri et l'oignon.",
      "Dans une cocotte à fond épais, faites fondre la pancetta dans le beurre et l'huile, puis ajoutez les légumes et faites-les suer 10 minutes à feu doux.",
      "Ajoutez les viandes, montez le feu et faites-les dorer en les émiettant pendant 10 minutes, jusqu'à évaporation complète de l'eau rendue.",
      "Déglacez au vin blanc et laissez réduire. Ajoutez la passata, le concentré dilué dans un peu de bouillon, salez, poivrez.",
      "Couvrez aux trois quarts et laissez mijoter à tout petit frémissement 2 h 30 à 3 heures, en ajoutant du bouillon si besoin. Versez le lait 30 minutes avant la fin et râpez un peu de muscade.",
      "Préparez la pâte \"riche\" avec le disque tagliatelle (voir onglet Machine) ; enroulez les tagliatelle en nids farinés.",
      "Portez à ébullition une grande casserole d'eau salée (10 g de sel par litre) et faites cuire les tagliatelle 2 à 3 minutes.",
      "Égouttez-les en gardant un peu d'eau, versez-les dans une sauteuse avec le ragù chaud et mélangez 1 minute à feu doux avec une noix de beurre.",
      "Servez avec le parmigiano râpé."
    ],
    astuces: [
      "Le ragù est meilleur réchauffé le lendemain ; il se congèle très bien en portions.",
      "La pâte 100 % œufs entiers donne des tagliatelle rugueuses et jaunes qui accrochent parfaitement la sauce.",
      "À Bologne, on ne sert jamais le ragù avec des spaghetti : choisissez tagliatelle, fettuccine ou pappardelle."
    ]
  },
  {
    id: "lasagne-bolognese",
    titre: "Lasagne alla bolognese",
    categorie: "classiques",
    resume: "Feuilles fraîches aux œufs, ragù, béchamel et parmesan : le gratin du dimanche à l'émilienne.",
    disques: ["lasagne"],
    pate: "riche",
    farine: 400,
    portions: 6,
    temps: { prep: 45, cuisson: 220 },
    difficulte: 3,
    oeufsGarniture: 0,
    tags: ["four", "mijote", "prepa-avance"],
    ingredients: [
      { q: 400, u: "g", n: "bœuf haché" },
      { q: 200, u: "g", n: "porc haché" },
      { q: 100, u: "g", n: "pancetta hachée" },
      { q: 1, u: "", n: "carotte, 1 branche de céleri et 1 oignon finement hachés" },
      { q: 2, u: "c. à s.", n: "huile d'olive" },
      { q: 150, u: "ml", n: "vin blanc sec" },
      { q: 500, u: "g", n: "passata (coulis de tomate)" },
      { q: 2, u: "c. à s.", n: "concentré de tomate" },
      { q: 300, u: "ml", n: "bouillon (pour le ragù)" },
      { q: 80, u: "g", n: "beurre (béchamel) + un peu pour le plat" },
      { q: 80, u: "g", n: "farine (béchamel)" },
      { q: 1, u: "l", n: "lait entier (béchamel)" },
      { q: 120, u: "g", n: "parmigiano reggiano râpé" },
      { q: null, u: "", n: "sel, poivre, noix de muscade" }
    ],
    etapes: [
      "Préparez le ragù : faites revenir la pancetta et les légumes dans l'huile 10 minutes, ajoutez les viandes et faites-les dorer, déglacez au vin blanc, puis ajoutez passata, concentré et bouillon. Laissez mijoter 2 h 30 à couvert partiel ; la sauce doit rester assez liquide.",
      "Préparez la béchamel : faites fondre le beurre, ajoutez la farine et cuisez 2 minutes en remuant, puis versez le lait chaud en fouettant. Laissez épaissir 8 minutes à feu doux, salez, poivrez et râpez de la muscade.",
      "Préparez la pâte \"riche\" avec le disque lasagne (voir onglet Machine). Coupez la bande au fur et à mesure en feuilles de la longueur de votre plat (environ 25 à 30 cm).",
      "Préchauffez le four à 180 °C (chaleur tournante) et beurrez un plat d'environ 30 x 20 cm.",
      "Étalez une fine couche de béchamel au fond du plat, puis alternez : feuilles de pâte crues, ragù, béchamel, parmesan. Faites 5 à 6 couches.",
      "Terminez par une couche de béchamel généreuse, le reste du parmesan et quelques noisettes de beurre.",
      "Enfournez 35 à 40 minutes, jusqu'à ce que le dessus soit bien doré et que les bords bouillonnent.",
      "Laissez reposer 15 minutes avant de découper : les parts se tiendront beaucoup mieux."
    ],
    astuces: [
      "Les feuilles fraîches n'ont pas besoin de précuisson si le ragù et la béchamel sont bien coulants ; si votre sauce est épaisse, blanchissez les feuilles 1 minute et étalez-les sur un torchon.",
      "Pour une pâte qui se tient encore mieux, utilisez la pâte \"mixte\" (moitié semoule).",
      "Les lasagnes montées la veille et gardées au frais sont encore meilleures : comptez alors 10 minutes de four en plus."
    ]
  },
  {
    id: "pesto-genovese",
    titre: "Fettuccine al pesto alla genovese, pommes de terre et haricots verts",
    categorie: "classiques",
    resume: "La version ligure complète : pesto au mortier, pommes de terre fondantes et haricots verts cuits avec les pâtes.",
    disques: ["fettuccine", "spaghetti", "tagliatelle"],
    pate: "classique",
    farine: 400,
    portions: 4,
    temps: { prep: 20, cuisson: 15 },
    difficulte: 1,
    oeufsGarniture: 0,
    tags: ["vegetarien"],
    ingredients: [
      { q: 50, u: "g", n: "feuilles de basilic (petites feuilles de préférence)" },
      { q: 30, u: "g", n: "pignons de pin" },
      { q: 1, u: "gousse(s)", n: "ail" },
      { q: 50, u: "g", n: "parmigiano reggiano râpé" },
      { q: 25, u: "g", n: "pecorino (sardo de préférence) râpé" },
      { q: 100, u: "ml", n: "huile d'olive douce (ligure idéalement)" },
      { q: 2, u: "", n: "pommes de terre moyennes à chair ferme" },
      { q: 150, u: "g", n: "haricots verts fins" },
      { q: null, u: "", n: "gros sel" }
    ],
    etapes: [
      "Préparez la pâte \"classique\" avec le disque fettuccine (voir onglet Machine).",
      "Préparez le pesto : pilez l'ail avec quelques grains de gros sel au mortier, ajoutez les pignons, puis le basilic par petites poignées en écrasant d'un mouvement circulaire. Incorporez les fromages, puis l'huile en filet. (Au mixeur : utilisez la touche impulsion et un bol bien froid.)",
      "Épluchez les pommes de terre et coupez-les en dés de 1,5 cm. Équeutez les haricots et coupez-les en deux.",
      "Portez à ébullition une grande casserole d'eau salée (10 g de sel par litre). Plongez les pommes de terre et cuisez 8 minutes, puis ajoutez les haricots et cuisez encore 4 minutes.",
      "Ajoutez les fettuccine dans la même eau et faites cuire 3 minutes.",
      "Prélevez une louche d'eau de cuisson. Dans un grand saladier, détendez le pesto avec 3 à 4 cuillères à soupe de cette eau.",
      "Égouttez pâtes et légumes, versez-les dans le saladier et mélangez délicatement : les dés de pommes de terre doivent légèrement s'écraser et lier la sauce. Servez aussitôt."
    ],
    astuces: [
      "Ne chauffez jamais le pesto : il noircirait et perdrait son parfum. On le mélange hors du feu.",
      "Le pesto se conserve 3 jours au frais recouvert d'un film d'huile ; congelez-le sans les fromages, ajoutés au moment de servir.",
      "En Ligurie, on sert ce plat avec des trenette : les fettuccine en sont la cousine la plus proche avec la machine."
    ]
  },
  {
    id: "fettuccine-alfredo",
    titre: "Fettuccine Alfredo à la romaine",
    categorie: "classiques",
    resume: "L'original romain : seulement du beurre et du parmigiano émulsionnés sur des fettuccine aux œufs.",
    disques: ["fettuccine", "tagliatelle"],
    pate: "riche",
    farine: 400,
    portions: 4,
    temps: { prep: 5, cuisson: 6 },
    difficulte: 1,
    oeufsGarniture: 0,
    tags: ["rapide", "vegetarien", "enfants"],
    ingredients: [
      { q: 100, u: "g", n: "beurre doux de qualité, à température ambiante" },
      { q: 120, u: "g", n: "parmigiano reggiano (24 mois) très finement râpé" },
      { q: null, u: "", n: "poivre noir (facultatif)" }
    ],
    etapes: [
      "Préparez la pâte \"riche\" avec le disque fettuccine (voir onglet Machine).",
      "Portez à ébullition une grande casserole d'eau salée (8 g de sel par litre, le parmesan apporte du sel).",
      "Coupez le beurre en dés et mettez-le dans un grand plat ou une sauteuse large, déposée sur la casserole pour la tiédir.",
      "Faites cuire les fettuccine 3 minutes. Prélevez un grand verre d'eau de cuisson.",
      "Égouttez les pâtes rapidement (encore humides) et versez-les sur le beurre avec 4 cuillères à soupe d'eau de cuisson. Mélangez avec deux fourchettes jusqu'à ce que le beurre fonde.",
      "Ajoutez le parmesan en trois fois en soulevant les pâtes et en ajoutant un peu d'eau de cuisson à chaque fois, jusqu'à obtenir une sauce crémeuse et lisse.",
      "Servez immédiatement, avec un tour de poivre si vous le souhaitez."
    ],
    astuces: [
      "Pas de crème ! La texture crémeuse vient uniquement de l'émulsion beurre, fromage et eau de cuisson amidonnée.",
      "Utilisez du vrai parmigiano en bloc, râpé minute : le parmesan déjà râpé contient des anti-agglomérants qui empêchent la sauce de se lier."
    ]
  },
  {
    id: "penne-arrabbiata",
    titre: "Penne all'arrabbiata",
    categorie: "classiques",
    resume: "Une sauce tomate « en colère » : ail, piment et persil, prête en vingt minutes.",
    disques: ["penne", "paccheri"],
    pate: "semoule",
    farine: 400,
    portions: 4,
    temps: { prep: 10, cuisson: 20 },
    difficulte: 1,
    oeufsGarniture: 0,
    tags: ["vegetarien", "rapide"],
    ingredients: [
      { q: 800, u: "g", n: "tomates pelées (2 boîtes) ou pulpe de tomate" },
      { q: 4, u: "c. à s.", n: "huile d'olive extra vierge" },
      { q: 3, u: "gousse(s)", n: "ail émincées" },
      { q: 2, u: "", n: "piments rouges séchés (ou 1 c. à c. de flocons de piment)" },
      { q: 1, u: "", n: "petit bouquet de persil plat ciselé" },
      { q: null, u: "", n: "sel" },
      { q: null, u: "", n: "pecorino râpé pour servir (facultatif)" }
    ],
    etapes: [
      "Préparez la pâte \"semoule\" avec le disque penne (voir onglet Machine) ; coupez les penne de 4 à 5 cm à la sortie du disque.",
      "Dans une sauteuse, faites chauffer l'huile à feu doux avec l'ail et le piment émietté 2 minutes, sans laisser l'ail colorer.",
      "Ajoutez les tomates écrasées à la main, salez et laissez mijoter 15 minutes à découvert jusqu'à ce que la sauce épaississe.",
      "Pendant ce temps, portez à ébullition une grande casserole d'eau salée (10 g de sel par litre). Faites cuire les penne 4 à 5 minutes.",
      "Égouttez les penne en gardant une louche d'eau, versez-les dans la sauce et faites sauter 1 minute à feu vif en ajoutant un peu d'eau si nécessaire.",
      "Ajoutez le persil, mélangez et servez, avec un peu de pecorino si vous le souhaitez."
    ],
    astuces: [
      "Goûtez la sauce avant d'ajouter tout le piment : la puissance des piments séchés varie beaucoup.",
      "Laissez sécher les penne 15 minutes sur un plateau fariné avant cuisson : elles garderont mieux leur forme."
    ]
  },
  {
    id: "penne-alla-vodka",
    titre: "Penne alla vodka",
    categorie: "classiques",
    resume: "Le classique des années 80 : sauce tomate crémeuse et rosée, relevée d'une pointe de vodka et de piment.",
    disques: ["penne", "conchiglie"],
    pate: "semoule",
    farine: 400,
    portions: 4,
    temps: { prep: 10, cuisson: 25 },
    difficulte: 1,
    oeufsGarniture: 0,
    tags: ["enfants"],
    ingredients: [
      { q: 100, u: "g", n: "pancetta en dés (facultatif, à omettre pour une version végétarienne)" },
      { q: 30, u: "g", n: "beurre" },
      { q: 1, u: "", n: "échalote finement hachée" },
      { q: 1, u: "gousse(s)", n: "ail hachée" },
      { q: 2, u: "c. à s.", n: "concentré de tomate" },
      { q: 400, u: "g", n: "passata (coulis de tomate)" },
      { q: 60, u: "ml", n: "vodka" },
      { q: 150, u: "ml", n: "crème liquide entière" },
      { q: 1, u: "pincée", n: "piment en flocons" },
      { q: 50, u: "g", n: "parmigiano reggiano râpé" },
      { q: null, u: "", n: "sel, quelques feuilles de basilic" }
    ],
    etapes: [
      "Préparez la pâte \"semoule\" avec le disque penne (voir onglet Machine) ; coupez les penne de 4 à 5 cm.",
      "Dans une sauteuse, faites dorer la pancetta 5 minutes dans le beurre, puis ajoutez l'échalote et l'ail et faites suer 3 minutes.",
      "Ajoutez le concentré de tomate et faites-le revenir 2 minutes en remuant, jusqu'à ce qu'il fonce légèrement.",
      "Versez la vodka (hors du feu par sécurité), remettez sur le feu et laissez réduire 1 minute. Ajoutez la passata et le piment, puis laissez mijoter 10 minutes.",
      "Incorporez la crème, salez et laissez frémir 3 minutes jusqu'à obtenir une sauce rose orangé et nappante.",
      "Portez à ébullition une grande casserole d'eau salée (10 g de sel par litre) et faites cuire les penne 4 à 5 minutes.",
      "Égouttez-les en gardant une louche d'eau, versez-les dans la sauce, ajoutez le parmesan et mélangez 1 minute en détendant avec l'eau de cuisson. Servez avec du basilic."
    ],
    astuces: [
      "L'alcool s'évapore à la cuisson : la vodka sert à révéler les arômes de la tomate, le plat convient donc aux enfants.",
      "Faire « griller » le concentré de tomate quelques minutes donne une sauce plus profonde et moins acide."
    ]
  },
  {
    id: "spaghetti-puttanesca",
    titre: "Spaghetti alla puttanesca",
    categorie: "classiques",
    resume: "Le placard napolitain dans l'assiette : tomates, olives, câpres, anchois et piment.",
    disques: ["spaghetti", "spaghettoni"],
    pate: "mixte",
    farine: 400,
    portions: 4,
    temps: { prep: 10, cuisson: 20 },
    difficulte: 1,
    oeufsGarniture: 0,
    tags: ["rapide"],
    ingredients: [
      { q: 4, u: "c. à s.", n: "huile d'olive extra vierge" },
      { q: 2, u: "gousse(s)", n: "ail émincées" },
      { q: 6, u: "", n: "filets d'anchois à l'huile" },
      { q: 1, u: "pincée", n: "piment en flocons" },
      { q: 400, u: "g", n: "tomates pelées ou tomates cerises en conserve" },
      { q: 100, u: "g", n: "olives noires de Gaète (ou Kalamata) dénoyautées" },
      { q: 2, u: "c. à s.", n: "câpres au sel, dessalées" },
      { q: 1, u: "", n: "petit bouquet de persil plat ciselé" },
      { q: null, u: "", n: "sel, origan séché" }
    ],
    etapes: [
      "Préparez la pâte \"mixte\" avec le disque spaghetti (voir onglet Machine).",
      "Dans une sauteuse, chauffez l'huile à feu doux avec l'ail, les anchois et le piment. Écrasez les anchois à la cuillère jusqu'à ce qu'ils fondent, environ 2 minutes.",
      "Ajoutez les tomates écrasées, les olives coupées en deux et les câpres. Laissez mijoter 12 minutes à feu moyen. Goûtez avant de saler : anchois et câpres sont déjà salés.",
      "Portez à ébullition une grande casserole d'eau salée (8 g de sel par litre) et faites cuire les spaghetti 2 à 3 minutes.",
      "Égouttez les spaghetti en gardant une louche d'eau et versez-les dans la sauce. Faites sauter 1 minute à feu vif.",
      "Ajoutez le persil et une pincée d'origan, mélangez et servez."
    ],
    astuces: [
      "Rincez les câpres au sel 10 minutes à l'eau froide pour enlever l'excès de sel.",
      "On ne met pas de fromage sur la puttanesca : les anchois et les olives suffisent à apporter du caractère."
    ]
  },
  {
    id: "pappardelle-champignons",
    titre: "Pappardelle aux champignons des bois",
    categorie: "classiques",
    resume: "Larges rubans aux œufs, cèpes et champignons de saison poêlés au beurre, ail et thym.",
    disques: ["pappardelle", "tagliatelle"],
    pate: "riche",
    farine: 400,
    portions: 4,
    temps: { prep: 20, cuisson: 15 },
    difficulte: 2,
    oeufsGarniture: 0,
    tags: ["vegetarien"],
    ingredients: [
      { q: 500, u: "g", n: "champignons des bois mélangés (cèpes, girolles, pieds-de-mouton) ou mélange avec champignons de Paris" },
      { q: 20, u: "g", n: "cèpes séchés (facultatif)" },
      { q: 40, u: "g", n: "beurre" },
      { q: 2, u: "c. à s.", n: "huile d'olive" },
      { q: 1, u: "", n: "échalote hachée" },
      { q: 2, u: "gousse(s)", n: "ail hachées" },
      { q: 3, u: "", n: "brins de thym" },
      { q: 80, u: "ml", n: "vin blanc sec" },
      { q: 100, u: "ml", n: "crème liquide (facultatif)" },
      { q: 60, u: "g", n: "parmigiano reggiano râpé" },
      { q: 1, u: "", n: "petit bouquet de persil plat ciselé" },
      { q: null, u: "", n: "sel, poivre" }
    ],
    etapes: [
      "Si vous utilisez des cèpes séchés, réhydratez-les 20 minutes dans 200 ml d'eau tiède, puis hachez-les et filtrez l'eau.",
      "Préparez la pâte \"riche\" avec le disque pappardelle (voir onglet Machine) ; coupez les rubans à environ 25 cm.",
      "Nettoyez les champignons à la brosse ou au chiffon humide, sans les laver, et coupez-les en morceaux réguliers.",
      "Dans une grande poêle très chaude, faites sauter les champignons dans l'huile 5 à 6 minutes, en deux fois si nécessaire, pour qu'ils dorent sans rendre d'eau. Salez à la fin.",
      "Baissez le feu, ajoutez le beurre, l'échalote, l'ail, le thym et les cèpes réhydratés. Faites revenir 2 minutes, puis déglacez au vin blanc et à un peu d'eau de trempage. Ajoutez la crème si vous en utilisez.",
      "Portez à ébullition une grande casserole d'eau salée (10 g de sel par litre) et faites cuire les pappardelle 3 à 4 minutes.",
      "Égouttez-les en gardant une louche d'eau, versez-les dans la poêle avec le parmesan et faites sauter 1 minute en ajoutant de l'eau de cuisson pour lier.",
      "Parsemez de persil, poivrez et servez."
    ],
    astuces: [
      "Ne surchargez pas la poêle : des champignons serrés bouillent au lieu de dorer.",
      "Hors saison, 20 g de cèpes séchés suffisent à donner un goût de sous-bois à des champignons de Paris."
    ]
  },
  {
    id: "paccheri-sorrentina",
    titre: "Paccheri alla sorrentina gratinés",
    categorie: "classiques",
    resume: "Gros tubes nappés de sauce tomate au basilic, mozzarella filante et parmesan, gratinés au four.",
    disques: ["paccheri", "penne"],
    pate: "semoule",
    farine: 400,
    portions: 4,
    temps: { prep: 20, cuisson: 40 },
    difficulte: 2,
    oeufsGarniture: 0,
    tags: ["four", "vegetarien", "enfants"],
    ingredients: [
      { q: 3, u: "c. à s.", n: "huile d'olive extra vierge" },
      { q: 1, u: "", n: "oignon finement haché" },
      { q: 1, u: "gousse(s)", n: "ail écrasée" },
      { q: 700, u: "g", n: "passata ou tomates pelées mixées" },
      { q: 1, u: "", n: "bouquet de basilic" },
      { q: 250, u: "g", n: "mozzarella (fior di latte), bien égouttée" },
      { q: 60, u: "g", n: "parmigiano reggiano râpé" },
      { q: null, u: "", n: "sel, poivre" }
    ],
    etapes: [
      "Préparez la pâte \"semoule\" avec le disque paccheri (voir onglet Machine) ; coupez les tubes de 4 à 5 cm et laissez-les sécher 15 minutes sur un plateau fariné.",
      "Dans une sauteuse, faites suer l'oignon dans l'huile 5 minutes, ajoutez l'ail puis la tomate. Salez et laissez mijoter 20 minutes. Ajoutez la moitié du basilic déchiré en fin de cuisson.",
      "Coupez la mozzarella en dés et laissez-la égoutter dans une passoire.",
      "Préchauffez le four à 220 °C en mode grill ou chaleur tournante.",
      "Portez à ébullition une grande casserole d'eau salée (10 g de sel par litre) et faites cuire les paccheri 4 minutes seulement (ils finiront de cuire au four).",
      "Égouttez-les et mélangez-les avec les deux tiers de la sauce et la moitié de la mozzarella.",
      "Versez dans un plat à gratin, nappez du reste de sauce, parsemez du reste de mozzarella et du parmesan.",
      "Enfournez 10 à 12 minutes, jusqu'à ce que le dessus soit doré et bouillonnant. Parsemez du reste de basilic et servez."
    ],
    astuces: [
      "Égouttez soigneusement la mozzarella (au besoin la veille, au réfrigérateur) : elle rendrait sinon de l'eau dans le plat.",
      "Sous-cuisez les paccheri d'environ 1 à 2 minutes : ils absorbent la sauce au four et restent ainsi fermes."
    ]
  },
  {
    id: "conchiglie-ricotta-epinards",
    titre: "Conchiglie gratinées ricotta-épinards",
    categorie: "classiques",
    resume: "L'esprit des conchiglioni farcis : coquilles fraîches enrobées d'une crème ricotta-épinards, sauce tomate et mozzarella gratinée.",
    disques: ["conchiglie", "penne"],
    pate: "semoule",
    farine: 400,
    portions: 4,
    temps: { prep: 25, cuisson: 45 },
    difficulte: 2,
    oeufsGarniture: 1,
    tags: ["four", "vegetarien", "enfants", "prepa-avance"],
    ingredients: [
      { q: 400, u: "g", n: "épinards frais (ou 250 g d'épinards surgelés)" },
      { q: 250, u: "g", n: "ricotta" },
      { q: 1, u: "", n: "œuf" },
      { q: 60, u: "g", n: "parmigiano reggiano râpé" },
      { q: 1, u: "pincée", n: "noix de muscade" },
      { q: 2, u: "c. à s.", n: "huile d'olive" },
      { q: 1, u: "gousse(s)", n: "ail écrasée" },
      { q: 500, u: "g", n: "passata (coulis de tomate)" },
      { q: 125, u: "g", n: "mozzarella égouttée" },
      { q: null, u: "", n: "sel, poivre, quelques feuilles de basilic" }
    ],
    etapes: [
      "Préparez la pâte \"semoule\" avec le disque conchiglie (voir onglet Machine) ; étalez les coquilles sur un plateau fariné pour qu'elles ne collent pas.",
      "Faites tomber les épinards 3 minutes dans une poêle, égouttez-les, pressez-les fortement pour retirer toute l'eau et hachez-les.",
      "Dans un saladier, mélangez la ricotta, l'œuf, les épinards, les deux tiers du parmesan et la muscade. Salez et poivrez.",
      "Faites revenir l'ail dans l'huile 1 minute, ajoutez la passata, salez et laissez mijoter 15 minutes avec le basilic.",
      "Préchauffez le four à 200 °C. Portez à ébullition une grande casserole d'eau salée (10 g de sel par litre) et faites cuire les conchiglie 3 minutes (elles finiront au four).",
      "Égouttez les coquilles et mélangez-les délicatement à la crème ricotta-épinards, en la laissant se loger dans les creux.",
      "Étalez la moitié de la sauce tomate dans un plat à gratin, ajoutez les pâtes, nappez du reste de sauce, puis parsemez de mozzarella en morceaux et du reste de parmesan.",
      "Enfournez 20 minutes, jusqu'à ce que le dessus soit doré. Laissez reposer 5 minutes avant de servir."
    ],
    astuces: [
      "Le disque conchiglie de la machine produit des coquilles moyennes, trop petites pour être farcies une à une : enrober les coquilles de farce donne le même goût en dix fois moins de temps.",
      "Pressez vraiment les épinards : une farce humide rendrait le gratin aqueux.",
      "Le plat se monte la veille et se garde au frais ; ajoutez 10 minutes de cuisson."
    ]
  },
  {
    id: "capellini-beurre-citron",
    titre: "Capellini au beurre, citron et parmesan",
    categorie: "classiques",
    resume: "Des cheveux d'ange aux jaunes d'œufs, enrobés d'une sauce légère au beurre, zeste de citron et parmesan.",
    disques: ["capellini", "spaghetti"],
    pate: "jaunes",
    farine: 400,
    portions: 4,
    temps: { prep: 10, cuisson: 5 },
    difficulte: 1,
    oeufsGarniture: 0,
    tags: ["rapide", "vegetarien", "enfants"],
    ingredients: [
      { q: 80, u: "g", n: "beurre doux" },
      { q: 2, u: "", n: "citrons non traités (zeste et jus)" },
      { q: 70, u: "g", n: "parmigiano reggiano finement râpé" },
      { q: null, u: "", n: "poivre noir, quelques feuilles de basilic ou de persil" },
      { q: null, u: "", n: "sel" }
    ],
    etapes: [
      "Préparez la pâte \"jaunes\" avec le disque capellini (voir onglet Machine) ; farinez légèrement et formez de petits nids, sans les tasser.",
      "Prélevez le zeste fin des citrons, puis pressez le jus d'un citron.",
      "Portez à ébullition une grande casserole d'eau salée (10 g de sel par litre).",
      "Dans une grande sauteuse, faites fondre doucement le beurre avec le zeste, sans le faire colorer. Ajoutez le jus de citron et une louche d'eau bouillante de la casserole, puis remuez pour émulsionner.",
      "Plongez les capellini et faites-les cuire 1 à 2 minutes seulement, en les séparant délicatement à la fourchette.",
      "Transférez-les aussitôt à la pince dans la sauteuse, ajoutez le parmesan et mélangez hors du feu en ajoutant un peu d'eau de cuisson jusqu'à obtenir une sauce soyeuse.",
      "Poivrez, parsemez d'herbes ciselées et servez sans attendre."
    ],
    astuces: [
      "Les capellini frais cuisent en quelques secondes et collent vite : tout doit être prêt avant de les plonger dans l'eau.",
      "Ce plat est délicieux en entrée : comptez alors 300 g de farine pour 4 personnes."
    ]
  }
);
