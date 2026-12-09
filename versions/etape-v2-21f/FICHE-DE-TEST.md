# Fiche de test – Version v2-21f (glisse plus courte)

Version du 09.12.2026. Fichiers : `index.html` (le jeu, pour Maël) et `index-test-lac-ouvert.html` (pour tester, avec le banc d'essai de la v2-21e : touche B à l'accueil), ou `foil-racer-v2-21f.zip`. À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait jusqu'à la v2-21e.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-21f Glisse plus courte – 09.12.2026 »**.

## Ta demande → ce qui est fait

| Ta demande (09.12.2026) | Fait ? |
|---|---|
| « il faut aussi que le pumper vole moins longtemps sans pumper, sinon trop facile » | Fait, avec le frein × 1,5 (ma recommandation sur la carte, en attendant ta réponse). Aile Course, de la vitesse max à la chute sans pomper : **14 s au lieu de 19 s**. Jusqu'à 11 km/h, où l'aile ne porte plus : 10 s au lieu de 14 s |
| Régler à nouveau les adversaires et les médailles (R3, R7) | Fait, au robot (ci-dessous) |

Si tu choisis une autre option sur la carte, je ne change qu'un seul réglage (`multiplicateurFreinage`) et je refais le réglage au robot.

## Ce qui change dans le vol (oui, cette fois il change)

| Réglage (`CONFIG.glisse`) | Avant | Maintenant | Pourquoi |
|---|---|---|---|
| Frein sans pomper (`multiplicateurFreinage`) | × 1 | **× 1,5** | Ta demande. Le calcul avec de vraies ailes (aile, stabilisateur, mât et pumper) donne même × 1,8 : j'ai gardé un peu de marge pour le jeu |
| Fatigue d'un coup de pompe (`economieEnergie`) | × 1 | **× 0,4** | Voir juste en dessous |
| Aile Fusée : frein de base | 0,24 et 0,0028 | 0,21 et 0,0024 | Avec le frein × 1,5, elle n'allait plus plus vite que l'aile Course. Elle retrouve ses 4 % d'avance |

**Pourquoi la fatigue baisse.** Avec plus de frein, il faut pomper environ 25 % de coups de plus, et on ne se repose presque plus entre les salves. J'ai essayé de garder la même fatigue : le robot n'avait plus de jambes vers 60-80 s en course 3 (eau calme), à chaque essai. Avec 0,77, puis 0,55, c'était pareil. Avec 0,4, une jauge pleine fait environ 110 coups : on peut pomper toute une course, mais tout juste. **C'est un choix que j'ai fait. Dis-moi s'il ne va pas.**

## Adversaires et médailles (robot)

Le robot joue maintenant comme un vrai joueur : il laisse glisser un peu après chaque salve. Avant, il enchaînait les coups et se fatiguait pour rien.

| Course | Robot avant | Robot maintenant | Adversaires | Médailles or / argent / bronze |
|---|---|---|---|---|
| Entraînement | 44,1 s | 45,7 s | – | 45/50/56 → **46/51/57** |
| Course 1 | 65,3 s | 68,1 s | **− 2,5 %** | 66/74/83 → **68/76/86** |
| Course 2 | 74,1 s | 76,3 s | **1,045 → 0,99** | 74/83/93 → **76/85/95** |
| Course 3 | 82,2 s | 81,9 s | inchangés | inchangées |
| Lac 1, 2, 3 | 72,6 / 82,2 / 83,0 s | 72,5 / 79,1 / 84,4 s | inchangés | inchangées |

L'écart entre le robot et le meilleur adversaire reste à moins de 1 s de celui d'avant dans toutes les courses (règle R7).

Les autres ailes gardent leur rang. Course 1 : Fusée 65,0 s, Course 68,1 s, Polyvalente 71,0 s (× 1,04 ; médailles × 1,05), Découverte 74,2 s (× 1,09 ; médailles × 1,10).

## Image avant / après

`comparaison-v2-21f.png` : la caméra du jeu au lac, 9 s après avoir arrêté de pomper à pleine vitesse. Avant, on était encore à **16 km/h** ; maintenant, à **12 km/h**, juste au-dessus de la vitesse où l'aile ne porte plus. En dessous, la courbe de la vitesse jusqu'à la chute.

## Le test (10 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Course 1, pompe jusqu'à environ 24 km/h, puis lâche tout en ligne droite | Vers 9-10 s, « Plus vite », les points clignotent ; la chute arrive vers 14 s (avant : 19 s) |
| 2 | Fais une course en salves de 2-3 coups, en laissant glisser un peu | Il faut relancer plus souvent qu'avant. La jauge d'énergie baisse moins vite à chaque coup |
| 3 | Course 3 (eau calme, la plus longue) en entier | Tu dois pouvoir finir sans « jambes lourdes » si tu pompes en salves |
| 4 | Dis-moi : trop dur, bien, pas assez ? | J'ajuste un seul chiffre |

## La mesure du lac (toujours attendue)

Le banc d'essai de la v2-21e est toujours dans `index-test-lac-ouvert.html` : touche **B** à l'accueil, puis photo du tableau. Ensuite, mesure de 30 s au lac (touche I). Le port (v2-22) attend cette mesure.

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Vol sans pomper, 4 ailes (outil `glisse-sans-pomper.cjs`) | Course 19 → 14 s, Découverte 20 → 14 s, Polyvalente 22 → 14 s, Fusée 17 → 14 s |
| Robot, 12 courses par parcours, 7 parcours, avant et après | Tableau ci-dessus. Pas de chute « jambes vides » |
| Robot, course 1 avec les 4 ailes | La Fusée reste la plus rapide, la Découverte la plus lente |
| Caméra du jeu, avant/après | Image jointe |
