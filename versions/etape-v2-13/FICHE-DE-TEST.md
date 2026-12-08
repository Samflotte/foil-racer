# Fiche de test – Version v2-13 (garage)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-13.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-12.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-13 garage – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| Idée 2 : garage, objets à débloquer avec les médailles | Fait : ligne « 🔧 Garage » à l'accueil, avec tes étoiles |
| R25 : étoiles selon ta meilleure médaille de chaque course (or 3, argent 2, bronze 1), jamais dépensées | Fait. 4 courses × 3 = 12 étoiles au plus |
| R26 : Aile Polyvalente 4 ★, Aile Fusée 8 ★ | Fait |
| R26 : 2 nouvelles planches (3 et 6 ★), 2 nouvelles tenues (2 et 5 ★), celles d'aujourd'hui restent libres | Fait : planches **Or** (3 ★) et **Étoile** (6 ★), tenues **Médaille** (2 ★) et **Champion** (5 ★, combinaison noire à liseré doré) |
| R26 : seules les ailes changent le vol | Fait |
| R27 : Polyvalente ≈ 1 700 cm², Fusée ≈ 1 000 cm², chiffres de vraies ailes cherchés avant de coder | Fait : Polyvalente d'après la Takoon Pump 1700 (1 700 cm², 133 cm, allongement 10,4), Fusée d'après l'Axis Fireball 1160 (996 cm², 116 cm, 13,5). Sources dans `recherche/AILES.md` |
| R27 : médailles × 1,05 (Polyvalente) et × 1 (Fusée) | Fait. Robot (course 1) : Polyvalente + 4,7 %, Fusée − 2,7 % par rapport à la Course. La Fusée est un peu plus rapide pour un robot parfait, mais elle décroche tôt : en course 3, le robot tombe bien plus souvent avec elle |

## Choix que j'ai faits (pas dans tes réponses, à me dire si ça ne va pas)

– Les objets fermés sont **sautés** quand tu fais ← → (aile, planche, tenue). Le garage montre ce qu'il reste à gagner, et combien d'étoiles il te manque.
– Au podium : « 🔧 Nouveau au garage : … ! » quand une médaille ouvre un objet.
– Jauge « Vitesse » de l'aile Course : 5 → 4, pour que la Fusée soit la plus rapide. Le vol de la Course ne change pas.

## Ce qui change dans le vol

– **Ailes Course et Découverte : rien.** Vérifié : entraînement et courses 1, 2, 3 du robot, les mêmes au centième que la v2-12 (et la course 1 avec la Découverte).
– Les 2 nouvelles ailes ont leur propre vol (c'est voulu, R26).

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Accueil | « 🔧 Garage » avec tes étoiles (les médailles ont été remises à zéro en v2-07) |
| 2 | Garage | Tes médailles par course et la liste des 6 objets, fermés ou ouverts |
| 3 | Gagne une médaille d'argent à l'entraînement | Au podium : « Nouveau au garage : Tenue Médaille ! » |
| 4 | Mon personnage, Tenue | La tenue Médaille apparaît dans le choix |
| 5 | Quand tu as 4 ★ : Course libre, Partir ! | L'Aile Polyvalente dans le choix des ailes |
| 6 | Dis-moi | Les nouvelles couleurs te plaisent ? La Fusée est assez difficile ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Robot, ailes Course et Découverte | Identiques à la v2-12 |
| Robot, nouvelles ailes (48 courses) | Course 1 : Course 65,5 s, Polyvalente 68,6 s, Fusée 63,7 s, Découverte 72,4 s. Course 3 : Course 81,2 s, Polyvalente 86,4 s, Fusée 79,5 s |
| Parcours au clavier (`outils/robot/garage.cjs`) | 0 ★ : seules Découverte et Course, tenues 0 à 4 ; médaille d'or : 3 objets ouverts annoncés au podium ; sauvegarde avec un objet fermé : on revient aux objets de départ |
| Images | `comparaison-v2-13.png` (accueil et garage, avant / après) et `ailes-v2-13.png` (les 4 ailes, caméra du jeu) |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Sur ton PC. Pas de mesure demandée (R5) |

## Réglages

– `CONFIG.garage` : `actif`, `etoiles` { or 3, argent 2, bronze 1 }.
– `CONFIG.ailes.polyvalente` et `CONFIG.ailes.fusee` : `etoiles`, `medailles`, `glisse`, `decollage`.
– `CONFIG.ailes.*.medailles` remplace `CONFIG.medailles.aileDecouverte` (Découverte 1,10).
– `CONFIG.choixPerso.tenues` et `planches` : champ `etoiles` sur les objets du garage.
