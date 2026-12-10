# Fiche de test – Version v2-35 (bateaux réalistes)

Version du 10.12.2026. Fichiers : `index.html`, `index-test-lac-ouvert.html`, ou `foil-racer-v2-35.zip`. À ouvrir dans **Chrome**. Elle contient tout jusqu'à la v2-34.

En bas de l'écran d'accueil : **« V2 v2-35 Bateaux réalistes – 10.12.2026 »**.

## Ta demande → ce qui est fait

| Ta demande (avec mes recos) | Fait ? |
|---|---|
| Bateaux plus beaux, « à l'image de la mer » (navette de Bora Bora, bateau de ski du lac, canot et bateau de promenade d'Annecy) | Fait : coque et pont brillants (gelcoat, bois verni), bande mouillée plus sombre et brillante au ras de l'eau, fine ligne de salissure à la flottaison, taches de soleil renvoyées par les vagues qui dansent sur le bas de la coque. Les toiles et coussins restent mats |
| Dessiné par le code, pas plus lourd de loin | Fait : calculé sur les bateaux qui existaient, aucun objet en plus |
| Passagers des bateaux | Pas fait : ils restent simples (une forme arrondie) ; les remplacer par de vrais personnages changerait le hasard des courses. Dis-moi si tu le veux quand même |

**Honnêtement** : avec la caméra du jeu, le bateau est souvent loin ; la différence se voit surtout quand il passe près de toi.

**Le jeu ne change pas** : le robot fait exactement les mêmes temps qu'en v2-34.

## Image

`comparaison-bateaux.png` : en haut, la caméra du jeu à Bora Bora (bateau loin) ; en bas, le bateau du lac de près, avant / après.

## Le test (1 minute)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Course 1 du lac, laisse passer le bateau de ski près de toi | Coque brillante, bas de coque mouillé, petites taches de lumière qui bougent |
| 2 | Course 1 d'Annecy (fichier de test) | Le canot verni brille comme du bois verni |
| 3 | Si les taches de lumière sont trop fortes | Dis-le : je baisse `reflets` (5) dans `CONFIG.bateauxRealistes` |
