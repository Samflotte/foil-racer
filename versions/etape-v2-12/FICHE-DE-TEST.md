# Fiche de test – Version v2-12 (carrière et course libre)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-12.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-11.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-12 carrière – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| R23 : l'accueil propose « Carrière » et « Course libre » | Fait. « Course libre » = l'ancien écran « Jouer » (s'entraîner, battre un record, débloquer les courses) |
| R24 : carte dessinée vue du ciel, 3 étapes, avec leurs noms | Fait : « Lagon de Bora Bora – Coupe du club », « Lac de montagne – Championnat d'Europe », « Port du Léman – Coupe du monde » |
| R24 : lac et port « bientôt » | Fait. Ils sont pâles sur la carte, et leur ligne ne s'ouvre pas |
| Plan V2 : gagner le championnat du lagon ouvre le lac | Fait : finir 1er du classement final de la Coupe du club ouvre le lac (« Lac de montagne ouvert ! Il arrive dans une prochaine version »). Gardé dans la sauvegarde pour la v2-21 |
| R13 : en course libre, météo au hasard, écrite avant le départ | Fait pour les courses 1 à 3 : tirée à chaque arrivée sur l'écran « Course libre », écrite dans le texte de la course (« tirée au hasard ») et au ponton. L'entraînement reste calme |
| R14 : temps des médailles selon la météo | Fait. Avec le calme, les temps sont × 1,03 (robot : + 1,8 % en course 1, + 4,2 % en course 3). Le vent ne change que le dessin : mêmes temps que la houle |

## Choix que j'ai faits (pas dans tes réponses, à me dire si ça ne va pas)

– Le championnat du lagon s'appelle maintenant **« Coupe du club »** (nom de R24).
– Tant que l'entraînement n'est pas fini, « Carrière » a un cadenas et « Course libre » passe en premier. Après, « Carrière » est en premier.
– « Rejouer » en course libre garde la même météo. Elle change quand tu reviens sur l'écran « Course libre ».
– Les records restent un par course, quelle que soit la météo.

## Ce qui change dans le vol

**Rien.** Vérifié : entraînement et courses 1, 2, 3 du robot, les mêmes au centième que la v2-11. En course libre, une course peut tomber sur une autre météo que d'habitude : c'est voulu (R13).

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Accueil | « 🗺️ Carrière » puis « Course libre » |
| 2 | Carrière | La carte des 3 étapes. Le cadre doré suit la ligne choisie. Lac et port : « bientôt » |
| 3 | Lagon de Bora Bora | L'écran de la Coupe du club (ton championnat de la v2-11 est gardé) |
| 4 | Échap deux fois, puis Course libre, change de course | « Météo : … (tirée au hasard) » et les temps des médailles qui changent avec le calme |
| 5 | Lance une course 1 tombée sur « Calme » | Eau presque lisse, « Météo : Calme » au ponton |
| 6 | Dis-moi | La carte te plaît ? Je peux la rendre plus grande ou plus détaillée |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Robot, toutes les courses | Identiques à la v2-11 |
| Robot, météo (48 courses) | Course 1 : houle 65,5 s, calme 66,7 s. Course 3 : houle 77,9 s, calme 81,2 s |
| Parcours au clavier (`outils/robot/carriere.cjs`) | Accueil neuf (cadenas + conseil), course libre, ailes puis retour (même météo), course en calme (médailles × 1,03), carrière, lac fermé, Coupe du club gagnée → lac ouvert, sauvegarde ancienne et nouvelle |
| Tirage de la météo | 900 tirages : calme 318, vent 299, houle 283 |
| Images (`comparaison-v2-12.png`) | Accueil et carrière, avant / après, caméra du jeu |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Sur ton PC. Pas de mesure demandée (R5) |

## Réglages

– `CONFIG.carriere` : `actif`, `etapes` (`lieu`, `titre`, `pret`).
– `CONFIG.meteo.libreAuHasard` (vrai) et `CONFIG.meteo.types.*.medailles` (calme 1,03 ; houle et vent 1).
– `CONFIG.championnat.nom` : 'Coupe du club'.
– Sauvegarde : `save.carriere` = { lac, port } (étapes ouvertes).
