# Fiche – Foil Racer, version v2-45b

Version du 16.12.2026. En bas à droite de l'accueil : **« V2-45b Lumière et météo par course – 16.12.2026 »**. Contient la v2-45a (deux courses par lieu) et les v2-44a à v2-44c (plus belle image sur PC, Qualité de l'image dans Options).

## Ta demande → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| « Change aussi l'ensoleillement et la météo d'une course à l'autre » | Fait (D5) : les 6 courses ont chacune leur lumière et leur météo (tableau ci-dessous). 2 lumières nouvelles (matin, midi), 3 météos nouvelles (vent du lac, brise du soir, grosse houle) |
| Bateaux à des endroits variés, vagues de tailles différentes | Endroits : faits dans la v2-45a. **Tailles des vagues : dans la v2-45c**, la suivante |
| Vol inchangé là où la météo ne change pas la glisse | Fait : robot identique au centième sur lac 1, lac 2, Annecy 2 et Bora Bora 1 (le vent et la brise ne poussent pas, comme avant) |

## Les 6 courses

| Course | Lumière | Météo | Effet sur la course |
|---|---|---|---|
| Lac 1 | **Matin** (nouveau) : soleil bas et doré, brume légère | Calme | aucun |
| Lac 2 | **Midi** (nouveau) : soleil haut, ciel bleu franc | **Vent** (nouveau au lac) : rides, moutons blancs, drapeaux | aucun : le vent ne pousse pas |
| Annecy 1 | Jour | Clapot | aucun |
| Annecy 2 | Coucher de soleil | **Brise du soir** (nouveau) : l'eau frise un peu | aucun |
| Bora Bora 1 | Fin d'après-midi | Houle | aucun |
| Bora Bora 2 | Crépuscule | **Grosse houle** (nouveau) + vagues à mousse | vagues plus hautes qui portent plus longtemps : le robot va 4 % plus vite (1:19 au lieu de 1:23) |

– Bora Bora 2 re-réglé au robot pour garder la même difficulté : adversaires × 1 au lieu de × 0,975, médailles 1:20 / 1:30 / 1:40 (avant 1:24 / 1:34 / 1:45). Le classement mondial suit (temps de référence 80 s).
– Course libre : la météo tirée au hasard peut maintenant donner la grosse houle ; le vent du lac et la brise du soir restent propres à leur course.

## Comment tester (5 minutes)

1. Ouvre `index-test-lac-ouvert.html` dans Chrome (tous les lieux ouverts).
2. **Jouer → Lac – course 1** : soleil bas devant toi, reflet doré sur l'eau, brume légère sur les montagnes.
3. **Lac – course 2** : soleil haut, eau ridée avec des moutons blancs, drapeaux qui claquent.
4. **Annecy – course 2** : coucher de soleil, l'eau frise un peu.
5. **Bora Bora – course 2** : crépuscule, vagues nettement plus hautes ; sur une vague, la planche file sans pomper.
6. Entre deux courses, vérifie qu'Annecy 1 a bien la même lumière qu'avant (elle n'a pas changé).

## Aperçu

– `apercu-avant-apres.jpg` : les 6 courses avec la caméra du jeu, à 6 s du départ, avant (v2-45a, à gauche) et après (à droite).
