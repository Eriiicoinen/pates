# Pâtes du Poulailler

Livre de recettes de pâtes fraîches pour la machine **Philips Pasta Maker série 7000 (HR2665/96)**, pensé pour utiliser les œufs de son propre poulailler.

Web app installable (PWA), qui fonctionne hors ligne :

- **33 recettes** : classiques italiens, recettes riches en œufs, plats familiaux et rapides.
- **Calculateur d'œufs, sans verre doseur** : tout se dose à la balance de cuisine. Le liquide affiché par la machine (en ml) est converti en grammes cibles, en tenant compte de la densité de l'œuf. Le calculateur indique combien d'œufs entiers ou de jaunes casser, puis jusqu'à quel poids ajouter de l'eau. En « Mesure exacte », vous entrez le poids réel de vos œufs cassés et il calcule l'eau au gramme près.
- **5 pâtes de base** : classique, riche 100 % œufs, aux jaunes, semoule, mixte. Les dosages viennent du tableau officiel Philips (95 ml pour 250 g de farine de blé, 110 ml pour 250 g de semoule).
- **Guide de la machine** : pas-à-pas, 10 disques avec temps de cuisson, dépannage (codes E1 à E4), conservation, conseils sur les œufs de la maison.
- **Pratique** : portions ajustables, fournées automatiques au-delà de 600 g, favoris, écran maintenu allumé pendant la cuisine.

## Installer sur le téléphone
- **Android (Chrome)** : ouvrez le site, puis appuyez sur « Installer » ou passez par le menu ⋮ → « Installer l'application ».
- **iPhone (Safari)** : appuyez sur Partager → « Sur l'écran d'accueil ».

## Ajouter une recette
Modifiez un fichier `data/recettes-*.js` en suivant le format décrit dans `data/SCHEMA.md`. Pour que les téléphones rechargent tout le cache, incrémentez ensuite `VERSION` dans `sw.js`.

Aucune dépendance et aucune compilation : ce sont des fichiers statiques.
