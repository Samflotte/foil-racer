# Fiche – Foil Racer, version v2-45a

Version du 16.12.2026. En bas à droite de l'accueil : **« V2-45a Deux courses par lieu – 16.12.2026 »**. Contient la v2-44a (même image, moins de travail pour la carte graphique) et la v2-43c (classement mondial).

## Ta demande → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| « Deux courses et pas trois courses par map » | Fait : lac, Annecy et Bora Bora ont chacun 2 courses (course libre, Coupes, classement mondial) |
| « Chaque course a un parcours différent de bouées » | Fait : 6 formes différentes (`apercu-parcours.png`). Gardées : la boucle du lac (course 1) et la boucle du gros bateau (Bora Bora 1). Nouvelles : la double banane (lac 2), le tour du quai (Annecy 1), l'escargot (Annecy 2), le grand triangle vers la passe (Bora Bora 2) |
| « Être dans les trois premiers des deux courses de chaque map pour accéder à la map suivante » | Fait (D2) : chaque course finie dans les 3 premiers est cochée ✔ pour toujours, en carrière comme en course libre. Les 2 cochées = le lieu suivant s'ouvre. La Coupe (2 courses à points, trophée) reste, mais n'ouvre plus rien |
| Bateaux à des endroits variés, vagues de tailles différentes | Endroits : fait ici, parce que les nouveaux parcours en avaient besoin (lac 2 : 2e aller ; Annecy 1 : grande ligne droite puis remontée vers le quai ; Annecy 2 : 1er bord puis bord du fond ; Bora Bora 2 : retour en biais). **Tailles des vagues : dans la v2-45c** |
| Ensoleillement et météo différents d'une course à l'autre | **Dans la v2-45b**. Ici, la course 2 de chaque lieu garde la lumière et la météo de l'ancienne course 3 (Annecy au coucher, Bora Bora au crépuscule) |
| D3 : sauvegardes | Fait : lieux et courses déjà ouverts gardés ; **étoiles déjà gagnées gardées** (même celles des courses 3 qui n'existent plus : le garage ne se referme pas) ; records et médailles des 4 nouveaux parcours remis à zéro ; Coupes en cours remises à zéro |
| D4 : classement en ligne | Fait : 7 courses, saison 2 (tout repart à zéro). La page `/admin` aussi |
| Vol inchangé | Fait : robot identique au centième sur les 2 parcours gardés (lac 1 et Bora Bora 1) |

## Les nouveaux parcours (robot sans faute, 24 courses)

| Course | Forme | Longueur | Bouées | Robot | Or / argent / bronze |
|---|---|---|---|---|---|
| Lac 2 | double banane : 2 allers-retours, 4 épingles | 416 m | 8 | 1:21 | 1:22 / 1:32 / 1:43 |
| Annecy 1 | tour du quai, devant la vieille ville | 433 m | 7 | 1:16 | 1:17 / 1:26 / 1:36 |
| Annecy 2 | escargot : grand tour, puis petit tour dedans | 462 m | 9 | 1:27 | 1:28 / 1:39 / 1:50 |
| Bora Bora 2 | grand triangle vers la passe du récif | 464 m | 5 | 1:23 | 1:24 / 1:34 / 1:45 |

– Adversaires réglés au robot pour garder le même écart qu'avant à cette place de la Coupe (la finale d'un lieu reste la plus dure).
– Obstacles replacés là où l'on va tout droit (jamais juste à la sortie d'une épingle), à peu près aussi nombreux qu'avant.

## Comment tester (5 minutes)

1. Ouvre `index.html` dans Chrome (ou le site, une fois mis à jour).
2. **Jouer → Course** : la liste n'a plus que 7 courses. Un ✔ apparaît à côté d'une course finie dans les 3 premiers.
3. Joue **Lac – course 2** : vérifie la double banane (on file vers le large, épingle, retour vers le ponton, puis un 2e aller-retour plus à l'est).
4. **Carrière** : à droite du lac, « ✔ 1/2 » ou « ✔ 2/2 ». En bas, « Dans les 3 premiers : course 1 ✔, course 2 · ».
5. Finis la course qui manque dans les 3 premiers : au podium, « Port d'Annecy ouvert : tu as fini dans les 3 premiers des 2 courses ! ».
6. `index-test-lac-ouvert.html` ouvre tous les lieux pour essayer Annecy et Bora Bora tout de suite.

## Aperçus

– `apercu-parcours.png` : les 6 parcours vus du ciel.
– `apercu-camera-du-jeu.jpg` : les 4 nouveaux parcours avec la caméra du jeu, à 4 s et à 30 s.
– `apercu-ecrans.jpg` : carrière, Coupe du club, course libre, podium avec « Port d'Annecy ouvert ».
