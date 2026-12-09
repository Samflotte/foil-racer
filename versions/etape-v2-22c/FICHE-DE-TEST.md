# Fiche de test – Version v2-22c (les courses d'Annecy)

Version du 09.12.2026. Fichiers : `index.html` (le jeu, pour Maël) et `index-test-lac-ouvert.html` (pour tester), ou `foil-racer-v2-22c.zip`. À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait jusqu'à la v2-22b.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-22c Les courses d'Annecy – 09.12.2026 »**.

## Tes demandes du 09.12 → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| Obstacles d'Annecy : cygnes, mouettes, bouées d'amarrage | Fait : cygnes qui nagent, mouettes posées sur l'eau qui dérivent, bouées d'amarrage blanches qui ne bougent pas |
| Le grèbe huppé (ta photo), qui plonge et ressort plus loin | Fait : il nage 6 s, plonge (on passe au-dessus sans le toucher), nage vite sous l'eau pendant 3 s et ressort ≈ 5 m plus loin |
| « Coucher de soleil sera pour la Coupe d'Annecy » | Fait : la course 3 d'Annecy est au coucher du soleil. J'ai compris « la course 3 », comme au lagon. Dis-moi si tu voulais les 3 courses |
| Top 3 d'une course = la suivante s'ouvre | Fait pour Annecy : top 3 de la course 1 ouvre la course 2, et ainsi de suite |
| Coupe d'Europe, nouvel ordre de la carrière, « Champion du monde ! » | Pas encore : v2-22d |

## Les 3 courses

| Course | Tracé | Météo | Obstacles |
|---|---|---|---|
| Annecy – course 1 | Le tour du port vers le sud-ouest, 8 bouées, ≈ 400 m | Clapot | 8 bouées d'amarrage, 6 mouettes, 5 cygnes, 4 grèbes |
| Annecy – course 2 | En spirale, avec un virage en épingle, ≈ 428 m | Clapot | 10, 8, 6, 6 |
| Annecy – course 3 | La plus longue, ≈ 464 m | Calme, au coucher du soleil | 12, 9, 7, 8 |

Dans chaque course, le canot en bois longe la ligne droite bouée 1 → 2, puis le bateau de promenade longe le tronçon bouée 4 → 5. Leur vague se surfe.

Médailles (or / argent / bronze, aile Course) : course 1 1:12 / 1:21 / 1:30 ; course 2 1:15 / 1:24 / 1:34 ; course 3 1:22 / 1:32 / 1:42. L'or = le temps du robot sans faute.

## Ce qui change dans le vol

Rien. Le lagon et le lac sont identiques à la v2-22b : mêmes temps au robot, et mêmes images au pixel près (course 3 du lagon au coucher, lac 1).

Annecy n'est toujours pas dans le jeu de Maël : seulement dans le fichier de test, en course libre. La carrière l'ouvrira dans la v2-22d. Les adversaires d'Annecy sont réglés comme ceux du lac pour l'instant ; je règle tout le monde à nouveau dans la v2-22d (lac le plus facile, Annecy + 3 %, Bora Bora + 6 %).

## Image avant / après

`comparaison-v2-22c.png`, caméra du jeu, aux mêmes secondes (12 s et 25 s) : à gauche l'aperçu de la v2-22b (sans obstacles), à droite la course 1 d'Annecy (un cygne, une bouée d'amarrage, le bateau de promenade). En bas : la course 3 au coucher du soleil (bouée d'amarrage, mouette).

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index-test-lac-ouvert.html` dans Chrome | « v2-22c » en bas de l'accueil |
| 2 | Course libre → « Annecy – course 1 » → Partir ! | Bouées d'amarrage blanches à bande bleue, mouettes à tête brune, cygnes, grèbes |
| 3 | Approche un grèbe et regarde-le quelques secondes | Il pique du nez, disparaît, puis ressort plus loin avec un petit remous |
| 4 | Fonce sur une bouée d'amarrage sans sauter | Chute : « Tu as heurté une bouée d'amarrage » |
| 5 | Course libre → « Annecy – course 3 » | Lumière dorée du coucher de soleil sur les montagnes |

## La mesure de 30 s (à ton retour)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index-test-lac-ouvert.html` dans Chrome, plein écran (F11) | « v2-22c » en bas de l'accueil |
| 2 | Lance la course 1 du lagon, touche **I**, ne touche plus au clavier pendant 30 s. Envoie-moi la photo du panneau | Au moins 58 images par seconde et une carte graphique à 12 ms au plus |
| 3 | Pareil avec « Annecy – course 1 » | Pareil |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Robot, course 1, course 3 et lac 1 | Temps identiques à la v2-22b |
| Images lagon (course 3 au coucher) et lac 1 | Identiques au pixel près à la v2-22b |
| Robot, Annecy (3 à 9 courses chacune) | Course 1 ≈ 71,6 s, course 2 ≈ 75 s, course 3 ≈ 81,7 s. Écart avec le meilleur adversaire : + 0,7 s, + 2,8 s, + 0,7 s |
| Bouée d'amarrage que le robot touchait 2 fois sur 3 en course 2 (juste après le virage de la bouée 2) | Déplacée plus tôt sur le tronçon |
| Le jeu de Maël (`index.html`) ne montre pas Annecy | Vérifié : la course libre a les mêmes courses qu'en v2-22b |
