# Fiche de test – Version v2-18 (drone au départ)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-18.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-17.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-18 drone au départ – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision (idée 8, R29) | Fait ? |
|---|---|
| Vue de drone qui survole la ligne avant « 3, 2, 1 » | Fait : le drone part au-dessus du lagon (île, hôtel, public et drapeaux au fond), descend vers les 5 coureurs et se pose à la place de la caméra du ponton |
| 4 s | Fait |
| Avant chaque course, sauf « Rejouer » | Fait : entraînement, courses 1 à 3, Coupe du club. Pas de drone sur « Rejouer » ni sur « Recommencer la course » (menu pause) |
| Entrée pour passer | Fait : Entrée coupe le drone tout de suite |
| Le compte à rebours commence après le drone, pas de faux départ en le passant | Fait et vérifié : après Entrée, « 3, 2, 1 » démarre à zéro, pas de blocage |
| Mesure de 30 s (R5) | **Demandée** : voir plus bas |

## Choix que j'ai faits (pas dans tes réponses, à me dire si ça ne va pas)

– Pendant le drone, pas de chrono ni de jauges : juste le nom de la course, « Lagon de Bora Bora » et « Entrée pour passer », comme à la télé.
– Le public fait coucou au drone (sans bruit de foule).
– Échap pendant le drone met en pause, comme en course.

## Ce qui change dans le vol

**Rien.** Pendant le drone, la course ne bouge pas : tout le monde attend au ponton. Vérifié : entraînement et courses 1, 2, 3 du robot, les mêmes au centième que la v2-17.

Seule différence : la course démarre 4 s plus tard, donc la houle n'est pas au même endroit au « partez ». Ça arrivait déjà avant (selon le temps passé dans les menus).

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Course 1, « C'est parti ! » | Le drone survole le lagon et la ligne pendant 4 s, puis « 3, 2, 1 » |
| 2 | Recommence et appuie sur Entrée pendant le drone | Le drone s'arrête, « 3, 2, 1 » démarre, pas de « Faux départ ! » |
| 3 | Finis la course, puis « Rejouer » | Pas de drone : « 3, 2, 1 » tout de suite |
| 4 | Course 3 | Le drone au coucher du soleil |
| 5 | **Mesure de 30 s** (touche I juste après « C'est parti ! » en course 1 : les 4 s du drone sont dans la mesure) | Moyenne ≥ 58 i/s et carte graphique ≤ 12 ms. Envoie-moi la photo du panneau |
| 6 | Dis-moi | 4 s, c'est bien ? Trop long ? Le trajet te plaît ? |

Si la mesure rate pendant le drone : je raccourcis le vol et je le garde plus bas (il voit moins loin).

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Robot (entraînement, courses 1, 2, 3) | Identiques à la v2-17 |
| Images avec la caméra du jeu | `comparaison-v2-18.png` : l'image du ponton avant / après (la même, sauf la houle) et 4 images du vol du drone |
| Pendant le drone | Coureurs au ponton, compte à rebours pas lancé, affichage de course caché |
| Fin du drone | La caméra se pose exactement à la place de la caméra du ponton : pas de saut d'image |
| Course 3 et entraînement | Vérifiés en images (coucher de soleil ; entraînement seul au ponton) |
| Course complète après le drone | Elle se déroule normalement |
| Coût | Pendant le drone, 78 à 108 appels de dessin par image (110 en course) : pas plus cher en nombre d'objets. La carte graphique voit plus loin pendant 4 s : c'est pour ça que la mesure est demandée |
| Outil gardé | `outils/robot/drone.cjs` ; le robot `bot.cjs` passe le drone pour rester comparable |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Sur ton PC : la mesure de 30 s est demandée (R5) |

## Réglages

– `CONFIG.cameraTele.drone` : `actif` (false = pas de drone), `duree` 4 s, `depart` [30, 16, -44] et `milieu` [18, 8, 16] : où passe le drone, en m par rapport au milieu de la ligne (vers le large, hauteur, le long du ponton), `champ` 50° au début du vol.
