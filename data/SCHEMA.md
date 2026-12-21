# Format des fichiers de recettes (pour les rédacteurs)

Chaque fichier `data/recettes-*.js` est un script classique (pas de module) :

```js
window.RECETTES = window.RECETTES || [];
window.RECETTES.push(
  {
    id: 'carbonara',                 // unique, kebab-case, sans accents
    titre: 'Spaghettoni alla carbonara',
    categorie: 'classiques',         // 'classiques' | 'oeufs' | 'famille'
    resume: 'La vraie, sans crème : jaunes d\'œufs, guanciale, pecorino.',  // 1 phrase
    disques: ['spaghettoni', 'spaghetti'],   // 1er = recommandé. Clés autorisées ci-dessous
    pate: 'classique',               // id de la pâte de base (voir liste ci-dessous)
    farine: 400,                     // g de farine dans la machine pour `portions` (200 à 600, multiple de 50)
    portions: 4,
    temps: { prep: 15, cuisson: 10 },// minutes, hors temps machine (~15-20 min)
    difficulte: 1,                   // 1 facile, 2 moyen, 3 avancé
    oeufsGarniture: 4,               // œufs utilisés HORS pâte (sauce, garniture). 0 si aucun. Un jaune = 1.
    tags: ['rapide'],                // parmi : rapide, vegetarien, enfants, four, mijote, prepa-avance
    ingredients: [                   // HORS pâtes fraîches (la pâte est gérée par l'app)
      { q: 150, u: 'g', n: 'guanciale (ou pancetta en tranche épaisse)' },
      { q: 4, u: '', n: 'jaunes d\'œufs + 1 œuf entier' },
      { q: 80, u: 'g', n: 'pecorino romano râpé' },
      { q: null, u: '', n: 'poivre noir du moulin' }
    ],
    etapes: [                        // phrases complètes, impératif, 4 à 9 étapes
      'Lancez la machine avec ...',
      '...'
    ],
    astuces: ['...']                 // 1 à 3 conseils concrets
  },
  { ... }
);
```

- `q` est un nombre (proportionnel aux portions, l'app recalcule) ou `null` (« selon goût »).
- `u` : 'g', 'kg', 'ml', 'cl', 'l', 'c. à s.', 'c. à c.', 'gousse(s)', 'pincée', '' …
- La première étape doit évoquer la fabrication des pâtes avec le disque recommandé
  (ex : « Préparez la pâte "classique" avec le disque spaghettoni (voir onglet Machine). »).
- Ne mettez jamais de quantité de farine/œufs de la pâte dans `ingredients`.

## Disques (HR2665/96) – clés et cuisson des pâtes FRAÎCHES dans l'eau bouillante salée (10 g sel/litre)
| clé | nom | cuisson fraîche |
|---|---|---|
| capellini | Capellini (cheveux d'ange) | 1–2 min |
| spaghetti | Spaghetti | 2–3 min |
| spaghettoni | Spaghettoni (gros spaghetti) | 3–4 min |
| tagliatelle | Tagliatelle | 2–3 min |
| fettuccine | Fettuccine | 3 min |
| pappardelle | Pappardelle | 3–4 min |
| lasagne | Lasagne (bande à couper en feuilles) | pas de précuisson nécessaire au four si sauce bien liquide, sinon 1 min |
| penne | Penne | 4–5 min |
| conchiglie | Conchiglie (coquilles) | 4–5 min |
| paccheri | Paccheri (gros tubes) | 5–6 min |

## Pâtes de base (id → usage)
- `classique` : farine de blé T45/« 00 » + œufs + eau (Philips : 95 ml de liquide pour 250 g). Polyvalente.
- `riche` : même ratio, le liquide est 100 % œufs entiers. Goût et couleur intenses ; idéale tagliatelle, pappardelle, fettuccine, lasagne.
- `jaunes` : liquide = jaunes + œufs entiers (type tajarin). Très fine et soyeuse ; capellini, tagliatelle.
- `semoule` : semoule fine de blé dur + œuf + eau (110 ml/250 g). Pâtes fermes : penne, paccheri, conchiglie, spaghettoni.
- `mixte` : 50 % farine T45 / 50 % semoule fine + œufs. Compromis tenue/tendreté, idéale spaghetti, lasagne.
- Farine de blé tendre : réglable dans l'app (Réglages). Par défaut Caputo « Pasta fresca e gnocchi » (00, ≈ 100 ml/250 g) ; elle remplace la T45 dans `classique`, `riche`, `jaunes` et `mixte` (½ Caputo + ½ semoule, 105 ml/250 g).

## Repères
- 100 g de farine par personne en plat principal (≈ 140 g de pâtes fraîches), 70–80 g en entrée/soupe.
- Machine : 200 g mini, 600 g maxi de farine par fournée.
- Pâtes fraîches : cuisent vite, gardez une louche d'eau de cuisson pour lier les sauces.
- Œufs de poules de la maison : très frais ; pour une préparation crue/peu cuite (carbonara, sabayon), utilisez des œufs de moins de 7 jours, conservés au frais.
- Style : français, tutoiement NON — vouvoiement, ton chaleureux et précis, quantités réalistes testables.
