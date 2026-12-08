# Fiche de test – Version v2-08 (choix de l'aile avant la course)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-08.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-07.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-08 choix de l'aile – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| Idée 21 : un écran avant le départ avec les ailes, leurs chiffres et leur caractère | Fait |
| R15 : l'écran s'ouvre après « Partir ! » | Fait. « Choisis ta course » → « Partir ! » → « Choisis ton aile » → « C'est parti ! » |
| R15 : l'aile en 3D qui tourne | Fait. L'aile choisie flotte au-dessus du ponton et tourne doucement d'un côté puis de l'autre : on voit la Course longue et fine, la Découverte plus large |
| R15 : ses chiffres | Fait : surface, envergure, allongement, vitesse où elle se met à voler, vitesse max en pompant et sur une vague, temps des médailles avec cette aile |
| R15 : 3 petites jauges (vitesse, facilité, virage) | Fait. Course : vitesse 5, facilité 2, virage 4. Découverte : vitesse 3, facilité 5, virage 3 |
| R15 : la touche A au ponton et la ligne « Aile » du menu disparaissent | Fait. Le choix de la course rappelle seulement l'aile actuelle |

## Ce qui change dans le vol

– **Rien.** Les 2 ailes et leurs réglages n'ont pas changé. Vérifié : 18 courses du robot (entraînement, course 1, course 2), mêmes temps au centième que la v2-07.

## Le test (3 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Jouer → choix de la course | Course, Niveau, Partir !, Retour (plus de ligne Aile) |
| 2 | Partir ! | « Choisis ton aile », l'aile qui tourne à droite, son caractère, 3 jauges, ses chiffres |
| 3 | ← ou → | L'autre aile : la forme, les jauges et les chiffres changent |
| 4 | C'est parti ! | La course démarre avec cette aile (son nom est rappelé au ponton) |
| 5 | Échap ou Retour sur l'écran des ailes | Retour au choix de la course |
| 6 | Dis-moi | L'aile en 3D se voit-elle bien ? Les jauges sont-elles justes ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Vol | Identique à la v2-07 (18 courses du robot) |
| Écrans au clavier | Choix → Partir ! → écran des ailes → → change d'aile → C'est parti ! lance la course avec l'aile choisie, gardée dans la sauvegarde ; l'aile 3D disparaît en course |
| Images avec la caméra du menu (`comparaison-v2-08.png`) | Avant / après du choix de la course, et l'écran des ailes pour les 2 ailes |
| Erreurs du jeu | Aucune |
| À savoir | « Rejouer » au podium relance la course avec la même aile, sans repasser par l'écran des ailes. « Changer de course » y repasse |

## Réglages

– `CONFIG.ailes.<aile>.caractere` (la phrase) et `jauges` (`vitesse`, `facilite`, `virage`, de 1 à 5). Elles viennent des chiffres de glisse : vitesse max 19 contre 17 km/h, vitesse de vol 13 contre 11 km/h, rotation 2,1 contre 1,8.
