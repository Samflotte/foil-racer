# Fiche de test – Version v2-20b (le geste et le sillage de tes films)

Version du 09.12.2026. Fichiers : `index.html` (le jeu, pour Maël) et `index-test-lac-ouvert.html` (pour tester : toutes les étapes et toutes les courses ouvertes), ou `foil-racer-v2-20b.zip`. À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait jusqu'à la v2-22d, plus la v2-20a.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-20b Le geste et le sillage des films – 09.12.2026 »**.

La musique par lieu (v2-23) **n'est pas dedans** : elle attend que tu aies écouté les 3 MP3.

## Tes demandes du 09.12 → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| Film 1 : « améliorer le geste de pump » | Fait (v2-20a), dessin seulement |
| Film 2 : « le passage du bateau avec vague » | Fait (v2-20b) : le sillage est dessiné comme dans le film. Les vagues elles-mêmes (hauteur, vitesse, place) ne changent pas : tu les as réglées en v2-22a |

Je n'ai pas pu regarder tes films comme une vidéo : je les ai regardés image par image (5 images par seconde).

## Ce que j'ai vu dans tes films, et ce qui change

| Dans le film | Avant (jeu) | Après |
|---|---|---|
| 1. À la montée, les 2 bras montent sur les côtés, coudes à hauteur d'épaules, mains vers le haut | Bras bas, le long du corps | Bras qui montent comme dans le film, tenus un peu plus longtemps en haut |
| 1. Au repli, accroupi très bas, buste penché, mains écartées vers les genoux | Accroupi moyen | Plus bas, buste plus penché |
| 1. La planche pique et lève le nez nettement, et monte et descend | ± 8° | ± 10°, et elle monte et descend plus |
| 2. Juste derrière le bateau, une large bande d'eau blanche (l'hélice) qui reste longtemps | Bande fine et pâle | Bande blanche plus large, plus longue et bien blanche près du bateau |
| 2. Les vagues du V ont des crêtes blanches loin derrière | Crêtes blanches seulement près du bateau | Crêtes blanches sur ≈ 40 m |

**Le vol ne change pas** : le robot fait exactement les mêmes temps qu'en v2-22d (Bora Bora 1, Lac 1, Annecy 1, au centième). Le rythme du geste reste celui de tes touches : le pumper du film fait ≈ 1 coup par seconde, toi tu tapes en salves rapides, donc le geste est plus court.

## Image avant / après

`comparaison-v2-20b.png`, de haut en bas :

– Le geste, vu de face (lignes 1-2) puis avec la caméra du jeu (lignes 3-4), avant puis après, 0,1 s entre 2 images.

– Le bateau avec la caméra du jeu, aux mêmes secondes (16 s et 19 s), avant à gauche, après à droite.

– Le sillage vu de haut derrière le bateau, comme le drone de ton film, avant à gauche, après à droite.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index.html` dans Chrome | « v2-20b » en bas de l'accueil |
| 2 | Course libre → Bora Bora – course 1, fais une salve de 3 coups d'Espace | À chaque coup, les bras montent sur les côtés, puis il s'accroupit plus bas ; la planche bouge plus |
| 3 | Continue vers la bouée 2 : le gros bateau longe la ligne droite sur ta droite | Derrière lui, une bande d'eau blanche large et des crêtes blanches sur ses vagues |
| 4 | Attrape sa vague (comme avant) | Elle te porte comme en v2-22d |
| 5 | Annecy – course 1 (fichier de test) et Lac – course 1 | Même sillage blanc derrière le canot, le bateau de promenade et le bateau de ski |

Si le geste est trop grand ou le sillage trop blanc, dis-le-moi : ce sont des réglages (`CONFIG.gestes.brasExtension`, `CONFIG.bateau.ecume`).

Pas de mesure de 30 s demandée pour cette version : le calcul de l'eau est le même, seules des valeurs changent.
