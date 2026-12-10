# Fiche de test – Version v2-34 (personnages réalistes)

Version du 10.12.2026. Fichiers : `index.html`, `index-test-lac-ouvert.html`, ou `foil-racer-v2-34.zip`. À ouvrir dans **Chrome**. Elle contient tout jusqu'à la v2-33.

En bas de l'écran d'accueil : **« V2 v2-34 Personnages réalistes – 10.12.2026 »**.

## Ta demande → ce qui est fait

| Ta demande (avec mes recos) | Fait ? |
|---|---|
| Personnages plus beaux, « à l'image de la mer » | Fait : peau et tenue mouillées (petits reflets brillants, tibias et pieds plus mouillés, tissu mouillé plus sombre), lustre doux du lycra et du short, lumière turquoise renvoyée par l'eau sous les bras, le menton et les cuisses, bord de la silhouette qui s'allume à contre-jour, genoux, coudes, mains, pieds et joues un peu rosés |
| Dessiné par le code, sans modèle à télécharger | Fait : tout est calculé par la carte graphique sur le corps qui existait déjà, aucun objet en plus |
| Beau de près, pas plus lourd de loin | Fait : le coût ne compte que là où le coureur est à l'écran |
| Bateaux, raies, tortues, noix, oiseaux | Pas encore : v2-35 à v2-37 |

**Honnêtement** : avec la caméra du jeu, le coureur fait ≈ 120 pixels de haut ; la différence se voit, mais elle est fine (reflets, ombre plus turquoise). Elle se voit bien mieux de près (écran du personnage, touche C).

**Le jeu ne change pas** : le robot fait exactement les mêmes temps qu'en v2-33.

## Image

`comparaison-personnages.png` : avant / après, 4 fois (vue de face, écran du personnage, caméra du jeu à Bora Bora, caméra du jeu au lac).

## Le test (1 minute)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Mon personnage | Peau et lycra un peu brillants, comme mouillés |
| 2 | Course 1 de Bora Bora, touche **C** (caméra de côté) | Dessous des bras et des cuisses éclairé en turquoise par l'eau, bord lumineux à contre-jour |
| 3 | Si c'est trop brillant | Dis-le : je baisse `mouille` (0,3) ou `contreJour` (1,0) dans `CONFIG.personnagesRealistes` |
