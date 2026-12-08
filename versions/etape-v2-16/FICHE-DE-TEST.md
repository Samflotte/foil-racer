# Fiche de test – Version v2-16 (coucher de soleil)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-16.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-15.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-16 coucher de soleil – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| Idée 16 et R13 : la course 3 au coucher de soleil | Fait : soleil bas à l'ouest, ciel orange et rose, lumière dorée, brume chaude au loin |
| Ciel orange | Fait |
| Reflets dorés | Fait : un chemin de lumière dorée sur l'eau, vers le soleil (surtout au retour vers l'arrivée) |
| Ombres longues | **Pas fait** : le jeu n'a pas d'ombres portées (elles coûtent cher à la carte graphique). Les objets ont un côté éclairé doré et un côté à l'ombre, mais rien ne se dessine sur l'eau |
| Coût ≈ 0 à 0,1 ms, pas de mesure demandée (R5) | Fait : on change seulement les couleurs. Rien de plus à dessiner |

## Choix que j'ai faits (pas dans tes réponses, à me dire si ça ne va pas)

– Le coucher de soleil va avec la **course 3**, partout : carrière, Coupe du club et course libre. En course libre, la météo de la course 3 est toujours tirée au hasard, mais la lumière reste celle du soir.
– Le choix de la course l'écrit : « Météo : Calme, au coucher du soleil ».
– Les menus et les autres courses restent **de jour**. Après la course 3, le retour au menu remet le jour.
– Une petite lumière douce du ciel éclaire les objets au coucher. Sans elle, tout ce qui est à contre-jour (toi au départ, l'île) devenait noir.

## Ce qui change dans le vol

**Rien.** Vérifié : entraînement et courses 1, 2, 3 du robot, les mêmes au centième que la v2-15. Les courses 1 et 2 sont même identiques au pixel près (images de la caméra du jeu comparées).

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Course libre, Course 3 | « Météo : …, au coucher du soleil » |
| 2 | Partir ! | Au ponton : ciel orange et rose, lumière dorée sur les pontons et les coureurs |
| 3 | Pendant la course, au retour vers l'arrivée | Le soleil bas devant toi et un chemin doré qui scintille sur l'eau |
| 4 | Finis ou quitte la course, reviens au menu | Le menu est de nouveau de jour |
| 5 | Course 1 | Toujours de jour, comme avant |
| 6 | Dis-moi | Le coucher te plaît ? Trop sombre ? Trop orange ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Robot (entraînement, courses 1, 2, 3) | Identiques à la v2-15 |
| Course 1 avec la caméra du jeu | Images identiques au pixel près à la v2-15 |
| Passage jour → soir → jour | Vérifié : course 3 = soir, menus et course 1 = jour |
| Coût | Aucun dessin en plus, même nombre de programmes. Au départ de la course 3, l'image du ciel est refaite une fois (une fraction de seconde, avant le « 3, 2, 1 ») |
| Images | `comparaison-v2-16.png` : course 3 avant / après, avec la caméra du jeu (au ponton et à 16 s) et 2 vues fixes (vers le soleil, vers l'île) |
| Outil gardé | `outils/robot/coucher.cjs` |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Sur ton PC. Pas de mesure demandée (R5) |

## Réglages

– `CONFIG.lumiere` : `actif` (false = toujours de jour), `parCourse` { course3: 'coucher' }, `types.jour` (mêmes valeurs que `soleil`, `ciel` et `exposition`) et `types.coucher` : `hauteur` 9° et `direction` 262° du soleil, `trouble` 4 et `rayleigh` 2,2 (couleur du ciel), `soleil` et `forceSoleil` (lumière sur l'eau), `lampe` et `forceLampe` (lumière des objets), `ciel2`, `sol2`, `forceCiel2` (lumière douce du ciel), `remplissage`, `eau` 0,55 (l'eau plus sombre le soir), `eclat` [2, 0,5] (chemin doré), `exposition` 0,55, `brume`.
