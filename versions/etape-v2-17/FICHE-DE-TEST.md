# Fiche de test – Version v2-17 (spectateurs et drapeaux)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-17.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-16.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-17 spectateurs – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision (idée 23, R28) | Fait ? |
|---|---|
| 30 à 40 spectateurs simplifiés sur le ponton de l'hôtel | Fait : **38** spectateurs. 26 le long de la passerelle de l'hôtel (côté lagon, sur les 55 derniers mètres avant le départ) et 12 sur la place devant l'hôtel. Tailles, tenues et couleurs de peau variées |
| « et la plage » | **Pas fait** : la plage est trop loin de la course (on ne verrait que des points). Je les ai mis là où on passe près : la passerelle et la place |
| 6 drapeaux aux couleurs des coureurs, sans logo | Fait : 6 drapeaux sur la passerelle, aux couleurs de toi et des 4 adversaires. Ils flottent avec le vent (plus fort en course 2) |
| Applaudissements au départ, à l'arrivée et quand tu passes près | Fait : bras en l'air qui tapent, au « partez », quand la course se termine, quand tu passes à moins de 30 m, et au podium |
| Petit bruit de foule | Fait : un « ouais » + clap généré par le jeu, au plus une fois toutes les 6 s |
| Mesure de 30 s (R5) | **Demandée** : voir plus bas |

## Choix que j'ai faits (pas dans tes réponses, à me dire si ça ne va pas)

– Les spectateurs sont simples (pas de visage détaillé), comme prévu : ils sont tous dessinés d'un coup, pour coûter presque rien à la carte graphique.
– Au repos, ils bougent un peu (balancement, tête qui tourne) pour ne pas avoir l'air de statues.
– Ils se reflètent dans l'eau, comme les pontons.

## Ce qui change dans le vol

**Rien.** Vérifié : entraînement et courses 1, 2, 3 du robot, les mêmes au centième que la v2-16.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir ou entendre |
|---|---|---|
| 1 | Course 1, au ponton, regarde la passerelle | Le public et les drapeaux colorés |
| 2 | Au « partez » | Le public applaudit, petit bruit de foule |
| 3 | Pendant la course, passe près de la passerelle | Ils applaudissent quand tu passes |
| 4 | Passe la ligne d'arrivée, puis le podium | Applaudissements à l'arrivée, et des spectateurs qui applaudissent à côté du podium |
| 5 | Course 2 (vent) | Les drapeaux flottent plus fort |
| 6 | **Mesure de 30 s** (touche I en course 1) | Moyenne ≥ 58 i/s et carte graphique ≤ 12 ms. Envoie-moi la photo du panneau |
| 7 | Dis-moi | Assez de monde ? Trop ? Le bruit de foule est trop fort ? |

Si la mesure rate : je baisse à 20 spectateurs, puis j'enlève leur reflet.

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Robot (entraînement, courses 1, 2, 3) | Identiques à la v2-16 |
| Images avec la caméra du jeu | `comparaison-v2-17.png` : avant / après depuis l'arrivée de la course 1, le long du départ, de près (public qui applaudit) et au podium. Même météo (houle) des deux côtés |
| Coût | + 2 appels de dessin par image (110 au lieu de 108 : public + drapeaux), même nombre de programmes (127), aucune compilation pendant la course |
| Son | Un seul bruit de foule au départ, puis pas plus d'un toutes les 6 s |
| Outil gardé | `outils/robot/spectateurs.cjs` |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Sur ton PC : la mesure de 30 s est demandée (R5) |

Petite note : au podium, les temps estimés des coureurs qui n'avaient pas fini changent d'un dixième sur l'image (2:00,3 → 2:00,4). C'est l'outil d'images qui invente ces arrivées au hasard ; en vraie course rien ne change (robot identique).

## Réglages

– `CONFIG.spectateurs` : `actif` (false = pas de public ni de drapeaux), `passerelle` 26 et `place` 12 (nombre de spectateurs), `taille` [1,55, 1,85] m, `applaudir` { `depart` 4 s, `arrivee` 6 s, `distance` 30 m }, `son` (true = bruit de foule), `pauseSon` 6 s, `drapeaux` { `nombre` 6, `hauteurMat` 5 m, `largeur` 1,5 m, `hauteur` 0,95 m }.
