# Fiche de test – Version v2-19 (ralenti de l'arrivée)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-19.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-18.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-19 ralenti – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision (idée 8, R29) | Fait ? |
|---|---|
| Ralenti de 6 s à chaque arrivée | Fait : juste avant le podium, on revoit la dernière seconde et demie avant la ligne et une demi-seconde après |
| Sous 2 angles | Fait : angle 1 = de côté, au ras de l'eau, la caméra suit le joueur (on voit les jambes et la planche) ; angle 2 = caméra au bout de la ligne d'arrivée, le joueur passe sous la banderole avec les adversaires derrière |
| Entrée pour passer | Fait : Entrée coupe le ralenti et le podium arrive tout de suite |
| Coût « comme une course » | Fait : on redessine la même scène. Garder les dernières secondes coûte 0,05 ms par image au processeur, rien à la carte graphique |

## Choix que j'ai faits (pas dans tes réponses, à me dire si ça ne va pas)

– Le ralenti montre **ton** arrivée (pas celle du premier). Les adversaires qui étaient à côté de toi sont dedans aussi.
– Un petit bandeau en haut à gauche : « ▶ RALENTI, angle 1 sur 2, Entrée pour passer ». Pas de chrono ni de jauges.
– Le public applaudit pendant le ralenti.
– Pas de ralenti si tu as perdu tes 3 vies.
– Les gerbes d'eau et le sillage en V ne se rejouent pas (seulement les coureurs, l'eau et la houle).

## Ce qui change dans le vol

**Rien.** Le ralenti ne fait que relire ce qui s'est passé. Vérifié : entraînement et courses 1, 2, 3 du robot, les mêmes au centième que la v2-18.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Finis la course 1 | Après l'arrivée (allongé sur la planche), le ralenti : d'abord de côté, puis depuis le bout de la ligne |
| 2 | Attends la fin | Le podium, comme avant |
| 3 | Rejouer, finis encore, appuie sur Entrée pendant le ralenti | Le podium arrive tout de suite |
| 4 | Course 3 | Le ralenti au coucher du soleil |
| 5 | Dis-moi | 6 s, c'est bien ? Les 2 angles te plaisent ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Robot (entraînement, courses 1, 2, 3) | Identiques à la v2-18 |
| Images | `comparaison-v2-19.png` : la dernière image avant le podium en v2-18, puis le ralenti (2 angles) et le podium en v2-19 |
| Courses vérifiées en images | Entraînement, course 1, course 3 (coucher de soleil) : ralenti puis podium normal |
| Entrée pendant le ralenti | Podium tout de suite |
| Coût | 0,05 ms par image pour garder les 4 dernières secondes (264 morceaux de coureurs en course 1), même nombre de programmes |
| Outil gardé | `outils/robot/ralenti.cjs` |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Sur ton PC. Pas de mesure demandée (R5) |

## Réglages

– `CONFIG.cameraTele.ralenti` : `actif` (false = pas de ralenti), `duree` 6 s (moitié par angle), `avant` 1,5 s et `apres` 0,5 s (le moment revu, autour de la ligne), `cote` 4,5 m et `hauteur` 1,1 m (angle 1), `ecartLigne` 4 m, `apresLigne` 4 m et `hauteurLigne` 1,6 m (angle 2).
