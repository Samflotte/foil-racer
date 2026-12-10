# Fiche de test – Version v2-26a (le soleil descend à Bora Bora)

Version du 10.12.2026. Fichiers : `index.html` (le jeu, pour Maël) et `index-test-lac-ouvert.html` (pour tester : tout ouvert), ou `foil-racer-v2-26a.zip`. À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait jusqu'à la v2-25b.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-26a Le soleil descend à Bora Bora – 10.12.2026 »**.

## Ta demande → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| « Commence le coucher de soleil dès la course 1 » | Fait, avec ton choix sur la carte : « Il descend de course en course » |

| Course de Bora Bora | Avant | Après |
|---|---|---|
| Course 1 | Plein jour | Fin d'après-midi : soleil plus bas, lumière un peu dorée |
| Course 2 | Plein jour | Soleil bas : lumière orangée, ombres plus sombres |
| Course 3 | Coucher de soleil | Pareil (rien ne change) |

Le lac et Annecy ne changent pas (Annecy garde son coucher de soleil en course 3). La lumière est la même en carrière et en course libre ; dans le choix de la course, la météo dit maintenant « en fin d'après-midi » ou « soleil bas ».

**Le vol ne change pas** : le robot fait exactement les mêmes temps qu'en v2-25b (Bora Bora 1, 2, 3 et Annecy 3). Pour la carte graphique, c'est le même calcul avec d'autres couleurs : pas de mesure de 30 s demandée.

## Image avant / après

`comparaison-v2-26a.png` : caméra du jeu, à 10 s. En haut la course 1, au milieu la course 2 (avant à gauche, après à droite), en bas la course 3 pour comparer.

## Le test (3 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index-test-lac-ouvert.html` dans Chrome | « v2-26a » en bas de l'accueil |
| 2 | Course libre → Bora Bora – course 1 | Sous le choix : « Météo : …, en fin d'après-midi » ; en course, une lumière un peu dorée |
| 3 | Bora Bora – course 2 | « soleil bas » ; lumière orangée |
| 4 | Bora Bora – course 3 | Le coucher de soleil, comme avant |
