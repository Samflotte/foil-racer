# Fiche de test – Version v2-22b (le port d'Annecy, le lieu)

Version du 09.12.2026. Fichiers : `index.html` (le jeu, pour Maël) et `index-test-lac-ouvert.html` (pour tester), ou `foil-racer-v2-22b.zip`. À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait jusqu'à la v2-22a.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-22b Port d'Annecy (le lieu) – 09.12.2026 »**.

## Tes demandes du 09.12 → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| « La carte du port doit être à Annecy » | Fait : le port du Léman est devenu un port inspiré d'Annecy (inventé, rien n'est copié de ta photo) |
| Pas de jet d'eau | Fait : enlevé |
| Eau turquoise très claire | Fait |
| Pontons en bois à poteaux blancs | Fait : 6 pontons le long de la rive, solides (on tombe si on les touche) |
| Falaises calcaires et forêts | Fait : forêts en bas, une ceinture de falaises grises plus haut, neige sur les sommets |
| Vieille ville basse et colorée, toits pentus | Fait : maisons de 3-4 étages, façades colorées, volets, toits à 2 pans ; hameaux dans les collines |
| Garder le clapot et les 2 bateaux inventés | Fait : clapot (petites vagues serrées qui aident un peu), canot en bois vernis et bateau de promenade ; leur vague se surfe |
| Les obstacles d'Annecy (cygnes, mouettes, bouées d'amarrage, grèbe huppé) | Pas encore : v2-22c |
| Coupe d'Europe, nouvel ordre de la carrière | Pas encore : v2-22d |

## Ce qui change dans le vol

Rien. Le lagon de Bora Bora et le lac de montagne sont identiques à la v2-22a : le robot a fait les mêmes temps, au centième près, sur la course 1, la course 3 et le lac 1 (3 courses chacune).

Annecy n'est pas encore dans le jeu de Maël : seulement dans le fichier de test, en course libre, « Port d'Annecy (aperçu) ». C'est un tracé d'essai, sans obstacles ni médailles.

## Image avant / après

`comparaison-v2-22b.png`, 3D seule (sans l'affichage) : à gauche le port du Léman de la v2-22a, à droite Annecy. De haut en bas : la caméra du jeu au départ, la vue vers l'est (montagnes), la rive, la ville.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index-test-lac-ouvert.html` dans Chrome | « v2-22b » en bas de l'accueil |
| 2 | Course libre → « Port d'Annecy (aperçu) » → Partir ! | Eau turquoise, montagnes avec forêts et falaises grises, vieille ville colorée au loin |
| 3 | Au message « Un canot en bois va longer la ligne droite », pompe pour le suivre | Le canot passe juste devant ; sa vague te porte : « Tu surfes le sillage du bateau » |
| 4 | Plus loin, le bateau de promenade (blanc, bande bleue) | Même chose avec sa vague |
| 5 | Regarde l'eau | Petites vagues serrées dans tous les sens (le clapot) |

## La mesure de 30 s (à ton retour)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index-test-lac-ouvert.html` dans Chrome, plein écran (F11) | « v2-22b » en bas de l'accueil |
| 2 | Lance la course 1 du lagon, touche **I**, ne touche plus au clavier pendant 30 s. Envoie-moi la photo du panneau | Au moins 58 images par seconde et une carte graphique à 12 ms au plus |
| 3 | Pareil avec « Port d'Annecy (aperçu) » | Pareil |

## Ce qui vient ensuite (sans attendre ton OK, comme convenu)

| Version | Sujet |
|---|---|
| v2-22c | Les 3 courses d'Annecy : cygnes, mouettes, bouées d'amarrage, grèbe huppé qui plonge ; course 3 au coucher du soleil |
| v2-22d | La carrière dans le nouvel ordre : Lac de montagne – Coupe du club (entraînement au lac), Port d'Annecy – Coupe d'Europe (+ 3 %), Lagon de Bora Bora – Coupe du monde (+ 6 %), « Champion du monde ! » à la fin |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Robot, course 1, course 3 et lac 1, v2-22a contre v2-22b | Temps identiques (joueur et adversaires) |
| Caméra du jeu, Annecy, les 2 bateaux | Le robot surfe la vague du canot (≈ 12 s) et celle du bateau de promenade (≈ 9 s) |
| Le jeu de Maël (`index.html`) ne montre pas Annecy | Vérifié : la course libre a les mêmes courses qu'en v2-22a |
