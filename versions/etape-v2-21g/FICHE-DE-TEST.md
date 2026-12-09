# Fiche de test – Version v2-21g (lagon plus léger)

Version du 09.12.2026. Fichiers : `index.html` (le jeu, pour Maël) et `index-test-lac-ouvert.html` (pour tester), ou `foil-racer-v2-21g.zip`. À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait jusqu'à la v2-21f.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-21g Lagon plus léger – 09.12.2026 »**.

## Tes mesures du 09.12 → ce qui est fait

| Ce que tu m'as envoyé | Ce que j'en tire | Fait ? |
|---|---|---|
| Banc d'essai (touche B) | L'eau coûte presque tout : 13,6 ms sur 17,5 au lagon, 9,1 sur 13,9 au lac. Les coraux et les poissons coûtent 3,8 ms au lagon. Le reflet (0,6), les montagnes (1,3) et les sapins (0,1) coûtent peu | Fait : l'eau du lagon est allégée |
| Mesure de 30 s au lac (v2-21f) | **Elle passe** : 60 images par seconde, carte graphique 10,8 ms | Rien à faire |
| Mesure de 30 s au lagon (v2-21f) | Elle rate : 53,2 images par seconde, carte graphique 13,3 ms. Le lagon a grossi depuis la 1v avec les coraux et les poissons (v2-15) | Fait : v2-21g |

## Ce qui change

– **Coraux et reflets du soleil au fond : même image, moins de calcul.** Avant, la carte graphique lisait les couleurs et le grain des coraux partout, même là où il n'y a que du sable, puis les multipliait par 0. Elle faisait pareil pour les reflets du soleil au fond au-delà de 180 m. Maintenant, elle les lit seulement là où ils se voient. L'image est identique au pixel près (vérifié avec la caméra du jeu).
– **Poissons : 3 bancs au lieu de 6, sans ombre sur le sable.** C'était l'allègement prévu à la v2-15 si la mesure ratait. Les 3 bancs restent aussi visibles et aussi colorés.

Sur mon ordinateur de test, le lagon coûte maintenant autant que le lac, qui passe ta mesure. Avant, il coûtait 20 à 25 % de plus.

## Ce qui change dans le vol

**Rien.** Le robot refait l'entraînement et les courses 1 et 2 : mêmes temps au centième que la v2-21f. La glisse plus courte de la v2-21f est gardée.

## Image avant / après

`comparaison-v2-21g.png`, avec la caméra du jeu : en haut la course 1 (coraux et fond identiques, seul un banc de poissons change), en bas l'entraînement (bancs de poissons).

## Le test (3 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index-test-lac-ouvert.html` dans Chrome, plein écran (F11) | « v2-21g » en bas de l'accueil |
| 2 | Lance la course 1 du lagon, touche **I**, ne touche plus au clavier pendant 30 s | « Mesure sur 30 s » |
| 3 | **Envoie-moi la photo du panneau** | Il faut au moins 58 images par seconde et une carte graphique à 12 ms au plus |

Si la mesure rate encore, appuie sur F5, puis **B** à l'accueil : le banc d'essai découpe maintenant l'eau en morceaux (poissons, coraux, reflets du fond, fond, reflet, image à 85 % et 75 %). Envoie-moi aussi la photo du tableau.

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Caméra du jeu, course 1 sans le changement des poissons | Identique au pixel près |
| Simulateur (rendu logiciel), lagon | Coût total − 18 %, autant que le lac (qui passe ta mesure) |
| Robot, entraînement et courses 1 et 2 | Identique à la v2-21f au centième |
| Banc d'essai v2-21g | Nouvelles mesures de l'eau ajoutées (même touche B) |
