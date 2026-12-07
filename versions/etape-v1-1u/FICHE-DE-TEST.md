# Fiche de test – Version 1u (jeu fluide)

Version du 07.12.2026. Fichier : `index.html` (ou `foil-racer-etape-v1-1u.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans la 1t (course 2, etc.).

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V1 bêta 1u – 07.12.2026 »**.

## Ce que tu as demandé → ce qui est fait

| Ta demande (07.12.2026) | Fait ? |
|---|---|
| Faire la 1u « jeu fluide » avant les médailles | Fait |
| Préparer tous les dessins au chargement | Fait : avant, le jeu en préparait 7 en pleine course, juste après le départ (ce qui causait les à-coups). Maintenant, il n'en prépare plus aucun pendant la course |
| Moins d'objets à dessiner | Fait : en moyenne 81 objets par image au lieu de 110 dans la course 1, et 112 au maximum au lieu de 146 |
| Cacher les petits détails des adversaires quand ils sont loin | Fait : au-delà de 12 m, on ne dessine plus leurs yeux ni le nom sur leur mât ; au-delà de 25 m, on ne dessine plus leur aile sous l'eau |
| Détailler le panneau I | Fait (voir plus bas) |
| Le vol ne change pas | Vérifié : 9 courses du robot (entraînement, course 1 et course 2) donnent les mêmes temps au centième, pour toi comme pour les adversaires |
| L'image ne change pas | Vérifié avec la caméra du jeu à 8 moments de la course 1 (`comparaison-1u.png`) : les images sont identiques. La seule petite différence apparaît pendant la seconde où le bateau devient visible : il est un tout petit peu plus ou moins transparent par endroits |

## Ce que j'ai collé ensemble (même dessin, moins de pièces)

– Planche : le tapis et la cale arrière ne font plus qu'une pièce, le mât et le fuselage aussi, les 2 noms du mât aussi, et l'aile avant avec le stabilisateur aussi.
– Personnage : les 2 yeux sont une seule pièce, les 2 dossards aussi.
– Quand un coureur est hors de l'écran (derrière la caméra par exemple), son corps n'est plus dessiné.
– Le bateau passe de 29 pièces à 16. Chaque raie a une pièce en moins (son corps et sa queue sont collés).

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre le jeu | L'ouverture peut prendre 1 à 3 secondes de plus qu'avant, parce que le jeu prépare tous ses dessins à ce moment-là |
| 2 | Lance une course 1, puis appuie sur **I** | Le panneau s'affiche, et le classement disparaît (il le cachait avant) |
| 3 | Joue sans quitter la fenêtre jusqu'à ce que le panneau affiche « Mesure sur 30 s » | Les images par seconde en moyenne : il faut **58 ou plus** |
| 4 | Envoie-moi une photo du panneau | En bas du panneau, la ligne « Processeur : calcul … ms, dessin … ms ; … objets par image ; … programme(s) préparé(s) pendant la mesure » me dit tout |

## Nouveau dans le panneau I (mode test seulement)

– « calcul du jeu · envoi du dessin » : le temps du processeur est coupé en 2. Le calcul, c'est la glisse, les adversaires, le bateau. L'envoi du dessin, c'est ce que le processeur prépare pour la carte graphique.
– « Objets dessinés par image ».
– « Programmes préparés » : leur nombre doit rester le même pendant toute la course.

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Programmes préparés en pleine course | 1t : 7, entre 1,6 et 2,7 s après le départ. 1u : 0 |
| Objets dessinés par image, course 1 (robot) | 1t : 110 en moyenne, 146 au maximum. 1u : 81 en moyenne, 112 au maximum |
| Vol et adversaires | Mêmes temps au centième sur 9 courses |
| Images avec la caméra du jeu | Identiques (`comparaison-1u.png`) |
| Panneau I | Le classement est caché quand le panneau est ouvert (`panneau-I-1u.png`) |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Le temps réel sur ton PC : mon ordinateur de test n'a pas de vraie carte graphique. Seule ta mesure dira si on atteint 58 images/s. Si ce n'est pas le cas, le panneau me dira quoi corriger ensuite |

## Réglages

– `CONFIG.detailsLoin` : `petits` 12 m (yeux, nom du mât), `aile` 25 m (aile sous l'eau). Mets des valeurs très grandes (par exemple 9999) pour tout dessiner comme avant.
