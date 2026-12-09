# Fiche de test – Version v2-21h (pump un peu plus doux)

Version du 09.12.2026. Fichiers : `index.html` (le jeu, pour Maël) et `index-test-lac-ouvert.html` (pour tester), ou `foil-racer-v2-21h.zip`. À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait jusqu'à la v2-21g.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-21h Pump un peu plus doux – 09.12.2026 »**.

## Ta demande du 09.12 → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| « La gestion du pump et de l'énergie est un tout petit peu trop difficile » | Fait : un petit cran vers le facile, pas un retour en arrière. La glisse reste bien plus courte qu'avant la v2-21f |

## Ce qui change dans le vol (oui, le vol change, c'est la demande)

| Réglage (`CONFIG.glisse`) | v2-21e | v2-21f et g | **v2-21h** | Ce que tu sens |
|---|---|---|---|---|
| Frein quand on ne pompe pas (`multiplicateurFreinage`) | × 1 | × 1,5 | **× 1,4** | Sans pomper, on vole 14 s au lieu de 13,5 s (aile Course) ; c'était 19 s avant la v2-21f |
| Fatigue par coup de pompe (`economieEnergie`) | × 1 | × 0,4 | **× 0,35** | Chaque coup vide la jauge d'énergie 12 % moins vite : environ 1 coup de plus sur 7 avant les « jambes lourdes » |

Vol sans pomper, de la vitesse max à la chute : aile Course 14,3 s, Polyvalente 13,9 s, Fusée 13,2 s, Découverte 12,9 s.

Le reste ne bouge pas : poussée des coups, salves, coup parfait, vitesse max, hauteur, vagues.

## Médailles et adversaires (réglés au robot)

| Course | Robot v2-21g | Robot v2-21h | Médailles (or, argent, bronze) |
|---|---|---|---|
| Entraînement | 45,7 s | 44,8 s | **45 / 50 / 56** (avant 46 / 51 / 57) |
| Course 1 | 68,1 s | 67,8 s | 68 / 76 / 86, inchangé |
| Course 2 | 76,3 s | 76,7 s | 76 / 85 / 95, inchangé |
| Course 3 | 81,9 s | 81,3 s | 82 / 92 / 103, inchangé |
| Lac 1 | 72,3 s | 71,0 s | **72 / 81 / 91** (avant 73 / 82 / 92) |
| Lac 2 | 79,1 s | 78,7 s | 79 / 89 / 100, inchangé |
| Lac 3 | 84,4 s | 84,9 s | 82 / 92 / 103, inchangé |

Adversaires : vitesse inchangée. J'ai essayé + 0,5 % et + 1 % en course 1 sur 24 courses du robot : l'écart avec le meilleur adversaire ne bougeait pas plus que le hasard (environ 0,4 s), donc je n'y ai pas touché.

## Image avant / après

`comparaison-v2-21h.png`, avec la caméra du jeu : le même coureur après 9 s sans pomper (12 km/h avant, 13 km/h après), et dessous la courbe de vitesse jusqu'à la chute (13,5 s avant, 14 s après).

## Le test (3 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index.html` dans Chrome | « v2-21h » en bas de l'accueil |
| 2 | Joue la course 3 ou le lac 2 en pompant normalement (salves, on laisse glisser) | La jauge d'énergie descend un peu moins vite qu'à la v2-21g |
| 3 | Arrête de pomper à pleine vitesse | Tu voles environ 14 s avant de tomber, toujours bien moins longtemps qu'à la v2-21e |
| 4 | Dis-moi si c'est le bon dosage | Si c'est encore trop dur : frein × 1,3 et fatigue × 0,3 au prochain cran |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Vol sans pomper, 4 ailes | 14,3 / 13,9 / 13,2 / 12,9 s (v2-21g : 13,8 s pour l'aile Course) |
| Robot, 12 courses par parcours (24 en course 1) | Temps dans le tableau ci-dessus |
| Seuls les 2 réglages de glisse et 2 lignes de médailles changent | Vérifié dans le code (5 lignes) |
| Mesure du lagon | Toujours attendue sur la v2-21g ; la v2-21h a exactement le même dessin, donc la même mesure vaut |
