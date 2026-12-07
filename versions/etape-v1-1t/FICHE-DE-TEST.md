# Fiche de test – Version 1t (la course 2)

Version du 06.12.2026. Fichier : `index.html` (ou `foil-racer-etape-v1-1t.zip`). À ouvrir dans **Chrome**. Elle contient la 1s (course 1 à 8 bouées, gros bateau) et la 1r (vitesse − 5 %, arrivée en douceur).

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V1 bêta 1t – 06.12.2026 »**.

## Ce que tu as demandé → ce qui est fait

| Ta demande (06.12.2026) et recos validées | Fait ? |
|---|---|
| Top 3 de la course 1 → la course 2 est débloquée | Fait : message « Course 2 débloquée ! » au podium, puis la course 2 s'ouvre dans « Choisis ta course » (gardé dans la sauvegarde) |
| Q2 : nouveau tracé, 2 virages en épingle, même départ et même podium | Fait : tracé en spirale, 8 bouées à gauche, épingle 1 à la bouée 4 (près du trou bleu), épingle 2 à la bouée 7, arrivée au milieu du lagon. 418 m |
| Q2 : environ 1 min 10 | Robot sans faute : 1 min 14 en moyenne (course 1 : 1 min 06) |
| Q3 : un peu plus dure | Fait : adversaires 3 % plus rapides, 1,5 fois plus d'obstacles (20 noix, 10 tortues, 6 raies), 3 vies |
| Q3 : bateau et vagues à mousse | Fait : le même gros bateau longe les bouées 1 → 2 → 3 ; les vagues à mousse sont là aussi |
| Finir dans le top 3 de la course 2 | Message « Bravo ! La course 3 arrivera dans une prochaine version » |

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Finis la course 1 dans les 3 premiers | Au podium : « Course 2 débloquée ! » |
| 2 | Choisis ta course → Course 2 → Partir ! | Le même départ du ponton de l'hôtel |
| 3 | Après la bouée 1 | Le gros bateau à droite ; pompe pour attraper sa vague |
| 4 | Bouées 4 et 7 | Deux demi-tours serrés |
| 5 | Dis-moi | Trop dure ? Trop longue ? Le tracé te plaît ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Déblocage | Course 1 gagnée par le robot → « Course 2 débloquée ! », course 2 ouverte, sauvegardée |
| Robot, 20 courses 2 | 74,4 s ; il finit le plus souvent 2e (1er à 3e, une fois 4e) : la course 2 est plus dure que la course 1 (où il gagne de 2 s) |
| Robot qui va chercher la vague du bateau | 72,6 s, 1er 6 fois sur 7 : la vague aide vraiment |
| Bateau | À plus de 20 m des pontons de l'hôtel ; jamais à moins de 26 m d'un adversaire (10 courses) |
| Course 1 et entraînement | Inchangés (mêmes temps du robot qu'en 1s) |
| Images | `comparaison-1t.png` : menu, bateau, vague, tracé vu du ciel |
| Erreurs du jeu | Aucune |
| Pas vérifié | Tes sensations ; la fluidité sur ta carte graphique (rien de plus lourd à dessiner que la course 1) |

## Réglages (`CONFIG.parcours.course2`)

– `bouees`, `arrivee`, `noix`, `tortues`, `raies` ; `vitesseAdversaires` 1,03 (mettre 1,02 si elle est trop dure).
– Bateau : `CONFIG.bateau.passages.course2` (comme la course 1, `debut` 0,4).
