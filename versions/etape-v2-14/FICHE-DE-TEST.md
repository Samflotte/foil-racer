# Fiche de test – Version v2-14 (reflets et eau claire)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-14.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-13.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-14 reflets – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| Idée 9, belle eau 1 : l'île, l'hôtel et les cocotiers se reflètent dans l'eau | Fait : la montagne, les motus et leurs cocotiers, l'hôtel, les pontons, le ponton de départ, l'arche d'arrivée, les bouées et le bateau. Avant, l'eau ne reflétait que le ciel |
| Idée 9 : sable bien visible sous l'eau peu profonde | Fait : là où il y a moins de 3 m d'eau, les rides du sable et les taches de lumière (caustiques) sont plus nettes. Effet discret, surtout près des pontons et des îlots |
| Q15 : version simplifiée en « Beau », complète en « Ultra » | Fait : en « Beau », le reflet est dessiné en petit (40 % de l'écran) et les coureurs ne se reflètent pas. En « Ultra » : 70 % et les coureurs aussi |
| R5 : mesure de 30 s demandée pour cette version | **À faire par toi** (voir plus bas). Je continue sans l'attendre |

## Choix que j'ai faits (pas dans tes réponses, à me dire si ça ne va pas)

– Le reflet **bouge avec les vagues** et s'étire un peu de haut en bas, comme sur une vraie eau qui n'est pas un miroir. Un reflet net comme un miroir faisait faux sur la houle.
– Le reflet est un peu **plus pâle** que le vrai décor (force 0,8 sur 1), pour garder la couleur turquoise du lagon.

## Ce qui change dans le vol

**Rien.** Vérifié : entraînement et courses 1, 2, 3 du robot, les mêmes au centième que la v2-13. Les obstacles, les vagues et les adversaires sont aussi exactement les mêmes.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Accueil, regarde le ponton | Les poteaux et le ponton se reflètent dans l'eau sous eux |
| 2 | Course 1 (météo houle) | Pendant la course, vers l'île : le reflet de la montagne dans l’eau, qui ondule avec les vagues |
| 3 | Entraînement (météo calme) | Le reflet est plus net, car l'eau est plus plate |
| 4 | Près des pontons et des îlots | Le sable du fond, ses rides et les taches de lumière |
| 5 | **Mesure de 30 s** : en course 1, touche **I**, puis lance la mesure | Le panneau te donne les images par seconde et le temps de la carte graphique. Envoie-moi une photo du panneau |
| 6 | Dis-moi | Le reflet est assez visible ? Trop pâle ? Trop flou ? |

**Critère de la mesure** : moyenne ≥ 58 images par seconde ET carte graphique ≤ 12 ms. Si c'est raté, je baisse la finesse du reflet en « Beau » (`refletDecor` 0,4 → 0,25), et si ça ne suffit pas je le coupe en « Beau » (il reste en « Ultra »).

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Robot (entraînement, courses 1, 2, 3) | Identiques à la v2-13 |
| Coût | Le reflet ajoute 21 à 27 appels de dessin par image (le rendu normal en fait 60 à 120). Aucune préparation de dessin (compilation) pendant la course : tout est prêt avant le départ |
| Images | `comparaison-v2-14.png` : avant / après, avec la caméra du jeu (au ponton et 2 s après le départ) et 2 vues fixes (île et hôtel) |
| Outils gardés | `outils/robot/reflets.cjs` (images) et `outils/robot/reflets-cout.cjs` (appels de dessin) |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Sur ton PC : la mesure de 30 s (R5). Sur mon ordinateur, le dessin est fait sans carte graphique : je ne peux pas mesurer le vrai temps |

## Réglages

– `CONFIG.reflets` : `actif` (false = plus de reflet, comme la v2-13), `force` 0,8 (0 à 1), `ondulation` 0,06 (le reflet bouge avec les vagues), `flou` 0,014 (étirement de haut en bas).
– `CONFIG.niveaux.beau` et `ultra` : `refletDecor` (finesse du reflet : 0,4 et 0,7), `refletCoureurs` (false et true).
– `CONFIG.eau.sableNet` : `rides` 0,55, `caustiques` 0,7, `profondeur` 3,0 m (en dessous, le sable devient plus net).
