# Fiche de test – Version v2-21e (lac plus léger et banc d'essai)

Version du 09.12.2026. Fichiers : `index.html` (le jeu, pour Maël) et `index-test-lac-ouvert.html` (pour tester), ou `foil-racer-v2-21e.zip`. À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait jusqu'à la v2-21d.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-21e Lac plus léger et banc d'essai – 09.12.2026 »**.

## Pourquoi cette version

Ta mesure de 30 s au lac (v2-21d) a raté le critère : 56,5 images par seconde (il en faut 58), carte graphique 13,1 ms (il faut 12 au plus), finesse auto déjà au plus bas (85 %). Le plan V2 s'arrête donc là (R1) jusqu'à ce que le lac passe.

## Ta demande → ce qui est fait

| Demande | Fait ? |
|---|---|
| Mesure du lac ratée → jeu plus léger | En partie : les montagnes sont plus légères (ci-dessous). Je ne peux pas savoir de combien sans ta carte graphique, d'où le banc d'essai |
| Le pumper vole moins longtemps sans pomper | Pas dans cette version : à choisir sur la carte, ce sera la v2-21f |

## Ce qui change

– **Montagnes du lac** : les taches de la forêt, de la roche et de la neige étaient recalculées pour chaque point de l'écran, avec 24 calculs de sinus. Maintenant, elles sont lues dans une petite image préparée une fois au chargement. L'aspect reste le même (voir l'image avant/après).
– **Eau du lac** : la carte graphique saute tout le calcul des coraux (il n'y en a pas au lac).
– **Banc d'essai (seulement dans `index-test-lac-ouvert.html`)** : à l'écran d'accueil, touche **B**. Le jeu vole tout seul au lagon puis au lac. Il regarde dans 4 directions et mesure le temps de la carte graphique avec et sans chaque morceau : le reflet, l'eau, les montagnes, les sapins, les coraux et poissons, et l'image à 85 %. Ça dure 1 à 2 minutes. Ensuite, un tableau s'affiche.

## Ce que j'ai trouvé (et pourquoi je te demande le banc)

Sur mon ordinateur de test, sans vraie carte graphique, **le lac coûte moins cher que le lagon** : c'est l'eau qui prend presque tout le temps. Ça ne colle pas avec ta mesure. Deux possibilités :
– le lac coûte plus cher sur ta carte graphique pour une raison que je ne vois pas ici ;
– le lagon aussi a grossi depuis la dernière mesure réussie (la 1v, le 08.12). Les reflets (v2-14), les coraux et poissons (v2-15) et les spectateurs (v2-17) n'ont jamais été mesurés chez toi.

Le banc d'essai tranche en une seule photo. Je ne veux pas couper au hasard dans ce qui fait la beauté du jeu.

## Ce qui change dans le vol

**Rien.** Le robot a refait l'entraînement, les courses 1, 2 et 3 du lagon et les courses 1 et 2 du lac : les temps sont les mêmes au centième que dans la v2-21d. Le lagon est identique au pixel près.

## Image avant / après

`comparaison-v2-21e.png`, avec la caméra du jeu, au lac : en haut le départ, en bas le milieu du parcours face aux collines. À gauche la v2-21d, à droite la v2-21e. Les taches de la forêt bougent un peu de place, la couleur et la neige restent les mêmes.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ferme les autres onglets et programmes. Ouvre `index-test-lac-ouvert.html` dans Chrome, en plein écran (F11) | L'écran d'accueil, « v2-21e » en bas |
| 2 | Appuie sur **B** et ne touche plus à rien | « Banc d'essai de la carte graphique », le jeu vole tout seul au lagon puis au lac |
| 3 | Attends « Terminé » (1 à 2 minutes) | Un tableau de 12 lignes |
| 4 | **Prends une photo du tableau et envoie-la-moi** | |
| 5 | F5, puis Course libre → une course du lac, touche **I**, mesure de 30 s, photo du panneau | La nouvelle mesure du lac |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Robot : 6 courses (lagon + lac), 2 graines | Identique à la v2-21d au centième |
| Lagon, caméra du jeu | Identique au pixel |
| Lac, caméra du jeu, avant/après | Même aspect (image jointe) |
| Banc d'essai sur mon ordinateur de test (rendu logiciel) | Il va jusqu'au bout et affiche le tableau. Sans minuteur de carte graphique ici, il prend le temps total |
| `index.html` (le jeu de Maël) | Ne contient pas le banc d'essai |
