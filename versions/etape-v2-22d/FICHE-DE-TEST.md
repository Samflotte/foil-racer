# Fiche de test – Version v2-22d (la carrière dans le nouvel ordre)

Version du 09.12.2026. Fichiers : `index.html` (le jeu, pour Maël) et `index-test-lac-ouvert.html` (pour tester : toutes les étapes et toutes les courses ouvertes), ou `foil-racer-v2-22d.zip`. À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait jusqu'à la v2-22c.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-22d La carrière dans le nouvel ordre – 09.12.2026 »**.

## Tes demandes du 09.12 → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| 1. Lac de montagne – Coupe du club, le plus facile, l'entraînement au lac | Fait : l'entraînement se fait au lac (bois flotté, cygnes, canards, bateau de ski nautique). Les adversaires du lac sont 3 % plus lents qu'avant |
| 2. Port d'Annecy – Coupe d'Europe (+ 3 %) | Fait : ses 3 courses (v2-22c), dans la carrière |
| 3. Lagon de Bora Bora – Coupe du monde (+ 6 % en carrière), la finale | Fait : dans la Coupe du monde, les adversaires vont 6 % plus vite. En course libre, Bora Bora reste comme avant |
| Top 3 au général d'une coupe = la suivante s'ouvre | Fait |
| Course libre : les courses d'un lieu s'ouvrent quand le lieu est ouvert en carrière, puis top 3 = la course suivante. Entraînement toujours ouvert | Fait. Le lac : course 1 ouverte dès que l'entraînement est fini |
| Garder ce que Maël a déjà gagné ; la carrière repart à la 1re étape | Fait : médailles, records, étoiles et courses déjà ouvertes gardés. La carrière repart au lac |
| Fin de carrière : coupe + « Champion du monde ! » + confettis | Fait : quand tu gagnes la Coupe du monde (« Championne du monde ! » pour une fille) |
| Coucher de soleil : Coupe d'Annecy | Fait en v2-22c (course 3 d'Annecy). Bora Bora course 3 garde le sien ; pas de coucher au lac |

Les courses du lagon s'appellent maintenant « Bora Bora – course 1, 2, 3 », comme « Lac – » et « Annecy – ». Sur la carte de la carrière, l'ordre est : lac à gauche, Annecy au milieu (sans jet d'eau), Bora Bora à droite.

## Ce qui change dans le vol

Rien dans la glisse. Ce qui change :

| Quoi | Avant | Après |
|---|---|---|
| Entraînement | Au lagon (noix, tortues, raies) | Au lac (bois flotté, cygnes, canards, aux mêmes endroits) ; médailles inchangées (robot 45,8 s au lieu de 45,3-46) |
| Adversaires du lac | Lagon + 3 % | − 3 % : le niveau du lagon |
| Adversaires de Bora Bora | — | + 6 % dans la Coupe du monde seulement |

**Attention, la Coupe du monde est dure.** Avec + 6 %, le robot sans faute finit 3e : il perd de 3 à 5 s en course 1 et de 4 à 10 s en course 3 contre les 2 plus rapides. Un top 3 au général reste jouable, mais pour gagner il faut mieux que le robot (ou que les rivaux tombent). Maël peut jouer en niveau Découverte, où les adversaires sont plus lents. Si c'est trop dur, dis-le-moi et je baisse à + 3 %.

Robot (3 courses chacune) :

| Course | Ton temps | Écart avec le meilleur adversaire |
|---|---|---|
| Lac 1 / 2 / 3 | 71,7 / 77,5 / 83,3 s | − 1,5 / + 2,1 / + 3,5 s |
| Annecy 1 / 2 / 3 (v2-22c) | 71,6 / 75 / 81,7 s | + 0,7 / + 2,8 / + 0,7 s |
| Bora Bora 1 / 3, Coupe du monde | 68 / 82,9 s | + 4 / + 7,9 s |

## Image avant / après

`comparaison-v2-22d.png` : en haut, l'entraînement avec la caméra du jeu, aux mêmes secondes (8 s et 20 s), au lagon (avant) puis au lac (après). En bas : la carte de la carrière dans le nouvel ordre, et le podium du champion du monde avec les confettis.

## Le test (10 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index.html` dans Chrome (avec ta sauvegarde) | « v2-22d » en bas de l'accueil ; tes étoiles du garage sont toujours là |
| 2 | Carrière | La carte : Lac de montagne (Coupe du club, « à jouer »), Port d'Annecy (Coupe d'Europe, fermé), Lagon de Bora Bora (Coupe du monde, fermé) |
| 3 | Course libre → Entraînement | Il se fait au lac |
| 4 | Course libre, regarde la liste des courses | Entraînement, Lac 1-3, Annecy 1-3, Bora Bora 1-3 ; tes courses déjà ouvertes à Bora Bora le restent |
| 5 | Pour voir la fin : ouvre `index-test-lac-ouvert.html`, Carrière → Lagon de Bora Bora, et gagne la Coupe du monde | « Champion du monde ! », la coupe et les confettis |

## La mesure de 30 s (à ton retour)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index-test-lac-ouvert.html` dans Chrome, plein écran (F11) | « v2-22d » en bas de l'accueil |
| 2 | Course libre → « Bora Bora – course 1 », touche **I**, ne touche plus au clavier pendant 30 s. Envoie-moi la photo du panneau | Au moins 58 images par seconde et une carte graphique à 12 ms au plus |
| 3 | Pareil avec « Annecy – course 1 » | Pareil |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Sauvegarde neuve | Seul l'entraînement est ouvert ; la carrière s'ouvre à la fin de l'entraînement |
| Sauvegarde comme celle de Maël (Bora Bora 1-3 ouvertes, ancienne Coupe du club) | Bora Bora 1-3 restent ouvertes, Lac 1 ouvert, médailles gardées, carrière au lac |
| Bora Bora en course libre | Mêmes temps au robot que la v2-22c (joueur et adversaires) |
| Coupe du monde gagnée | « Champion du monde ! », coupe, confettis (image) |
