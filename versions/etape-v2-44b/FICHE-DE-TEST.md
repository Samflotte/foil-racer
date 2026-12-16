# Fiche – Foil Racer, version v2-44b

Version du 16.12.2026. En bas à droite de l'accueil : **« V2-44b Fond du lagon préparé – 16.12.2026 »**. Elle vient après la v2-44c et la contient (Qualité dans Options), ainsi que la v2-45a (deux courses par lieu) et la v2-44a. Fichiers : `index.html` (le jeu), `index-test-lac-ouvert.html` (tout ouvert + banc d'essai, touche B), ou `foil-racer-v2-44b.zip`. À ouvrir dans **Chrome**.

## Ta demande → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| Q3 : la profondeur du lagon préparée au chargement, si aucune différence ne se voit | Fait : images comparées à la caméra du jeu, aucun point ne change de plus de 1 sur 255 |
| Q2 : les rides fines | Pas encore : ton banc dit qu'elles coûtent 0,4 à 0,9 ms, et le lagon dépasse encore la limite. J'attends ta mesure de 30 s |

## Ce qui change

– **La profondeur du lagon** (bancs de sable, motus, chenal, barrière) était recalculée 2 fois par point de l'eau à chaque image. Maintenant, elle est calculée **une seule fois au chargement**, dans une image de 3,9 × 2,6 km (un point tous les 2 m), puis simplement lue. D'après ton banc, ça peut gagner jusqu'à **1,6 ms au lagon**.
– Bora Bora seulement, sur PC (Beau et Ultra). Le lac et Annecy n'avaient pas ce calcul lourd. Sur téléphone et tablette, rien ne change.
– Image avant/après : `apercu-avant-apres.png` (identique à l'œil). Le vol ne change pas : le robot fait exactement les mêmes temps.

## Ce que tu fais (1 minute)

1. Ouvre `foil-racer-v2-44b-test.html` dans Chrome, puis appuie sur **F11**.
2. Clique sur « Jouer », choisis **« Bora Bora – course 1 »**, puis Partir !
3. Pars du ponton et joue normalement. Après quelques secondes, appuie sur **I** : la mesure commence.
4. Continue de jouer **30 secondes sans quitter la fenêtre**.
5. Quand le panneau affiche « Mesure sur 30 s : … », prends une photo de l'écran et envoie-la-moi.

C'est bon si la moyenne est d'au moins **58 images/s** et la carte graphique d'au plus **12 ms**. Je regarde aussi la « finesse d'image » : à 100 %, l'image est la plus nette.

## Ensuite

– Si la finesse reste à 100 % au lagon, j'ajoute les rides fines.
– Sinon, je te demanderai de choisir entre les rides fines (un peu moins net au lagon) et l'image la plus nette.
