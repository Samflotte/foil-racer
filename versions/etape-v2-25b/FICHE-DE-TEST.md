# Fiche de test – Version v2-25b (les coureurs se reflètent)

Version du 10.12.2026. Fichiers : `index.html` (le jeu, pour Maël) et `index-test-lac-ouvert.html` (pour tester : tout ouvert, banc d'essai touche B), ou `foil-racer-v2-25b.zip`. À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait jusqu'à la v2-24c.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-25b Les coureurs se reflètent – 10.12.2026 »**.

## Ta demande → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| Monter la qualité de l'image (10.12) | Fait, avec ton choix sur la carte : « Reflet des coureurs + fond » |
| « ok la suite » | Fait : la voici |

## Ce qui change

| Quoi | Avant | Après | Coût mesuré par ton banc (lagon / lac / port) |
|---|---|---|---|
| Les coureurs se reflètent dans l'eau | Seul le décor se reflétait | Toi et les adversaires, sous la planche | + 0,0 / + 0,2 / + 0,6 ms |
| Reflets du soleil au fond | Dessin simple | Dessin plus fin | − 0,2 / + 0,1 / + 0,1 ms |

Pas ajoutés : les rides fines (+ 0,5 à 1,3 ms), les vagues plus rondes (+ 1,7 à 2,3 ms) et le reflet du décor plus net (presque invisible).

**Le vol ne change pas** : le robot fait exactement les mêmes temps qu'en v2-24c (Bora Bora 1, Lac 1, Annecy 1).

## Image avant / après

`comparaison-v2-25b.png` : caméra du jeu, même instant, avant à gauche et après à droite. De haut en bas : lagon, lac, Annecy. Le reflet se voit sous la planche (au port, l'eau agitée le cache presque).

## La mesure de 30 s (demandée)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index-test-lac-ouvert.html` dans Chrome, plein écran (F11), sur ton PC pro | « v2-25b » en bas de l'accueil |
| 2 | Course libre → Bora Bora – course 1, joue normalement | – |
| 3 | Appuie sur I, attends la fin de la mesure de 30 s | Moyenne ≥ 58 images/s et carte graphique ≤ 12 ms |
| 4 | Prends une photo du panneau et envoie-la | – |
| 5 | Si tu peux : pareil au lac (Lac – course 1) et à Annecy (Annecy – course 1) | – |

Si la mesure rate : je remets « les coureurs se reflètent » seulement au lagon et au lac (ce qui coûte le plus, c'est au port).
