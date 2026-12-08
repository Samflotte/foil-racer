# Fiche de test – Version v2-01 (médailles)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-01.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans la 1v (résolution auto, Plouf léger).

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-01 médailles – 08.12.2026 »**.

## Ce que le plan demandait → ce qui est fait

| Demande (plan V2, v2-01, et ta reco Q3 « au temps ») | Fait ? |
|---|---|
| 3 temps à battre (or, argent, bronze) | Fait. Un trio par course : entraînement, course 1, course 2 |
| Affichés avant le départ | Fait. Au ponton, pendant le compte à rebours : « Temps à battre : ● 1:08 ● 1:16 ● 1:25 ». Aussi dans « Choisis ta course » |
| Médaille au podium | Fait. À l'arrivée (« ● Médaille d'or ») et au podium, avec le temps qu'il faut pour la médaille suivante. Sans médaille : le temps du bronze et ce qu'il te manquait |
| Médailles gardées dans la sauvegarde | Fait. On garde la meilleure par course ; elle s'affiche à côté du nom de la course |
| Le vol ne change pas | Vérifié : 6 courses du robot (2 par course). Mêmes temps au centième pour toi et pour les adversaires |

## Les temps à battre (aile Course 1350)

| Course | Or | Argent | Bronze | Robot sans faute |
|---|---|---|---|---|
| Entraînement | 0:44 | 0:49 | 0:55 | 42 à 44 s |
| Course 1 | 1:08 | 1:16 | 1:25 | 66 à 68 s |
| Course 2 | 1:15 | 1:24 | 1:34 | 72 à 76 s |

– L'or, c'est une course presque sans faute. L'argent laisse environ une erreur, le bronze deux ou trois.
– Avec l'**aile Découverte**, plus lente (le robot met 8 à 11 % de temps en plus), les temps sont 10 % plus longs : course 1 = 1:15, 1:24, 1:34. Pense à Maël.
– Le niveau (Découverte, Normal, Pratiquant) ne change pas les temps : la vitesse est la même.
– La médaille dépend du temps seulement, pas de la place. Tu peux finir 4e avec une médaille de bronze.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Jouer → Choisis ta course → Course 1 | Sous le record : « Médailles : ● 1:08 ● 1:16 ● 1:25 » et « Pas encore de médaille » |
| 2 | Partir ! | Au ponton, sous le nom de l'aile : « Temps à battre » avec les 3 ronds |
| 3 | Finis la course | « Arrivée ! », ta place, ton temps, et la médaille si tu l'as |
| 4 | Regarde le podium | « Médaille d'… ! nouvelle » ou « Pas de médaille : bronze en moins de 1:25 (il te manquait … s) » |
| 5 | Changer de course | Le rond de ta médaille à côté de « Course 1 » |
| 6 | Ferme Chrome, rouvre le fichier | La médaille est toujours là |
| 7 | Dis-moi | Les temps sont-ils trop durs ou trop faciles pour toi ? Et pour Maël ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Vol et adversaires (robot, 2 courses × 3 tracés) | Identiques au centième |
| Images avec la caméra du jeu (`comparaison-v2-01.png`) | Avant / après côte à côte : seules les lignes des médailles ont été ajoutées |
| Médaille d'or, d'argent, aucune (temps forcés plus durs) | Bon texte à chaque fois. Une course moins bonne n'efface pas la médaille déjà gagnée |
| Sauvegarde abîmée (médaille « platine », course inconnue) | Ignorées proprement, le reste est gardé |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Si les temps sont bien dosés pour un vrai joueur. Seuls toi et Maël pouvez le dire |

## Réglages

– `CONFIG.medailles.temps` : pour chaque course, [or, argent, bronze] en secondes.
– `CONFIG.medailles.aileDecouverte` : 1,10 (temps × 1,10 avec l'aile Découverte).
