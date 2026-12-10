# Fiche de test – Version v2-27 (des bruitages à la place de la musique)

Version du 10.12.2026. Fichiers : `index.html` (le jeu, pour Maël) et `index-test-lac-ouvert.html` (pour tester : tout ouvert), ou `foil-racer-v2-27.zip`. À ouvrir dans **Chrome**, **avec le son allumé**. Elle contient tout ce qu'il y avait jusqu'à la v2-26a.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-27 Des bruitages à la place de la musique – 10.12.2026 »**.

## Ta demande → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| Supprimer la musique | Fait : plus aucune musique, ni dans les menus ni en course (c'était la petite musique des îles de la V1) |
| Sons du saut du ponton | Fait : pas sur le bois pendant la course d'élan, appel du saut, planche qui claque sur l'eau (toi et les adversaires) |
| Sons des pompes | Fait : un « fouff » d'eau et un petit coup sourd à chaque coup, plus faibles quand les jambes sont lourdes ; la planche qui tape si tu pompes trop vite ; des gerbes au départ en eau profonde |
| Bruit des vagues | Fait : ressac au loin (fort à Bora Bora à cause du récif, faible au lac), petits « flocs » de clapot (plus au port et par vent), souffle d'eau quand tu es sur une vague, coup de vague quand le sillage d'un bateau t'attrape |
| Oiseaux, s'il y en a | Fait là où il y en a : mouettes, cygnes (ils sifflent si tu passes tout près) et grèbe huppé (« plop » quand il plonge et ressort) à Annecy ; cygnes et canards au lac. Pas d'oiseaux à Bora Bora (il n'y en a pas dans le jeu) |
| Passage du bateau | Fait : le moteur s'entend de loin, sourd puis plus clair en approchant, avec le bruit de l'étrave ; il passe de gauche à droite et baisse d'un ton en s'éloignant (comme un vrai bateau). Le klaxon d'annonce reste |
| Chutes dans l'eau | Fait : ton « plouf » est plus riche (choc, bulles, gouttes qui retombent) ; les chutes des adversaires s'entendent aussi quand ils sont près |

Les bruits des autres (adversaires, oiseaux, bateaux) viennent de leur place : plus faibles de loin, à gauche ou à droite. M coupe toujours tout le son. Tous les volumes sont dans `CONFIG.son`.

**Le jeu ne change pas** : le robot fait exactement les mêmes temps qu'en v2-26a (Bora Bora 1, 2, 3, lac 1, Annecy 1 et 3). L'image est la même au pixel près (`comparaison-v2-27.png`, caméra du jeu, Annecy course 1 à 12 s : v2-26a à gauche, v2-27 à droite).

## À écouter avant de jouer (je ne peux pas écouter moi-même)

Dans le dossier `ecoute/`, des enregistrements faits par le jeu lui-même :

| Fichier | Ce qu'on entend |
|---|---|
| `1-chaque-bruit-seul.mp3` | Chaque bruit seul, toutes les 1,8 s : pas, appel, claque, pompe, pompe trop vite, gerbes en eau profonde, coup de vague, plouf, clapot, mouette, canard, cygne, sifflement du cygne, grèbe, plop |
| `2-course-lac.mp3` | Une course au lac jouée par le robot (bateau de ski, canards, cygnes) |
| `3-course-annecy.mp3` | Une course à Annecy (2 bateaux, mouettes, cygnes, grèbe) |
| `4-course-bora-bora-avec-chute.mp3` | La course 1 de Bora Bora, avec une chute exprès à 25 s |

## Le test (5 minutes)

| N° | Fais ceci | Tu dois entendre |
|---|---|---|
| 1 | Ouvre `index-test-lac-ouvert.html`, appuie sur une touche | Pas de musique ; le ressac doux et quelques flocs d'eau |
| 2 | Course libre → lac → course 1 ; au « partez », Entrée | Tes pas sur le ponton, l'appel, la planche qui claque ; ceux des adversaires à côté |
| 3 | Pompe 2-3 coups, puis laisse glisser | Un « fouff » à chaque coup |
| 4 | Approche les canards et les cygnes | Les « coin-coin » ; le cygne siffle si tu passes tout près |
| 5 | Le bateau de ski | Le moteur de loin, plus fort quand il passe, puis plus grave quand il s'en va ; le coup de vague quand son sillage t'attrape |
| 6 | Annecy – course 1 | Les mouettes, le grèbe qui fait « plop » ; 2 bateaux |
| 7 | Arrête de pomper jusqu'à tomber | Le plouf, les bulles, les gouttes |
| 8 | Appuie sur M | Tout se tait ; M encore : tout revient |

Si un bruit est trop fort, trop faible ou moche, dis-moi lequel : je le règle (ou je l'enlève).
