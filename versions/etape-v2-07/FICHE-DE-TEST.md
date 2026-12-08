# Fiche de test – Version v2-07 (météo)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-07.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-06.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-07 météo – 08.12.2026 »**.

**Attention : tes records et tes médailles repartent à zéro** (une seule fois, comme prévu en R3, à la fin du bloc B). Les courses débloquées restent débloquées.

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| Idée 15 : 3 temps, calme (eau lisse), houle (plus de vagues), vent (petites rides, drapeaux) | Fait |
| R13 : entraînement calme | Fait. La houle est 3 fois plus petite, il n'y a pas de vague prenable : il faut pomper |
| R13 : course 1 houle | Fait. C'est la houle d'avant : la course 1 ne change pas |
| R13 : course 2 vent, Q7 : visuel seulement | Fait. L'eau ride plus, des moutons blancs apparaissent, les drapeaux de l'arrivée claquent, les cocotiers bougent plus. Le vent ne pousse pas : le vol est le même qu'avant |
| R13 : course 3 calme au coucher du soleil, course libre au hasard | Pas encore : ces courses n'existent pas. La course 3 arrive en v2-10 (son coucher de soleil en v2-16), la course libre avec la carrière en v2-12. La météo de chaque course est déjà un réglage (`CONFIG.meteo.parCourse`) |
| R14 : temps des médailles selon la météo | Fait : chaque course a sa météo, donc ses temps. Entraînement (calme) : **45 / 50 / 56 s** au lieu de 44 / 49 / 55 |
| R3 : records et médailles remis à zéro une fois, à la fin du bloc B | Fait |
| La météo affichée | Dans le choix de la course (« Météo : Calme. Eau presque lisse… ») et au ponton avant le départ |

## Ce qui change dans le vol

– **Entraînement : le vol change** (eau calme). Le robot met 45,1 s au lieu de 43,6 s et pompe un peu plus (49 coups au lieu de 46).
– **Courses 1 et 2 : rien ne change.** Vérifié : 12 courses du robot sur 12, mêmes temps au centième que la v2-06, pour toi et les adversaires.
– En coupant la météo (`CONFIG.meteo.actif = false`), l'entraînement redevient exactement celui de la v2-06 (12 sur 12).

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Choix de la course : regarde l'entraînement, la course 1 et la course 2 | « Météo : Calme », « Houle », « Vent », avec une phrase |
| 2 | Lance l'entraînement | Eau presque lisse, drapeaux de l'arrivée qui pendent un peu. Il faut pomper plus |
| 3 | Lance la course 2 | Eau plus ridée, taches d'écume blanches, drapeaux qui claquent, cocotiers qui bougent plus |
| 4 | Regarde tes records et médailles | Remis à zéro, tes courses restent débloquées |
| 5 | Dis-moi | Le calme et le vent se voient-ils assez ? Les moutons sont-ils jolis ou faux ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Courses 1 et 2 | Identiques à la v2-06 au centième (12 courses chacune) |
| Entraînement | Voir plus haut |
| Sauvegarde | Une ancienne sauvegarde perd records et médailles une fois, garde les courses débloquées ; la suivante ne perd plus rien |
| Images avec la caméra du jeu (`comparaison-v2-07.png`) | Entraînement à 20 s et course 2 à 30 s, avant / après. Les drapeaux ne sont pas dans ces images (ils sont à l'arrivée) |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | La fluidité sur ton PC : les moutons ajoutent un petit calcul à l'eau en course 2. Pas de mesure demandée pour cette version (R5), mais dis-moi si la course 2 saccade |

## Réglages

– `CONFIG.meteo` : `actif`, `parCourse` (météo de chaque course), `types` : `calme`, `houle`, `vent`, chacun avec `nom`, `texte`, `houle` (hauteur de la houle, 1 = normale), `rides`, `moutons`, `vent` (drapeaux et cocotiers).
– `CONFIG.houlePrenable.houleMini` 0,6 : en dessous de 60 % de la houle, pas de vague prenable.
– Les temps des médailles sont dans `CONFIG.medailles.temps`.
