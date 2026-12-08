# Fiche de test – Version v2-10 (course 3 du lagon)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-10.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-09.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-10 course 3 – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| Un 3e tracé au lagon (plan V2) | Fait : course 3, 8 bouées à garder à gauche, 435 m, même ponton de départ |
| R18 : environ 1:20 | Fait : le robot met 1:22 en moyenne |
| R18 : près de la passe du récif, avec les vagues à mousse au milieu | **À moitié.** Le tracé part vers l'est, en direction de la passe que j'ai ouverte dans le récif. Les vagues à mousse arrivent plus souvent (une série toutes les 17 s au lieu de 25). Mais le récif est à environ 800 m du plan d'eau de course, et à cette distance, on ne voit ni lui ni la passe. **Question posée sur la carte de décision** |
| R18 : un peu plus dure que la course 2 (adversaires + 3 %) | Fait, mais **autrement** : l'eau calme (R13) te ralentit déjà d'environ 3,5 %, et pas eux. Avec + 3 %, le robot finissait 9 s derrière. J'ai réglé la vitesse des adversaires au robot (40 courses) pour que l'écart soit un peu plus grand qu'en course 2 : + 2,6 s au lieu de + 1,5 à + 2 s. Il y a aussi plus d'obstacles (22 noix, 11 tortues, 7 raies) |
| R18 : débloquée par le top 3 de la course 2 | Fait. La sauvegarde la garde |
| R13 : course 3 calme, au coucher du soleil | Calme : fait. Le coucher du soleil arrive avec la v2-16 |
| R14 : médailles | Or 1:22, argent 1:32, bronze 1:43 (avec l'aile Course) |

## Ce qui change dans le vol

– **Entraînement, courses 1 et 2 : rien.** Vérifié : 18 courses du robot, les mêmes au centième que la v2-09.
– Course 3 : c'est une nouvelle course.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Choix de la course, ← → | Course 3 avec un cadenas, et « Finis dans les 3 premiers de la course 2 pour la débloquer » |
| 2 | Finis la course 2 dans les 3 premiers | « Course 3 débloquée ! » au podium |
| 3 | Lance la course 3 | Eau calme, départ vers l'est, épingle près du trou bleu (bouée 4), retour par le sud |
| 4 | Pendant la course | Des vagues à mousse plus souvent qu'en course 2 |
| 5 | Dis-moi | La difficulté te va ? Et réponds à la carte sur le récif |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Courses existantes | Identiques à la v2-09 |
| Course 3 au robot | 1:22 en moyenne, écart + 2,6 s avec le meilleur adversaire, place du robot entre 1 et 4 |
| Déblocage et sauvegarde | Course 2 finie en tête : « Course 3 débloquée ! », gardée dans la sauvegarde. Course 3 finie dans les 3 premiers : « Le championnat du lagon arrive dans la prochaine version » |
| Images (`comparaison-v2-10.png`) | Choix de la course avant / après, carte du tracé, course 3 avec la caméra du jeu |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | La fluidité en course 3 (plus de vagues à mousse). Pas de mesure demandée (R5) |

## Réglages

– `CONFIG.parcours.course3` : `bouees`, `arrivee`, `vitesseAdversaires` 0,97, `mousse` (`intervalle` 17 s, `trajet` 250 m), obstacles.
– `CONFIG.lagon.barriere.passe` : `angle` 0 (à l'est), `largeur` 110 m.
– `CONFIG.meteo.parCourse.course3` : 'calme'. `CONFIG.medailles.temps.course3` : 82 / 92 / 103 s.
