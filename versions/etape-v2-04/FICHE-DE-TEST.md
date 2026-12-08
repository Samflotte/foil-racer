# Fiche de test – Version v2-04 (éclaboussures, V du mât, écume)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-04.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans la v2-03 (aspiration), la v2-02 (pompe parfaite) et la v2-01 (médailles).

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-04 éclaboussures – 08.12.2026 »**.

**Cette version demande ta mesure de 30 s (touche I, dans Chrome, course 1), comme convenu en R5.**

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| Idée 22 : gerbe à chaque contact avec l'eau | Fait. Quand ta planche tape l'eau, une gerbe part du nez. Une nouvelle gerbe seulement quand la planche est vraiment ressortie |
| Idée 22 : petit V derrière le mât | Fait. Un V d'écume de 3 m s'ouvre derrière le mât (angle du sillage d'un objet qui avance : 19,5° de chaque côté). Toi et les adversaires à moins de 60 m. Il apparaît au-dessus de 2 m/s et disparaît pendant un saut |
| Idée 22 : écume aux chutes et aux départs | Fait. Une tache d'écume s'étale puis s'efface en 3,5 s : chute (toi, adversaires, ponton touché), saut du ponton, départ en eau profonde, retombée d'un saut |
| R9 : petit bruit d'eau discret | Fait, pour toi seulement : quand la planche tape l'eau, à la retombée d'un saut et au départ du ponton. Pas plus souvent qu'une fois toutes les 0,25 s |
| R9 : si ça coûte trop cher, seulement près de toi | Prêt : `CONFIG.eclaboussures.distanceMax` (60 m aujourd'hui, 30 si ta mesure est trop haute) |

## Ce qui change dans le vol

– **Rien.** Ces effets ont leur propre hasard, séparé de celui de la course : les adversaires tombent et ratent leurs bouées exactement comme avant.
– Vérifié : 6 courses du robot avec une chute volontaire à 20 s, effets allumés : mêmes temps au centième que la v2-03 (toi et les adversaires).

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Course 1, vole normalement | Un petit V blanc derrière ton mât, et derrière les adversaires proches |
| 2 | Appuie longtemps sur ↓ (pied avant) jusqu'à toucher l'eau | Une gerbe au nez de la planche et un petit « tchac » |
| 3 | Saute (Ctrl) | À la retombée : gerbe, tache d'écume, petit bruit |
| 4 | Tombe (noix de coco) | Grosse gerbe comme avant, puis une tache d'écume qui s'étale |
| 5 | **Mesure de 30 s** (touche I) pendant une course 1 | 58 images/s ou plus, carte graphique 12 ms ou moins. Envoie-moi la photo du panneau |
| 6 | Dis-moi | Le V est-il trop marqué ? L'écume assez visible ? Le bruit trop fort ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Vol et course (robot, chute à 20 s) | Identiques à la v2-03 au centième |
| Images avec la caméra du jeu (`comparaison-v2-04.png`) | Avant / après au même instant : V derrière le mât, gerbe au contact, écume après la chute |
| Écran du podium et menus | Rien ne traîne (V et écume cachés hors course) |
| Médailles et sauvegarde | Comme avant |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Le coût sur ta carte graphique (13 petites surfaces transparentes au plus) : seule ta mesure le dira |
| Limite connue | Le V est droit : dans un virage, il ne se courbe pas |

## Réglages

– `CONFIG.eclaboussures` : `actif`, `gerbeContact` 40 gouttes, `longueurV` 3 m, `angleV` 19,5°, `opaciteV` 0,65, `distanceMax` 60 m, `ecumeChute` 3,2 m, `ecumeDepart` 2,2 m, `ecumeSaut` 1,2 m, `dureeEcume` 3,5 s, `son` (false = sans bruit).
– Source de l'angle : le sillage d'un objet qui avance sur l'eau profonde fait un angle fixe d'environ 19,5° de chaque côté (sillage de Kelvin, loi physique classique).
