# Fiche de test – Version v2-22a (vague du bateau plus près)

Version du 09.12.2026. Fichiers : `index.html` (le jeu, pour Maël) et `index-test-lac-ouvert.html` (pour tester), ou `foil-racer-v2-22a.zip`. À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait jusqu'à la v2-21h.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-22a Vague du bateau plus près – 09.12.2026 »**.

## Tes demandes du 09.12 → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| « On garde les bateaux, mais la vague doit être plus proche du bateau, derrière, à attraper » (carte : tous les bateaux) | Fait : la navette de Bora Bora et le bateau de ski nautique du lac longent maintenant le parcours à 6 m au lieu de 12 m. Leur 1re vague croise le parcours ≈ 17 m derrière eux au lieu de ≈ 34 m |
| Annecy, le nouvel ordre des coupes, les obstacles d'Annecy, le grèbe huppé | Pas encore : ce sont les v2-22b à v2-22d (voir plus bas) |

## Ce qui change dans le vol

Rien dans la glisse elle-même. Seul l'endroit où passe le bateau change : sa vague arrive plus près derrière lui, tu le vois juste devant toi quand tu la surfes.

| Course (robot, 6 courses) | Avant | Après |
|---|---|---|
| Course 1 du lagon : ton temps | 68,3 s | 67,6 s |
| Lac 1 : ton temps | 70,9 s | 71,1 s |

Les médailles ne bougent pas. Les adversaires profitent aussi de la vague plus proche : en course 1, le robot finit un peu plus près d'eux qu'avant. Je règle à nouveau tous les adversaires dans la v2-22d, avec le nouvel ordre des coupes (lac le plus facile, Annecy + 3 %, Bora Bora + 6 %).

Le wakeboarder du lac s'écarte un peu moins (± 2,5 m au lieu de ± 3,5 m) : il reste loin du parcours.

## Image avant / après

`comparaison-v2-22a.png`, avec la caméra du jeu, course 1, aux mêmes secondes (15 s et 17 s) : à gauche avant, à droite après. Après, le bateau est juste devant toi.

## Le test (3 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index.html` dans Chrome | « v2-22a » en bas de l'accueil |
| 2 | Joue la course 1 du lagon. Au message « Un gros bateau va longer la ligne droite », pompe pour le suivre | La vague arrive juste derrière le bateau, à une quinzaine de mètres |
| 3 | Quand une vague te pousse, arrête de pomper | « Tu surfes le sillage du bateau » ; tes jambes se reposent |

## La mesure de 30 s (à ton retour, toujours attendue)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index-test-lac-ouvert.html` dans Chrome, plein écran (F11) | « v2-22a » en bas de l'accueil |
| 2 | Lance la course 1 du lagon, touche **I**, ne touche plus au clavier pendant 30 s | « Mesure sur 30 s » |
| 3 | Envoie-moi la photo du panneau | Il faut au moins 58 images par seconde et une carte graphique à 12 ms au plus |

Le dessin du lagon est le même qu'à la v2-21g et à la v2-21h : la mesure vaut pour les trois.

Dans ce fichier de test seulement, la course libre propose aussi « Port du Léman (aperçu) » : c'est le chantier du port, avant qu'il devienne Annecy. Ne t'en occupe pas, il va changer.

## Ce qui vient ensuite (sans attendre ton OK, comme convenu)

| Version | Sujet |
|---|---|
| v2-22b | Le port d'Annecy, le lieu : eau turquoise, pontons en bois à poteaux blancs, falaises calcaires, vieille ville colorée ; le clapot et les 2 bateaux (canot vernis, bateau de promenade) |
| v2-22c | Les 3 courses d'Annecy : cygnes, mouettes, bouées d'amarrage, grèbe huppé qui plonge ; course 3 au coucher du soleil |
| v2-22d | La carrière dans le nouvel ordre : Lac de montagne – Coupe du club (entraînement au lac), Port d'Annecy – Coupe d'Europe (+ 3 %), Lagon de Bora Bora – Coupe du monde (+ 6 %), « Champion du monde ! » à la fin |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Caméra du jeu, avant / après, course 1 | Le bateau est juste devant le coureur qui surfe sa vague |
| Robot, course 1 et lac 1 (6 courses chacune) | Temps dans le tableau ci-dessus ; le robot n'a jamais touché le bateau |
| Le jeu de Maël (`index.html`) ne montre pas le chantier du port | Vérifié : la course libre a les mêmes courses qu'en v2-21h |
