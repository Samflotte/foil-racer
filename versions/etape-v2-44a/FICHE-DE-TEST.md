# Fiche – Foil Racer, version v2-44a

Version du 16.12.2026. En bas à droite de l'accueil : **« V2-44a Image plus légère – 16.12.2026 »**. Contient la v2-43c (classement mondial). Fichiers : `index.html` (le jeu), `index-test-lac-ouvert.html` (tout ouvert + banc d'essai, touche B), ou `foil-racer-v2-44a.zip`. À ouvrir dans **Chrome**, sur ton PC pro.

## Ta demande → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| « Plus belle image sur PC : passer la qualité « Beau » au-dessus » | En cours, en 3 versions (plan `plan/PLAN-QUALITE-PC.md`). Celle-ci est la 1re : elle libère de la place pour la carte graphique |
| Q1 : d'abord alléger sans changer l'image, puis embellir | Fait pour la 1re partie (cette version) |
| Q2 : monter les rides fines en premier | Pas encore : version v2-44b, après ta mesure (il faut savoir combien de place on a gagné) |
| Q3 : profondeur du lagon préparée au chargement, si aucune différence | Pas encore : le banc mesure d'abord si ça vaut la peine (ligne « Fond du lagon sans calcul ») |
| Q4 : qualité au choix dans Options sur PC | Pas encore : version v2-44c |

## Ce qui change

– **Les rides de l'eau au loin** étaient lues 16 fois par point (filtrage « anisotrope ») : maintenant 8 fois. À l'œil, l'image est la même (moins de 0,1 % des points changent un peu, sur l'eau tout au fond). Sur mon PC d'essai, c'est la plus grosse économie.
– **L'eau est dessinée après l'île, l'hôtel, les pontons et les coureurs** : la carte graphique ne calcule plus l'eau cachée derrière eux. Image identique.
– Sur mon PC d'essai (rendu sans carte graphique, comparaison seulement) : **25 à 32 % de travail en moins** pour l'image (Bora Bora, lac, Annecy). Le vrai gain sur ta carte graphique, seul ton banc le dira.
– Ce qui doit se voir chez toi : l'image reste nette à **100 %** pendant la course (avant, elle descendait à 85 % sans que tu le voies).

**Ne change pas** : le vol (le robot fait exactement les mêmes temps sur 6 courses), le téléphone et la tablette (même réglage qu'avant), « Ultra », les menus. Image avant/après à la caméra du jeu : `apercu-avant-apres.png`.

## Ce que tu fais (2 photos, 5 minutes)

**Photo 1 – le banc d'essai (3 minutes)**
1. Ouvre `index-test-lac-ouvert.html` dans Chrome.
2. Mets en plein écran : touche **F11**.
3. À l'écran d'accueil, appuie sur la touche **B**.
4. Ne touche à rien pendant 2 à 3 minutes : le jeu vole tout seul au lagon, au lac et au port.
5. Quand c'est écrit « Terminé », prends une photo du tableau et envoie-la-moi.
6. Appuie sur **F5** pour revenir au jeu.

**Photo 2 – la mesure de 30 s (1 minute)**
1. Toujours en plein écran (F11), clique sur « Jouer », choisis **« Bora Bora – course 1 »**, puis Partir !
2. Pars du ponton et joue normalement. Après quelques secondes, appuie sur **I** : la mesure commence.
3. Continue de jouer **30 secondes sans quitter la fenêtre**.
4. Quand le panneau affiche « Mesure sur 30 s : … », prends une photo de l'écran et envoie-la-moi.

C'est bon si la moyenne est d'au moins **58 images/s**, la carte graphique d'au plus **12 ms**, et si la « finesse d'image » reste à **100 %**.

## Ce que je fais ensuite

– Avec tes 2 photos, je sais combien de place on a gagné. Je la dépense dans la **v2-44b** : les rides fines d'abord (le plus visible), puis les vagues plus rondes s'il reste assez de place.
– En attendant tes photos, je fais la **v2-44c** : « Qualité de l'image » dans Options sur PC (Auto, Beau, Ultra).

## Retour en arrière possible

– Dans `CONFIG.niveaux.beau`, `anisoEau: 16` remet la lecture des rides comme avant.
