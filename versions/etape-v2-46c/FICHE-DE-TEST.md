# Fiche – Foil Racer, version v2-46c (menus finis)

Version du 21.12.2026. En bas à droite de l'accueil : **« V2-46c Menus finis – 21.12.2026 »**. C'est la version finie des menus : elle contient la v2-46a (habillage), la v2-46b (fiches et aide des touches) et toutes les versions d'avant. Fichiers : `index.html`, `index-test-lac-ouvert.html` ou `foil-racer-v2-46c.zip`. À ouvrir dans **Chrome**.

## Tes demandes → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| « ok » aux recos Q1-Q7 de la critique des menus | Fait, en 3 versions (a, b, c) |
| Q1 menus au style de l'accueil peint | Fait (v2-46a) |
| Q2 enlever le logo rond orange | Fait (v2-46a) |
| Q3 une phrase et une fiche courte au lieu des pavés | Fait (v2-46b) |
| Q4 une ligne d'aide des touches, toujours en bas | Fait (v2-46b, cachée sur téléphone) |
| Q5 icônes blanches à la place des émojis | Fait (v2-46a) |
| Q6 enlever le mini-podium 2D (doublon du podium 3D) | Fait (v2-46c) |
| Q7 a → b → c à la suite | Fait |
| « Si nécessaire, utilise le skill Impeccable » / « Installe l'outil dans cette session » | Fait : règles et détecteur installés hors du dépôt public ; seul blocage, le site impeccable.style est refusé par le réseau de mon serveur, donc les règles viennent de leur GitHub |
| « Améliore le graphisme en totale autonomie, livre une version finie » | Fait pour les menus ; l'image 3D est faite par l'autre fil, qui assemble la version finale |

## Ce qui change dans la v2-46c (image : `avant-apres-podium.jpg`, caméra du jeu)

– À l'arrivée, le petit podium dessiné disparaît : le vrai podium 3D sur le ponton suffit. Le tableau des temps reste.
– La phrase « ≈ : temps estimé… » n'apparaît que s'il y a vraiment un temps estimé.
– Réglage : `CONFIG.menus.podium2D` (true = le remettre).

## Tout le fil v2-46 en une image (`avant-apres-menus-v2-44d.jpg`)

Course libre, Garage et Options avant (v2-44d) et maintenant. L'accueil peint, la course, le vol et le téléphone en course ne changent pas : robot course 1 + lac 1 identique.

## Ce que tu fais (3 minutes)

1. Ouvre le jeu dans Chrome, F11.
2. Passe dans Jouer, Carrière, Garage, Mon personnage, Options : style, fiches, ligne d'aide en bas.
3. Fais une course jusqu'à l'arrivée : le podium 3D seul, le tableau des temps à gauche.
